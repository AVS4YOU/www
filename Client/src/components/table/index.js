import React from "react";
import styled from 'styled-components';
import Text from '../text';

import Img from '../../images/avs-video-editor-final/cinema-slider/download_icon.svg';
import tokens from "../../styles/tokens";

const TableStyled = styled.div`
table { 
  height: 100%;
	width: 907px; 
  border-collapse: collapse; 
  margin:50px auto;
  box-shadow: ${tokens.shadowTable};
	}
  
/* a row group would centre its cells: keep them on the text line */
tbody { 
  vertical-align: baseline; 
  }
  
tr { 
  background: ${tokens.surfaceWhite};
  height: 180px; 
  }
  .tableTitle{
    width:50%;
    text-align: left ;
  }
  .tableTitleDesc{
    vertical-align:text-bottom;
  }
  .tableId{
    width:25%;
    text-align: center;
    vertical-align:middle;
    font-size: ${tokens.fontSize22};
    font-weight: ${tokens.fontWeightBold};
  }
  .tableDwn{
    width:25%;
    text-align: center;
    vertical-align:middle;
  }
  .hrfTableDwn{
    padding-left: 5%; 
  }
  .tbImg{
    width: 20px;
    position: center;
    vertical-align:middle;
  }
th { 
	background: #3498db; 
	color: ${tokens.textOnDark}; 
	font-weight: bold; 
	}
  .hDataTitle{
    padding-top: 10px;
    font-size: ${tokens.fontSize22};
    color: ${tokens.textInk};
  }
  .tableTitle a :hover{
    text-decoration: underline;
    text-decoration-color: ${tokens.textInk};
  }
td, th { 
	padding: 10px; 
	/*border: 1px solid #ccc; */
	text-align: left; 
	font-size: ${tokens.fontSize16};
  }
  .hrfTableTitle{
    text-decoration: none;
  }
  tr:first-child{
    height: auto;
    vertical-align:middle;
  }
  tr:first-child td{
    image-rendering: none;
    font-size: ${tokens.fontSize22};
    color: ${tokens.textBlack}; 
    background-color: ${tokens.surfaceGreyTable};
    vertical-align:middle;
  }

  tr:first-child td img{
    display: none;
  }

  tr:first-child td a{
    text-decoration: none;
    color: ${tokens.textBlack}; 
  }

  tr:first-child .tableDwn{
    text-align: left;
    padding-left: 5%;
    font-weight: 0;  
    border-radius: 0px ${tokens.radiusMd} ${tokens.radiusMd} 0px;
  }
  tr:first-child .tableId{
    text-align: center; 
    font-weight: ${tokens.fontWeightMedium};
    border-radius: ${tokens.radiusMd} 0px 0px ${tokens.radiusMd};
  }
  tr:first-child .hDataTitle{
    text-align: left;
    padding-top: 0px;
    font-weight: ${tokens.fontWeightMedium};
    text-decoration: none;
  }

  .TextTable{
    width: 904px;
    font-size: ${tokens.fontSize16};
    margin:50px auto;
  }

  .headerTable{
    width: 90%;
    font-size: ${tokens.fontSize48};
    margin:50px auto;
    text-align: center;
  }

@media 
only screen and (max-width: 760px),
(min-device-width: ${tokens.bp768}) and (max-device-width: ${tokens.bp1024})  {

	table { 
	  	width: 90%; 
  }
  
  .TextTable{
    width: 90%;
  }
  .headerTable{
    width: 90%;
  }

	th, td, tr { 
    font-size: ${tokens.fontSize14};
	}
	
	td { 
    position: cover;
    font-size: ${tokens.fontSize14};
  }

	td:before { 
		position: absolute;
		width: 20%; 
		white-space: nowrap;
		content: attr(data-column);
		color: ${tokens.textBlack};
		font-weight: bold;
	}

}

@media only screen and (max-device-width: ${tokens.bpPhoneL}) {
  .headerTable{
    text-align: center;
    font-size:25px;
    font-weight: ${tokens.fontWeightSemibold};
    width: 90%;
}
.TextTable{
  width:340px;
}
	table { 
    width: 90%; 
}
.TextTable{
  width: 90%;
}

th, td, tr { 
  font-size: ${tokens.fontSize14};
}

td { 
  position: relative;
  font-size: ${tokens.fontSize14};
  padding-left: 5px;
}

.hDataTitle{
  font-size: ${tokens.fontSize14};
  width: 85%;
}
.tableTitleDesc{
  font-size: ${tokens.fontSize14};
}
.tableId{
  font-size: ${tokens.fontSize14};
  width: 5%;
}
.tableDwn{
  width: 10%;
  font-size: ${tokens.fontSize14};
}
tr:first-child td{
  image-rendering: none;
  font-size: ${tokens.fontSize14};
  color: ${tokens.textBlack}; 
  vertical-align:middle;
}
}
`;
  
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
        <TableStyled>
        <Text className="headerTable">{this.props.headerTable}</Text>
        <table className="DataTable">
          <TableRow data={this.props.data} />
        </table>
      <Text className="TextTable">{this.props.footerTable} <a id={this.props.hrefTableId} target="_blank" rel="noreferrer noopener" href="mailto:affiliates@avs4you.com">{this.props.hrefTable}</a>.</Text>
        </TableStyled>
      );
    }
  }
