import React from "react";
import Table from "../src/components/table";
import { onPhone } from "../.storybook/states";

const program = (t, id, name, desc, file) => {
  const address = `https://www.avs4you.com/pads/en/${file}.xml`;
  return { id, title: { hr: address, id: `${file}1`, hed: t(name), desc: t(desc) }, dwn: { hrf: address, wrd: t("Download"), id: `${file}2` } };
};

export default {
  title: "Base/Table",
  component: Table,
  render: (args, { t }) => (
    <Table
      headerTable={t("PAD Files Download Center")}
      footerTable={t("Use our graphics/product description fully or in parts, as you like Upon request we will create custom banners for you Drop us a line")}
      hrefTable="affiliates@avs4you.com"
      hrefTableId="affiliates_padfiles"
      data={[
        { id: t("Index"), title: { hed: t("Name") }, dwn: { wrd: t("PAD File") } },
        program(t, 1, "AVS Video Converter", "Convert to from video formats MP4, DVD, AVI, WMV, MOV, MPEG4, VOB, FLV, MKV, MTS, 2K QHD, 4K UHD and DCI 4K etc fast and easily", "avsvideoconverter"),
        program(t, 2, "AVS Video Editor", "Trim, cut, split, merge, rotate, mix videos 300+ innovative effects, transitions, overlays", "avsvideoeditor"),
      ]}
    />
  ),
};

export const Base = {};

export const Phone = { ...Base, ...onPhone };
