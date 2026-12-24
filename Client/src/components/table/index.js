import React from "react";
import Text from '../text';

import Img from '../../images/avs-video-editor-final/cinema-slider/download_icon.svg';
import styles from "./table.module.scss";

  
 class TableRow extends React.Component {
    render() {
      const {
        data
      } = this.props;
      const row = data.map((data) =>
      <tr>
        <td className="tableId" key={data.id}>{data.id}</td>
        <td className="tableTitle" key={data.title}><a id={data.title.id} target="_blank" rel="noreferrer noopener" href={data.title.hr} className="hrfTableTitle"><h1 className="hDataTitle">{data.title.hed}</h1></a><span className="tableTitleDesc">{data.title.desc}</span></td>
        <td className="tableDwn" key={data.dwn}><span className="spanTableDwn"><img className="tbImg" src={Img} alt="Download button"></img><a id={data.dwn.id} target="_blank" rel="noreferrer noopener" href={data.dwn.hrf} className="hrfTableDwn">{data.dwn.wrd}</a></span></td>
      </tr>
      );
      return (
        <tbody>{row}</tbody>
      );
    }
  }
  
  export default class Table extends React.Component {
    render() {
      return (
        <div className={styles.wrapper}>
        <Text className="headerTable">{this.props.headerTable}</Text>
        <table className="DataTable">
          <TableRow data={this.props.data} />
        </table>
      <Text className="TextTable">{this.props.footerTable} <a id={this.props.hrefTableId} target="_blank" rel="noreferrer noopener" href="mailto:affiliates@avs4you.com">{this.props.hrefTable}</a>.</Text>
        </div>
      );
    }
  }
