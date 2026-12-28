#!/bin/bash
readonly REGION="$5"
readonly FIND_NAME_BUCKET="$3"
readonly CLOUD_FRONT_ID="$4"
readonly ORIGIN_NAME="$6"
readonly TOKEN="$7"
readonly CHAT_ID="$8"
readonly MESSAGE="$9"
readonly start_message="Deploy from ${BRANCH_NAME} is starting."
readonly uniq_number=$(date +"%Y%m%d%H%M%S")
readonly name_new_bucket="${FIND_NAME_BUCKET}.${uniq_number}"
name_old_bucket=''
new_bucket_created=''

export AWS_ACCESS_KEY_ID="$1"
export AWS_SECRET_ACCESS_KEY="$2"
export AWS_DEFAULT_REGION="$REGION"

echo "New bucket name ${name_new_bucket}"

get_old_backet_name() {
  local bucket_name
  local name_base_bucket
  local name_true_bucket
  local i
  
  aws s3api list-buckets --query "Buckets[].Name" \
    | sed '1d' \
    | sed '$d' \
    | awk -F'"' '{print $2}' > list_backets

  i=0
  
  while read bucket_name; do
    case ${bucket_name} in
      ${FIND_NAME_BUCKET})
        i=$((i + 1))
        name_base_bucket=${bucket_name}
      ;;
      ${FIND_NAME_BUCKET}*)
        i=$((i + 1))
        name_true_bucket=${bucket_name}
      ;;
      *)
        echo "Next Bucket" > /dev/null
    esac
  done < list_backets

  case ${i} in
    0)
      echo "Bucket not found"
      exit 1;
    ;;
    1)
      name_old_bucket=${name_base_bucket}
      echo "${name_old_bucket} bucket found"
    ;;
    2)
      name_old_bucket=${name_true_bucket}
      echo "${name_old_bucket} bucket found"
    ;;
    *)
      echo "Too many buckets found "
      exit 1;
  esac
  
  readonly name_old_bucket
}

prep_bucket_policy_acl() {
  local policy
  policy=$(aws s3api get-bucket-policy --bucket ${name_old_bucket} \
    | sed "s^${name_old_bucket}^${name_new_bucket}^g" \
    | jq ".Policy" \
    | tr -d '\\' )
  policy="${policy%\"}"
  policy="${policy#\"}"
  echo ${policy} > bucket_policy.json
  aws s3api get-bucket-acl --bucket ${name_old_bucket} > bucket_acl.json
}

create_new_bucket() {
  aws s3api create-bucket --bucket ${name_new_bucket} --region ${REGION} \
    || fail "the bucket ${name_new_bucket} was not created"
  new_bucket_created='yes'
  aws s3 website s3://${name_new_bucket}/ \
    --index-document index.html \
    --error-document error.html
  aws s3api put-public-access-block --bucket ${name_new_bucket} --public-access-block-configuration \
   "BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false"
  aws s3api put-bucket-ownership-controls --bucket ${name_new_bucket} --ownership-controls Rules=[{ObjectOwnership="ObjectWriter"}]
  #aws s3api put-bucket-acl --bucket ${name_new_bucket} --grant-write-acp uri=http://acs.amazonaws.com/groups/global/AuthenticatedUsers

  aws s3api put-bucket-policy \
    --bucket ${name_new_bucket} \
    --policy file://bucket_policy.json
  #aws s3api put-bucket-acl --bucket ${name_new_bucket} --acl bucket-owner-full-control
  aws s3api put-bucket-acl \
    --bucket ${name_new_bucket} \
    --access-control-policy file://bucket_acl.json
}

# Stops the deploy: says why in the log and in Telegram, removes the new bucket if it was already
# created, and ends with an error, so that Jenkins shows the build as failed. The site keeps
# running from the old bucket.
fail() {
  echo "ERROR: $1"
  notify_telegram "${CHAT_ID}" "Deploy from ${BRANCH_NAME} failed: $1"
  if [[ -n "${new_bucket_created}" ]]; then
    echo "=== delete new bucket ==="
    delete_bucket "${name_new_bucket}"
  fi
  exit 1
}

node_major() {
  node -v 2>/dev/null | sed 's/^v//; s/\..*//'
}

# The site is built with the Node version named in Client/.nvmrc. When the Node of the agent is
# another one and nvm is installed for the Jenkins user, nvm switches to it for this build only
# (and installs it the first time). Without that Node the deploy stops before anything is built.
use_node() {
  local wanted
  local nvm_sh
  wanted=$(tr -d 'v \r\n' < "${WORKSPACE}/Client/.nvmrc")
  wanted=${wanted%%.*}
  nvm_sh="${NVM_DIR:-${HOME}/.nvm}/nvm.sh"
  if [[ "$(node_major)" != "${wanted}" && -s "${nvm_sh}" ]]; then
    source "${nvm_sh}"
    nvm install "${wanted}"
  fi
  if [[ "$(node_major)" != "${wanted}" ]]; then
    fail "the build needs Node ${wanted}, the agent has $(node -v 2>/dev/null || echo 'no Node')"
  fi
  echo "node $(node -v), npm $(npm -v)"
}

# Client/public is a link to Client/static that the build makes. It is removed after the deploy,
# so that an older commit built in the same workspace (a rollback to the Gatsby build, which
# writes its output into public/) does not write into static/ through the link.
remove_public_link() {
  if [[ -L "${WORKSPACE}/Client/public" ]]; then
    rm "${WORKSPACE}/Client/public"
  fi
}
trap remove_public_link EXIT

build_site() {
  echo "=== build site ==="
  cd "${WORKSPACE}/Client" || fail "there is no Client folder in the workspace"
  use_node

  # What the old Gatsby build left in a workspace it was run in: its output and its cache.
  if [[ -d public && ! -L public ]]; then
    rm -rf public
  fi
  rm -rf .cache out

  export NEXT_TELEMETRY_DISABLED=1
  npm ci || fail "npm ci did not finish"
  npm run build || fail "the build of the site did not finish"

  if [[ ! -f out/index.html || ! -f out/de/index.html || ! -d out/_next ]]; then
    fail "the build finished, but Client/out does not hold the site"
  fi
  echo "Client/out: $(find out -type f | wc -l) files"
  cd "${WORKSPACE}"
}

deploy_site() {
  echo "=== deploy site ==="
  echo "=== write files to bucket ==="
  aws s3 cp "${WORKSPACE}/Client/out/" "s3://${name_new_bucket}/" --recursive --only-show-errors \
    || fail "the files were not written to the bucket ${name_new_bucket}"
}

copy_sitemap() {
  aws s3api head-object --bucket ${name_new_bucket} --key sitemap.xml
    if [[ $? -ne 0 ]]; then
      echo "There is no sitemap file in the new bucket ${name_new_bucket}"
      aws s3api head-object --bucket ${name_old_bucket} --key sitemap.xml
      if [[ $? -eq 0 ]]; then
        echo "The old bucket ${name_old_bucket} has a sitemap file."
        aws s3 cp s3://${name_old_bucket}/sitemap.xml \
          s3://${name_new_bucket}/sitemap.xml
      else
        echo "There is no sitemap file in the old bucket ${name_old_bucket}.
              No action required."
      fi
    else
      echo "The new bucket ${name_new_bucket} has a sitemap file. 
            No action required."
    fi
}

check_deploy() {
  echo "=== check deploy ==="

  
  curl -Is http://"${name_new_bucket}".s3-website-us-east-1.amazonaws.com | head -n 1 | grep 200
    
  if [[ $? -eq 0 ]]; then
    echo "site OK"
  else
    echo "site is not available"
    echo "=== delete new bucket ==="
    delete_bucket "${name_new_bucket}"
    exit 1;
  fi
}

modify_cloud_front() {
  echo "=== modify cloudfront ==="

  local etag
  local quantity
  local id
  local dn
  local newdn

  aws cloudfront get-distribution-config --id ${CLOUD_FRONT_ID} > cf_config.json
  etag=$(cat cf_config.json | jq '.ETag' | tr -d '"')
  sed -i '2,3d' cf_config.json
  sed -i '$d' cf_config.json
  quantity=$(cat cf_config.json | jq '.Origins.Quantity')

  for (( a = 0; a < ${quantity}; a++ )); do
    id=$(cat cf_config.json | jq ".Origins.Items[${a}].Id" | tr -d '"')
    if [[ "${id}" == "${ORIGIN_NAME}" ]]; then
      dn=$(cat cf_config.json | jq ".Origins.Items[${a}].DomainName" | tr -d '"')
      newdn=$(echo ${dn} | sed "s^${name_old_bucket}^${name_new_bucket}^")
      echo ${newdn}
      jq -c '.Origins.Items['${a}'].DomainName="'${newdn}'"' \
        cf_config.json > cf_config_tmp.json \
        && mv cf_config_tmp.json cf_config.json
    fi
  done
  aws cloudfront update-distribution \
    --distribution-config=file://cf_config.json \
    --id ${CLOUD_FRONT_ID} \
    --if-match ${etag} > /dev/null

  # The new origin reaches the edge servers in a few minutes. An invalidation
  # sent before that lets them take files from the old bucket again and keep
  # them: the site then mixes two builds (images answered 404 on 28.12.2026).
  echo "=== wait for the new origin ==="
  if ! aws cloudfront wait distribution-deployed --id ${CLOUD_FRONT_ID}; then
    echo "WARNING: could not wait for the distribution; the cache may keep files of the old build"
  fi

  local invalidation_id
  invalidation_id=$(aws cloudfront create-invalidation \
    --distribution-id ${CLOUD_FRONT_ID} \
    --paths "/*" \
    --query "Invalidation.Id" \
    --output text)
  echo "Invalidation ${invalidation_id}"

  # The old bucket is deleted next, so the cache must be empty by then.
  echo "=== wait for the invalidation ==="
  if ! aws cloudfront wait invalidation-completed \
    --distribution-id ${CLOUD_FRONT_ID} \
    --id "${invalidation_id}"; then
    echo "WARNING: could not wait for the invalidation ${invalidation_id}"
  fi
}

delete_bucket() {
  aws s3 rb s3://${1} --force
}

delete_old_bucket() {
  if [[ "${name_old_bucket}" != "${FIND_NAME_BUCKET}" ]]; then
    echo "=== delete old bucket ==="
    delete_bucket "${name_old_bucket}"
  fi
}

notify_telegram() {
  local url
  url="https://api.telegram.org/bot${TOKEN}/sendMessage"
  curl -s -X POST ${url} -d chat_id="$1" -d text="$2"
}

main() {
  echo "${start_message}"
  notify_telegram ${CHAT_ID} "${start_message}"
  build_site
  get_old_backet_name ${FIND_NAME_BUCKET}
  prep_bucket_policy_acl 
  create_new_bucket
  deploy_site
  copy_sitemap
  check_deploy
  modify_cloud_front
  delete_old_bucket
  echo "${MESSAGE}"
  notify_telegram "${CHAT_ID}" "${MESSAGE}"
  echo "=== Finish ==="
}

main
