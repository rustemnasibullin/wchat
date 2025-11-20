var filesIn = new Array();
var indx=0;
var mlist;
var CURWIDGET;
var CURRENT_STAGE;
var ALIASES;
var VARIABLE;
var CURDIV = "MSGSTART";
var GLB_XIMAGES;
var GLB_XTITLE;
var GLB_XDIV;
var GLB_TITLE;
var newwin="imgpane";
var cur_nav_layer;
var imgTop1="/common/bullet_topx1.gif";
var imgTop="/common/bullet_topx.gif";
var imgText="/common/bullet_text.gif";
var col0="#f4f8ed";
var col1="#d1e0c1";
var col2="#336633";
var npmax=4;
var ACTION_MAP;
var AWIDGET;
var LWIDGET;
var divid="NAV";
var TAB = "&nbsp;&nbsp;&nbsp;";
var st=" <table cellspacing='0' cellpadding='0' border='0' width='100%' align='left'><tbody><tr><td rowspan='2'><img src='/common/e_002.gif' width='1' height='4' border='0'></td> </tr>";
var fn=" </tbody> </table> <table cellspacing='0' cellpadding='0' border='0' width='100%'> <tbody> <tr> <td><img src='/common/e_002.gif' width='1' height='4' border='0'></td> </tr><tr> <td bgcolor='#ffffff'><img src='/common/e_002.gif' width='1' height='2' border='0'></td> </tr> <tr> <td><img src='/common/[32;193;58Me_002.gif' width='1' height='4' border='0'></td></tr></tbody></table>";
                                                        
	tinyMCE.init({
		// General options
		mode : "textareas",
		theme : "advanced",
		skin : "o2k7",
		plugins : "autolink,lists,pagebreak,style,layer,table,save,advhr,advimage,advlink,emotions,iespell,insertdatetime,preview,media,searchreplace,print,contextmenu,paste,directionality,fullscreen,noneditable,visualchars,nonbreaking,xhtmlxtras,template,inlinepopups,autosave",

		// Theme options
		theme_advanced_buttons1 : "save,newdocument,|,bold,italic,underline,strikethrough,|,justifyleft,justifycenter,justifyright,justifyfull,|,styleselect,formatselect,fontselect,fontsizeselect",
		theme_advanced_buttons2 : "cut,copy,paste,pastetext,pasteword,|,search,replace,|,bullist,numlist,|,outdent,indent,blockquote,|,undo,redo,|,link,unlink,anchor,image,cleanup,help,code,|,insertdate,inserttime,preview,|,forecolor,backcolor",
		theme_advanced_buttons3 : "tablecontrols,|,hr,removeformat,visualaid,|,sub,sup,|,cha ALIASErmap,emotions,iespell,media,advhr,|,print,|,ltr,rtl,|,fullscreen",
		theme_advanced_buttons4 : "insertlayer,moveforward,movebackward,absolute,|,styleprops,|,cite,abbr,acronym,del,ins,attribs,|,visualchars,nonbreaking,template,pagebreak,restoredraft",
		theme_advanced_toolbar_location : "top",
		theme_advanced_toolbar_align : "left",
		theme_advanced_statusbar_location : "bottom",
		theme_advanced_resizing : true,

		// Example word content CSS (should be your site CSS) this one removes paragraph margins
		content_css : "../../jsLibs/tiny_mce/css/word.css",

		// Drop lists for link/image/media/template dialogs
		template_external_list_url : "../../jsLibs/tiny_mce/lists/template_list.js",
		external_link_list_url : "../../jsLibs/tiny_mce/lists/link_list.js",
                           		external_image_list_url : "../../jsLibs/tiny_mce/lists/image_list.js",
		media_external_list_url : "../../jsLibs/tiny_mce/lists/media_list.js",

		// Replace values for the template plugin
		template_replace_values : {
			username : "Some User",
			staffid : "991234"
		}
	});


function getUIWidgetForAction  (act) {

         var s;
         var actPar = ACTION_MAP[act];
         if (actPar) {

         var imgControl = actPar['img'];
         var jsControl  = actPar['JS'];
         var lbControl  = actPar['label'];

         if (imgControl) {
             s="<button onclick='"+jsControl+"'><img noframe src='"+imgControl+"'></button>";
         }  

         if (lbControl) {
             s="<a href='javascript:"+jsControl+"'>"+lbControl+"</a>";
         }  

         }

         return s;         

};


function printStartForm(title, divid) {
var s = "";
var im1 = "<a href=\"javascript:hide('"+divid+"')\"><img noframe src=\"../../images/wdk/DELETE_EDIT.GIF\"></a>";

s+="<table width=\"100%\"  border=\"0\" cellpadding=\"2\" cellspacing=\"0\" style=\"border-collapse: collapse\" bordercolor=\"#111111\" id=\"AutoNumber1\">"+
  "<tr>"+
   " <td bgcolor=\"#BFCCD6\">"+
    "<table width=\"100%\" border=\"0\" cellspacing=\"0\" style=\"border-collapse: collapse\" bordercolor=\"#111111\" width=\"100%\" id=\"AutoNumber2\">"+
     " <tr>"+
      "  <td bgcolor=\"#FFFFFF\">"+
      "  <table width=\"100%\"  height=\"100%\"  border=\"0\" cellpadding=\"2\" cellspacing=\"0\" style=\"border-collapse: collapse\" bordercolor=\"#111111\" id=\"AutoNumber3\">"+
      "    <tr>"+
      "      <td bgcolor=\"#11679E\" colspan=\"2\"><table width=\"100%\"><tr><td width=\"100%\"><p><font color=\"Gold\" size=\"2\" face=\"Times New Roman, Times, serif\" >&nbsp;"+title+"&nbsp;</font></p></td><td width=\"100%\">"+im1+"</td></tr></table></td>"+
      "    </tr>  "+
      "    <tr> "+
      "      <td valign=\"CENTER\" bgcolor=\"Moccasin\">"+
      "      </td>"+
      "      <td valign=\"top\" bgcolor=\"Moccasin\">";

            return s;

 };

function printFinForm() {

var s = "";
    s+="</td> "+
       "</tr>  "+
       "</table>  "+
       "</td>  "+
      "</tr>  "+
    "</table>  "+
    "</td>  "+
  "</tr>  "+
"</table>";

            return s;

 };






function play(iddiv) {
var s=eval(mlist[indx]);  
if (indx==0) {
$("#next").show();
$("#prev").hide();
} else if (indx==mlist.length-1) {
$("#next").hide();
$("#prev").show();
} else {
$("#next").show();
$("#prev").show();
}

$("#"+iddiv).hide(1000);
$("#"+iddiv).html(s);
$("#"+iddiv).show(1000);

}


function doNext(iddiv) {
indx=indx+1;
if (mlist.length-1<indx) indx = mlist.length-1;
play(iddiv);
};


function doPrev(iddiv) {
indx=indx-1;
if (0>indx) {
indx=0;
}
play(iddiv);
};



function getUrlVars()
{
    var vars = [], hash;
    var hashes = window.location.href.slice(window.location.href.indexOf('?') + 1).split('&');
    for(var i = 0; i < hashes.length; i++)
    {
        hash = hashes[i].split('=');
        vars.push(hash[0]);
        vars[hash[0]] = hash[1];
    }
    return vars;
};

function hide(lid) {
       el = document.getElementById (lid);
       if (el == null) window.alert(lid);
       el.style.visibility="hidden";
       el.style.display="none";
};


function view(lid) {
       el = document.getElementById (lid);
       if (el==null) window.alert("Div: "+lid);
       el.style.visibility="visible";
       el.style.display="block";
};


function alrt (info,grp) {

console.log(info);

if (grp) {
     
  if (debuggroup==grp) {
      window.alert(info);
  } 

} else {
if (debug) {
    window.alert(info);
};
};

};
                                                                                                                         

function chooseNodeMSG(objid){
         
         if (cur_nav_layer != null) {
         l = document.getElementById(cur_nav_layer);
         l.style.background=col0;
         };

         cur_nav_layer = "msg_"+objid;
         // alrt(cur_nav_layer);
         l = document.getElementById(cur_nav_layer);
         l.style.background="pink";

         eval("loadMessageJSON("+objid+");");
   
};

function chooseNodeBOX(objid){


         if (cur_nav_layer != null) {
         l = document.getElementById(cur_nav_layer);
         l.style.background=col0;
         };
      
         CURWIDGET=NAVMAP[KEYS[objid-1]]; 
         cur_nav_layer = "op"+objid+"_SEL";

         l = document.getElementById(cur_nav_layer);
         l.style.background="yellow";
         eval("loadBoxContent("+objid+");");

};

function deselect (){
         
         if (cur_nav_layer != null) {
         l = document.getElementById(cur_nav_layer);
         l.style.background=col0;
         };

};

function selectNode(idds){
         //idds.src=imgTop;
};

function deselectNode(idds){
         //idds.src=imgTop1;
};

function ExpandCollapse1(idds){
         eval(idds+"_Opened=Math.abs("+idds+"_Opened-1);");
         EL = document.getElementById('NAV');
         loadNavigator(EL);
};

function startPane (title) {
var s;

s="<table cellspacing=\"0\" cellpadding=\"5\" border=\"0\"  width=\"100%\">"+
  "<tbody> "+
  "  <tr>  "+
  "    <td valign=\"top\"  width=\"100%\">  "+
  "      <table cellspacing=\"0\" cellpadding=\"0\" border=\"0\" width=\"100%\">   "+
  "        <tbody>     "+
  "          <tr>        "+
  "            <td><img src=\"/common/e.gif\" width=\"4\" height=\"4\" border=\"0\"/></td>   "+
  "            <td bgcolor=\"#d1e0c1\"><img src=\"/common/lt1.gif\" width=\"11\" height=\"4\" border=\"0\"/></td>  "+
  "            <td bgcolor=\"#d1e0c1\"><img src=\"/common/e.gif\" width=\"4\" height=\"4\" border=\"0\"/></td>"+
  "            <td><img src=\"/common/rt1.gif\" width=\"15\" height=\"4\" border=\"0\"/></td>   "+
  "            <td><img src=\"/common/e.gif\" width=\"4\" height=\"4\" border=\"0\"/></td> "+
  "          </tr>         "+
  "          <tr bgcolor=\"#336633\">   "+
  "            <td valign=\"top\" bgcolor=\"#d1e0c1\"><img src=\"/common/lt2.gif\" width=\"4\" height=\"19\" border=\"0\"/></td> " +
  "            <td valign=\"top\"><img src=\"/common/lt3.gif\" width=\"11\" height=\"19\" border=\"0\"/></td> " +
  "            <td width=\"100%\" align=\"center\"><b><font size=\"-2\" color=\"White\">"+title+"</font></b></td> " +
  "            <td valign=\"top\"><img src=\"/common/rt3.gif\" width=\"15\" height=\"19\" border=\"0\"/></td> " +
  "            <td valign=\"top\" bgcolor=\"#d1e0c1\"><img src=\"/common/rt2.gif\" width=\"4\" height=\"19\" border=\"0\"/></td> " +
  "          </tr>" +
  "          <tr bgcolor=\"#f4f8ed\">" +
  "            <td bgcolor=\"#d1e0c1\"><img src=\"/common/e.gif\" width=\"4\" height=\"1\" border=\"0\"/></td>" +
  "            <td></td><td>   ";
//
  return s;

}


function closePane () {

var s;

s="          </td><td></td>"+
  "          <td bgcolor=\"#d1e0c1\"><img src=\"/common/e.gif\" width=\"4\" height=\"1\" border=\"0\"/></td>"+
  "          </tr>"+
  "          <tr>   "+
  "            <td><img src=\"/common/lb2.gif\" width=\"4\" height=\"10\" border=\"0\"></td>"+
  "            <td><img src=\"/common/lb3.gif\" width=\"11\" height=\"10\" border=\"0\"></td> "+
  "            <td bgcolor=\"#f4f8ed\"><img src=\"/common/e.gif\" width=\"15\" height=\"1\" border=\"0\"></td>"+
  "            <td><img src=\"/common/rb3.gif\" width=\"15\" height=\"10\" border=\"0\"></td>"+
  "            <td><img src=\"/common/rb2.gif\" width=\"4\" height=\"10\" border=\"0\"></td>"+
  "          </tr> "+
  "          <tr> "+
  "            <td><img src=\"/common/e.gif\" width=\"4\" height=\"4\" border=\"0\"></td> "+
  "            <td><img src=\"/common/lb1.gif\" width=\"11\" height=\"4\" border=\"0\"></td> "+
  "            <td bgcolor=\"#d1e0c1\"><img src=\"/common/e.gif\" width=\"4\" height=\"4\" border=\"0\"></td>"+
  "            <td><img src=\"/common/rb1.gif\" width=\"15\" height=\"4\" border=\"0\"></td> "+
  "            <td><img src=\"/common/e.gif\" width=\"4\" height=\"4\" border=\"0\"></td>"+
  "          </tr>"+
  "        </tbody>"+
  "      </table>"+
  "      <br>"+
  "      </td>"+
  "  </tr>"+
  "  </tbody>"+
  "  </table>";

  return s;

}

function loadBLOCK(doc, PREF, NP, SEL, title){
        
   var sts="";
   var np = NP;
   for (i=1; i<=np; i++){
   idd = PREF+"_node"+i;
   isShown = eval(PREF+i+"_inuse");

   if (isShown==1){

   if (SEL) {
   viewId= eval(PREF+i+"_SEL"); 
   } else {
   viewId= PREF+i+"_SEL"; 
   }


   IMG = TAB+"<IMG id='"+idd+"' src='"+imgTop1+"'  onclick=javascript:ExpandCollapse1('"+PREF+i+"')>";
   tdd="<table width='100%' cellspacing='0' cellpadding='0' border='0'><tr><td width='100%' align='left' onMouseOver='javascript:selectNode("+idd+")' onMouseOut='deselectNode("+idd+")'>"; 
   sts=sts+tdd+IMG+"<a href='"+eval(PREF+i+"_ref")+"'>"+eval(PREF+i+"_text")+"</a>"+"</td><td><div style='visibility:hidden' id="+viewId+"><img src='../images/XIMAGES/CHKBOX.gif'/></td></tr>";      
   isOpen = eval(PREF+i+"_Opened");

   if (isOpen==1){
   items = eval(PREF+i+"_items");
   for (j=0; j<items; j++){


   IMG = TAB+"<IMG id='"+idd+"' src='"+imgText+"'>";
   tdd="<tr><td height='12' align='left'  width='100%'>&nbsp;&nbsp;&nbsp;"; 
   sts=sts+tdd+IMG+"&nbsp;&nbsp;<a href='"+eval(PREF+i+"_"+j+"_ref")+"'>"+eval(PREF+i+"_"+j+"_text")+"</a>"+"</td></tr>";      


   }
   }

   sts+="</table>";
   }

   }
   doc.innerHTML = startPane2 (title)+sts+closePane2 ();



};

function loadBLOCK0(doc, PREF, NP, SEL, title){
        
   var sts="";
   var np = NP;
   for (i=1; i<=np; i++){
   idd = PREF+"_node"+i;
   isShown = eval(PREF+i+"_inuse");

   if (isShown==1){

   if (SEL) {
   viewId= eval(PREF+i+"_SEL"); 
   } else {
   viewId= PREF+i+"_SEL"; 
   }


   IMG = TAB+"<IMG id='"+idd+"' src='"+imgTop1+"'  onclick=javascript:ExpandCollapse1('"+PREF+i+"')>";
   tdd="<table width='100%' cellspacing='0' cellpadding='0' border='0'><tr><td width='100%' align='left' onMouseOver='javascript:selectNode("+idd+")' onMouseOut='deselectNode("+idd+")'>"; 
   sts=sts+tdd+IMG+"<a href='"+eval(PREF+i+"_ref")+"'>"+eval(PREF+i+"_text")+"</a>"+"</td><td><div style='visibility:hidden' id="+viewId+"><img src='../images/XIMAGES/CHKBOX.gif'/></td></tr>";      
   isOpen = eval(PREF+i+"_Opened");

   if (isOpen==1){
   items = eval(PREF+i+"_items");
   for (j=0; j<items; j++){


   IMG = TAB+"<IMG id='"+idd+"' src='"+imgText+"'>";
   tdd="<tr><td height='12' align='left'  width='100%'>&nbsp;&nbsp;&nbsp;"; 
   sts=sts+tdd+IMG+"&nbsp;&nbsp;<a href='"+eval(PREF+i+"_"+j+"_ref")+"'>"+eval(PREF+i+"_"+j+"_text")+"</a>"+"</td></tr>";      


   }
   }

   sts+="</table>";
   }

   }
   doc.innerHTML = startPane (title)+sts+closePane ();

};


function startPane2 (title) {
var s;

s=" <table border=\"1\" width=\"100%\"  height=\"100%\" cellpadding=\"2\" cellspacing=\"0\" style=\"border-collapse: collapse\" bordercolor=\"#111111\" id=\"AutoNumber1\">"+
  "<tr> "+
  "  <td  valign=\"top\"  bgcolor=\"#BFCCD6\">  "+
  "  <table border=\"0\" cellspacing=\"0\" style=\"border-collapse: collapse\" bordercolor=\"#111111\" width=\"100%\" id=\"AutoNumber2\">"+
  "    <tr>       "+
  "      <td bgcolor=\"#FFFFFF\"> "+
  "      <table  width=\"100%\"  height=\"100%\" border=\"0\" cellpadding=\"2\" cellspacing=\"0\" style=\"border-collapse: collapse\" bordercolor=\"#111111\" id=\"AutoNumber3\"> "+
  "        <tr>  "+
  "          <td bgcolor=\"#11679E\" colspan=\"2\"><p><font color=\"Gold\" size=\"2\" face=\"Times New Roman, Times, serif\" >&nbsp;&nbsp;"+title+"</font></p></td>"+
  "        </tr>  "+
  "        <tr>  "+
  "          <td valign=\"CENTER\" bgcolor=\"LightGoldenrodYellow\">  "+
  "          </td>  "+
  "          <td valign=\"top\" bgcolor=\"LightGoldenrodYellow\">";

  return s;

};


function startNavPane (title) {
var s;

s=" <table border=\"1\" width=\"100%\"  height=\"100%\" cellpadding=\"2\" cellspacing=\"0\" style=\"border-collapse: collapse\" bordercolor=\"#111111\" id=\"AutoNumber1\">"+
  "<tr> "+
  "  <td  valign=\"top\" bgcolor=\"#BFCCD6\">  "+
  "  <table border=\"0\" cellspacing=\"0\" style=\"border-collapse: collapse\" bordercolor=\"#111111\" width=\"100%\" id=\"AutoNumber2\">"+
  "    <tr>       "+
  "      <td bgcolor=\"#FFFFFF\"> "+
  "      <table  width=\"100%\"  height=\"100%\" border=\"0\" cellpadding=\"2\" cellspacing=\"0\" style=\"border-collapse: collapse\" bordercolor=\"#111111\" id=\"AutoNumber3\"> "+
  "        <tr>  "+
  "          <td  colspan=\"2\"><table width=\"100%\"><tr><td width=\"100%\">"+
  "             <p><font color=\"Gold\" size=\"2\" face=\"Times New Roman, Times, serif\" >&nbsp;&nbsp;"+title+"</font></p></td>"+
  "             <td><a href=\""+PREVREF+"\"><img src=\"/images/wdk/slideLEFT.gif\"/ > </a></td><td><a href=\""+NEXTREF+"\"><img src=\"/images/wdk/slideRIGHT.gif\"/ > </a></td></tr></table></td>"+       
  "        </tr>  "+
  "        <tr>  "+
  "          <td valign=\"CENTER\" bgcolor=\"LightGoldenrodYellow\">  "+
  "          </td>  "+
  "          <td valign=\"top\" bgcolor=\"LightGoldenrodYellow\">";

  return s;

};


function closeNavPane () {
var s;
s="            </td>   </tr>         </table>   </td>   </tr>   </table> </td> </tr></table>";
return s;
};



function closePane2 () {
var s;
s="            </td>   </tr>         </table>   </td>   </tr>   </table> </td> </tr></table>";
return s;
};

function startPane1 (title) {
var s;

s=" <table border=\"1\" width=\"100%\"  height=\"100%\" cellpadding=\"2\" cellspacing=\"0\" style=\"border-collapse: collapse\" bordercolor=\"#111111\" id=\"AutoNumber1\">"+
  "<tr> "+
  "  <td  valign=\"top\" bgcolor=\"#BFCCD6\">  "+
  "  <table border=\"0\" cellspacing=\"0\" style=\"border-collapse: collapse\" bordercolor=\"#111111\" width=\"100%\" id=\"AutoNumber2\">"+
  "    <tr>       "+
  "      <td bgcolor=\"#FFFFFF\"> "+
  "      <table  width=\"100%\"  height=\"100%\" border=\"0\" cellpadding=\"2\" cellspacing=\"0\" style=\"border-collapse: collapse\" bordercolor=\"#111111\" id=\"AutoNumber3\"> "+
  "        <tr>  "+
  "          <td bgcolor=\"#11679E\" colspan=\"2\"><p><font color=\"Gold\" size=\"2\" face=\"Times New Roman, Times, serif\" >&nbsp;&nbsp;"+title+"</font></p></td>"+
  "        </tr>  "+
  "        <tr>  "+
  "          <td valign=\"CENTER\" bgcolor=\"LightGoldenrodYellow\">  "+
  "          </td>  "+
  "          <td valign=\"top\" bgcolor=\"LightGoldenrodYellow\">";

  return s;

};

function closePane1 () {
var s;
s="            </td>   </tr>         </table>   </td>   </tr>   </table> </td> </tr></table>";
return s;
};


function loadFormData (divid, title, objectInfo, processCommand) {

   var doc;
   doc = document.getElementById(divid);
   sts = "";
   doc.innerHTML = startPane (title)+sts+closePane ();

};


//   WIDGETS framework

// ------------------------------------------  Unified DATA Widget  --------------------------------------
class WIDGETUI {

  constructor() {
       this.PARAMS = new Object();
       this.ATTRIBS = new Array();
       this.TYPE = "DATA";
       this.CHECKED = [];
       this.KEYS = [];
       this.DYNAMIC = true;
       this.JSONDATA = new Object();
       this.opened = false;
}


  isOpened() {
    return this.opened;
  }

  reopen() {

    this.CHECKED = [];
    this.view(false);
    this.opened = true;
  }
 
  open() {
    this.CHECKED = [];
    this.view(true);
    this.opened = true;
  }

  getSelected() {
     var selected;
     if (this.SELECTEDID) {
         selected = this.SELECTEDID;
     }
     return selected;
  };


  getLegend () {
  var s = "";

      if (this.LEGEND) {

      var nx = this.LEGEND.length;
      for (var i=0; i<nx; i++) {
      s = s+"<td bgcolor='"+this.LEGEND[i]["COLOR"]+"'>&nbsp;</td>"+"<td>&nbsp;"+this.LEGEND[i]["MEMO"]+"&nbsp;</td>";
      }
      s="<table><tr>"+s+"</tr></table>";

      } 
                                             
      return s; 

  }

  getFieldByName(idf) {
  var v  =  "";
  if (this.OBJ) {

      if (idf.startsWith('#')){
      var opr = idf.substring(1);
      v = eval (opr);
      } else {
      v = this.OBJ[idf];
      } 
  }
  return v;

  }

  getChecked() {
     var checked=[];
     var nt = this.CHECKED.length
     alrt(nt,"x1");      
     var key;
     var indx = 0   
     for (var i=0; i<nt; i++) {
          if (this.CHECKED[i]) {
          key = this.KEYS[i];
          alrt(checked.length,"x1");      
          checked[i]=key;
          }
     }
     alrt(this.ALIAS+this.KEYS.length,"x1");      
     return checked;
  };


  close() {
    CURWIDGET=null;
    hide(this.XLAYER);
    view(this.PREVDIV);
    CURDIV=this.PREVDIV;
  }

  view(fldiv) {

    this.PREVDIV=CURDIV;
    alrt("Open: "+fldiv+"  ------   "+this.ALIAS);
    if (fldiv) {
    if (this.XLAYER) {
    
    if (CURDIV) {
        hide(CURDIV);
    } 
    CURDIV=this.XLAYER;
    view(this.XLAYER);
    }
    }

    if (this.MASTER) {
        this.SELECTEDID=this.MASTER.SELECTEDID;
        alrt("this.SELECTEDID: "+this.SELECTEDID);
    }

    
    if (this.URL) {

         alrt("call:"+this.URL +" - "+ this.FORMID);
         var url = this.URL+'?DATATYPE=JSON&FUNCTION=LOADDATA&USERID='+USER+'&ALIAS='+this.ALIAS;
         if (this.SELECTEDID) url=url+"&ROOTID="+this.SELECTEDID;  
         var ts = this;
         alrt ("Done: "+url);
         alrt ("CurUSER: "+USER);
                 if (this.DYNAMIC) {
                 if (USER) {              
                 new Ajax.Request(url,{
                     method:'get',
                     onComplete: function (transport, mfdata){
                     alrt ("data transport: "+transport.responseText,"x1");
                     alrt (ts);       
                     ts.DATA=transport.responseText;
                     alrt(ts.DRAWJS);
            
                     if (ts.DRAWJS) {
                         eval (ts.DRAWJS);
                         ts.apply();
                     }


                     }

                 });
                 }

                 } else {

                     alrt(ts.DRAWJS);

                     if (ts.DRAWJS) {
                         eval (ts.DRAWJS);
                         ts.apply();
                     }
                 
                 }
    

    } else {
    if (this.DRAWJS) {
        eval (this.DRAWJS);
    }
    }


  };

  apply() {
     
     if (this.DEPENDENCIES) {
         var n = this.DEPENDENCIES.length;
         for (var i=0; i<n; i++) {
              this.DEPENDENCIES[i].reopen();
         }; 
     };

  };

  submitapply() {
     alrt(this.ALIAS+" submitapply: "+this.SUBMITDEPENDENCIES,"x2");
     if (this.SUBMITDEPENDENCIES) {
         var n = this.SUBMITDEPENDENCIES.length;
         for (var i=0; i<n; i++) {
              this.SUBMITDEPENDENCIES[i].reopen();
         }; 
     };

  };

                                          

  getCheckedList() {
        var chk = this.getChecked();
        var chkList="";
        if (chk.length>0) {
            chkList="&CHK=";                                                               
            var nch=chk.length;
            for (var j=0; j<nch; j++) {             
                 if (chk[j]) {
                     chkList=chkList+chk[j]+":";
                 }
            }
        }
  return chkList;
  };

  getCommaCheckedList() {
        var chk = this.getChecked();
        var chkList="";
        if (chk.length>0) {
            var nch=chk.length;

            for (var j=0; j<nch; j++) {             
                 if (chk[j]) {

                     if (chkList.length>0) {
                     chkList=chkList+",";
                     }

                     chkList=chkList+chk[j];
                 }
            }
        }
  return chkList;
  };

  submit_form() {
        alrt(this.FORMID);

        if (this.FORMID) {
        CURRENT_STAGE=this.LAYERID;
        var frm = document.forms[this.FORMID];
        frm.submit();
        }

  }


  defsubmit() {
 

        var ts;
        alert("321");


        if (this.MASTER)  alrt("test: "+this.MASTER,"usergrp");

        if (this.MASTER){
        ts="ROOTID="+this.MASTER.SELECTEDID; 
        }
 
        if (this.FORMID) {
    
        var elements = document.forms[this.FORMID].elements;

        if (elements) {
        var nx = elements.length;
        for (var i=0; i<nx; i++) {
        var el = elements[i];
            if (ts) {
                ts = ts+"&"+el.name+"="+el.value;
            } else {
                ts = el.name+"="+el.value;
            }
        }  
        }
        }


        if (ts) {
            ts = ts+"&";
        } else {
            ts = "";
        }
          

        if (this.FUNCTION) {
            ts = ts + "FUNCTION="+this.FUNCTION+"&";
        } else {
            ts = ts + "FUNCTION=LOADDATA&";
        }

        this.ATTRIBS = new Array();
        var nxz = this.ATTRIBS.size();
        if (nxz>0) {
            for(var v=0; v<nxz; v++) {
                var k = this.ATTRIBS[v];
                var f = this.PARAMS[k];
                ts = ts + k+"="+f+"&";
            }
        }
           

        alrt("Url submit: -----------------");

        var chkList = this.getCheckedList();
        alrt("chkList -----------------"+chkList);
        var url = this.URL+"?"+ts+"ALIAS="+this.ALIAS+chkList;


        alrt("Url submit: "+url,"x2");
        var THIS = this;
        if (this.DYNAMIC) {
        new Ajax.Request(url,{
                     method:'get',
                     onComplete: function (transport, mfdata){
                     var datas=transport.responseText;
                     alert("Done: "+datas);
//                    THIS.reopen();
                     THIS.submitapply();
                     if (THIS.MASTER)  {
                         THIS.MASTER.apply();
                     }
                     }                                 

                 });
        }  else {
           THIS.submitapply();
        }



  };




  submit() {
 

    if (this.SUBMITJS) {
        alert("123");

        eval (this.SUBMITJS);
    } else {

        var ts;
        alert("321");


        if (this.MASTER)  alrt("test: "+this.MASTER,"usergrp");

        if (this.MASTER){
        ts="ROOTID="+this.MASTER.SELECTEDID; 
        }
 
        if (this.FORMID) {
    
        var elements = document.forms[this.FORMID].elements;

        if (elements) {
        var nx = elements.length;
        for (var i=0; i<nx; i++) {
        var el = elements[i];
            if (ts) {
                ts = ts+"&"+el.name+"="+el.value;
            } else {
                ts = el.name+"="+el.value;
            }
        }  
        }
        }


        if (ts) {
            ts = ts+"&";
        } else {
            ts = "";
        }
          

        if (this.FUNCTION) {
            ts = ts + "FUNCTION="+this.FUNCTION+"&";
        } else {
            ts = ts + "FUNCTION=LOADDATA&";
        }

        this.ATTRIBS = new Array();
        var nxz = this.ATTRIBS.size();
        if (nxz>0) {
            for(var v=0; v<nxz; v++) {
                var k = this.ATTRIBS[v];
                var f = this.PARAMS[k];
                ts = ts + k+"="+f+"&";
            }
        }
           

        alrt("Url submit: -----------------");

        var chkList = this.getCheckedList();
        alrt("chkList -----------------"+chkList);
        var url = this.URL+"?"+ts+"ALIAS="+this.ALIAS+chkList;


        alrt("Url submit: "+url,"x2");
        var THIS = this;
        if (this.DYNAMIC) {
        new Ajax.Request(url,{
                     method:'get',
                     onComplete: function (transport, mfdata){
                     var datas=transport.responseText;
                     THIS.reopen();
                     THIS.submitapply();
                     if (THIS.MASTER)  {
                         THIS.MASTER.apply();
                     }
                     }                                 

                 });
        }  else {
           THIS.submitapply();
        }

    }

    alrt(this.SUBMITJS,"x02");


  };

  onEvent(eventId) {

          if (eventId=='SELECTITEM') {                             
              
              alrt("@1:"+this.SELECTID,"usergrp");
              if (this.DETAILS) {
                  eval(this.DETAILS.JS)
              }
          } 
          

  }

  selectRow(rowIndex,KEY) {
       alrt("selectRow:"+rowIndex+"/"+KEY,"x1");
       this.SELECTED=rowIndex;
       this.SELECTEDID=KEY;
       eval(this.DRAWJS);
       this.apply(); 
  };

  selectCheckBoxRow(rowIndex,KEY) {
       alrt("CheckBoxRow:"+rowIndex,"usergrp");
       if (!this.CHECKED) {
           this.CHECKED=[];
       }

       if (this.CHECKED[rowIndex]) {
         this.CHECKED[rowIndex] = ! this.CHECKED[rowIndex];
       } else {
         this.CHECKED[rowIndex] = true;
       }
       this.KEYS[rowIndex] = KEY;
       eval(this.DRAWJS);


  };

  //  Presentations ----------------------------------------------------------------------------------------------

  refresh() {
   var doc;
   if (divid) { 
   $(divid).show();
   }

  };



  refreshX() {
   var doc;
   var data;
   var shifts = [];
   var divid = this.XLAYER;
   var title = this.TITLE;
   if (this.DATA) {
       data = this.DATA;
   } else {
       // retreive data
   }

   alrt("@101"+divid);

   var sts = "Your infoline Is Empty. <a href=\"javascript:startInfoLine (USER);\">Start with First Post...</a>";

   if (data) {

   var fixedResponse = data.replace(/'/g, '\"');
   alrt(fixedResponse);
   var jsonObj = JSON.parse(fixedResponse);
   alrt(jsonObj);
   alrt("xs");
   
   sts = "<a href=\"javascript:startInfoLine ('"+USER+"');\">Start new Post...</a>";
   alrt("x1");
   var jsonObjI;
   var bgtop  =  "PowderBlue";
   var ns = jsonObj.length;

   alrt("x2"+ns);

   sts +="<br/><table>";
   var rootid;
   var ntab;
   var rtab;
   var author;
   var body;
   var id;
   var c1;
   var c2;
   var c3;
   alrt("f1");

   for (var i=1; i<ns; i++) {
   alrt("f2");
   jsonObjI = jsonObj[i];
   rootid=jsonObjI["root_id"];
   id=jsonObjI["id"];

   alrt("f15");

   author=jsonObjI["author"];
   body=jsonObjI["content"];
   sts+="<tr><td><table><tr>"; 

   alrt("f3");

   if (!rootid || rootid==0) {
       shifts[id]=0;
       ntab = 0;
   } else {
       ntab = shifts[id];
       if (!ntab) {
       rtab = shifts[rootid];
       ntab=rtab+1;  
       shifts[id]=ntab;
       };
   };

   alrt("f4");

   for (var j=0; j<ntab; j++) {
        sts+="<td>&nbsp;&nbsp;</td>";
   };

   c1="<p>"+author+"</p>";
   c2="<pre>"+body+"</pre>";

   alrt("f5");

   c3="<a href=\"javascript:replyOnPost("+id+",'"+USER+"')\">Reply</a>";
   sts+="<td><table><tr><td>"+c1+"</td></tr><tr><td>"+c2+"</td></tr><tr><td>"+c3+"</td></tr></table></td>";
   sts+="</tr></table></td></tr>"; 

   };


   };

   sts +="</table>";
   alrt("1:"+sts);
   alrt("2:"+divid);
   if (divid) { 
   doc = document.getElementById(divid);
   alrt("3:"+doc);
   doc.innerHTML = sts;
   }

  };

  pane() {

   var data;
   if (this.DATA) {
       data = this.DATA;
   } else {
       // retreive data
   }

  alrt(data);
  if (data) {
   
   var fixedResponse = data.replace(/'/g, '\"');
   alrt(fixedResponse);
   var jsonObj = JSON.parse(fixedResponse);
   alrt(jsonObj);
   var divid = this.XLAYER;
   alrt(divid);
   
   var sts ="<table><tr>";
   alrt(this.tits);
   alrt(this.cols);
   var nx = this.tits.length;

   for (var i=0; i<nx; i++) {
        var coli=this.cols[i];
        var titi=this.tits[i];
        sts+="<td>"+titi+"</td><td>&nbsp;</td><td>"+jsonObj[coli]+"</td><td>&nbsp;&nbsp;&nbsp;</td>";
   }

   sts+="</td></tr></table>";
   var doc = document.getElementById(divid);
   alrt(divid);
   doc.innerHTML = startPane ('')+sts+closePane ();

  }
  
  };

  loadList() {
   var x  = "";
   var vx = document.getElementById(this.XLAYER);
   var xn = this.DATA.length;
   x = x+"<table cellspacing=\"0\" cellpadding=\"0\" width=\"100%\">"; 
   for (var j=0; j<xn; j++) {
   var chk=""; 
   var ischk = "";
   var clz = "us";
   if (this.DATA[j].selected) clz = "us2"; 
   if (this.DATA[j].checked) ischk = "checked";
   if (this.DATA[j].editflag) chk = "<input name=\""+this.PREF+"\" type=checkbox "+ischk+">"; 
   x=x+"<tr class=\""+clz+"\"  onclick=\"window.alert('a');\" onMouseOver=\"this.style.cursor='pointer'\"><td>"+chk+"</td><td>"+this.DATA[j].kname+"</td></tr>"; 
   };
   x=x+"</table>"; 
   vx.innerHTML = x;
  }; 


  fillform() {

  var form = document.forms[this.FORMID];
  alrt (this.FORMID+" - "+form); 
  var n = this.ATTRIBS.size();
  for (var i=0; i<n; i++) {
  var par=this.ATTRIBS[i];   
  var val=this.PARAMS[par];  
  form.elements[i].value=val;
  } 

  };
 
  
canvas() { 

   var data;

   if (this.DATA) {
         data = this.DATA;            
         var url = this.URL+'?DATATYPE=JSON&FUNCTION=LOADPARAMETERS&USERID='+USER+'&ALIAS='+this.ALIAS;
         if (this.SELECTEDID) url=url+"&ROOTID="+this.SELECTEDID;  
         var ts = this;
         alrt ("Done: "+url);
                 new Ajax.Request(url,{
                     method:'get',
                     onComplete: function (transport, mfdata){
                     alrt ("data transport: "+transport.responseText,"x3");
                     alrt (ts);       
                     VARIABLE = JSON.parse(transport.responseText.replace(/"/g, "'"));
                     if (data) {
                     var mdl = data.replace(/"/g, "'");
                     alrt ("data-graph: "+mdl);
                     eval (mdl); 
                     } 
                     }

                 });

   } else {

       // retreive data

         var url = this.URL+'?DATATYPE=JSON&FUNCTION=LOADDATA&USERID='+USER+'&ALIAS='+this.ALIAS;
         if (this.SELECTEDID) url=url+"&ROOTID="+this.SELECTEDID;  
         var ts = this;
         alrt ("Done: "+url);
                 new Ajax.Request(url,{
                     method:'get',
                     onComplete: function (transport, mfdata){
                     alrt ("data transport: "+transport.responseText,"x1");
                     alrt (ts);       
                     ts.DATA=transport.responseText;
                     ts.canvas();
                     }

                 });


   }


  };

  preview() { 

   var data;

   if (this.DATA) {
       data = this.DATA;
   } else {
       // retreive data
   }

  if (data) {

   var vx = document.getElementById(this.XLAYER);
   vx.innerHTML = data;

  } 

  };


  checkList() {

   var doc;
   var data;

   if (this.DATA) {
       data = this.DATA;
   } else {
       // retreive data
   }
   
   if (!data) return;

   var fixedResponse = data.replace(/'/g, "\"");
   var jsonObj = JSON.parse(fixedResponse);
   var jsonObjI;
   var divid;
   var nsx=jsonObj.length;
   divid=this.XLAYER;
   doc = document.getElementById(divid);
   var sts = "<table border=0 width=\"100%\">"+
             "<tr><td>Search: </td> <td align=left><input id=\"SEARCHTEXT\" type=\"textfield\" length=16></td><td><a href=\"javascript:"+this.ALIAS+".search();\"><img noframe src=\"../../images/wdk/searchtopic.gif\"></a></td><td width=\"100%\"></td> </tr>";

   var objx;
   var vali;
   var key;
   var id;
   var cls = null;
   var bgcolor;
   var startIndex = 1;

   for (var i=startIndex; i<nsx; i++) {
        objx = jsonObj[i];
        key  = objx[this.xkeys[0]];
        vali = objx[this.cols[0]];
        sts+="<tr>";
        sts+="<td colspan=4 class=\""+cls+"\"><table><tr><td><input name=\"x"+key+"\" type=\"checkbox\"  checked=\"checked\"/></td><td>"+vali+"</td></tr></table></td>";
        sts+="</tr>";
   }

   sts+="</table>";
   var title="";
   doc.innerHTML = sts;
       
  };

  search (){
  
  var elc = document.getElementById("SEARCHTEXT");
  var sid;
  alrt(elc, "x2");
  var txt = elc.value;                                                                                                 
  if (this.ROOTID) {
      sid = this.ROOTID;
  }

  if (this.SEARCHID) {
      sid = this.SEARCHID;
  }                                        

  alrt (sid);
  alrt (txt);                              
  var xid = -1;
  if (this.JSONDATA && sid) {

      var jobj; 
      var nx = this.JSONDATA.length;
      for (var i=1; i<nx; i++) {
      jobj = this.JSONDATA[i];

      var data = jobj[sid];
      if (data && data==txt) {
      xid = i;
      this.SELECTED = xid;
      break;
      }

      }

  } 

  alrt (xid);
  this.STARTINDEX = Math.floor(xid/this.pagesize)*this.pagesize+1;
  this.reopen();

  }


  firstPage() {
  if (this.pagesize) {
  this.STARTINDEX=1;
  this.reopen();
  }
  };


  prevPage() {
  if (this.pagesize) {
  this.STARTINDEX=Math.max(this.STARTINDEX-this.pagesize,1);
  this.reopen();
  }
  };


  nextPage() {

  alrt("nx:"+this.STARTINDEX,"x2");
  if (this.pagesize) {
  this.STARTINDEX=Math.min(this.STARTINDEX+this.pagesize, Math.floor(this.JSONDATA.length/this.pagesize)*this.pagesize);
  alrt("t1: "+this.STARTINDEX); 
  this.reopen();
  }
  };


  lastPage() {
  if (this.pagesize) {
  this.STARTINDEX=Math.floor(this.JSONDATA.length/this.pagesize)*this.pagesize;
  this.reopen();
  }
  };


  gridToHTML(){

   var data;

   if (this.DATA) {
       data=this.DATA;
   } else {
      // retreive data
   }
  
   alrt ("data2: "+data);

   var doc;
   var jsonObjI;
   var bgtop  =  "PowderBlue";
   var extended = this.EXT;
   var nsx = 0;

   if (data) { 
   var fixedResponse = data.replace(/'/g, '\"');
   alrt ("data3: "+fixedResponse);
   var jsonObj = JSON.parse(fixedResponse);
   this.JSONDATA = jsonObj;
   alrt ("jsonObj: "+jsonObj);
   nsx = jsonObj.length;
   alrt ("nsx: "+nsx);
   }
 
   
   this.PAGES=1;
   if (this.pagesize) {
   alrt ("pagesize: "+this.pagesize);
   if (nsx>this.pagesize) {
       this.PAGES=Math.ceil(nsx/this.pagesize);
   }
   }

   var controlPanel; 
   controlPanel="<table border=0><tr><td width=\"30\"> </td>";
   if (this.controls) {
       this.controls.forEach(function(item, i, arr) {
       controlPanel+="<td>"+getUIWidgetForAction  (item) +"</td>";
   });

   }

   controlPanel+="</tr></table>";

   var sts =  "<table border=0 width=\"100%\"><tr><td valign=top><table width=\"100%\"><tr><td><table width=\"100%\"><tr>  <td>Search: </td> <td align=left><input id=\"SEARCHTEXT\" type=\"textfield\" length=16></td><td><a href=\"javascript:"+this.ALIAS+".search();\"><img  noframe src=\"../../images/wdk/searchtopic.gif\"></a></td>"+
   "<td>"+controlPanel+"</td>"+
   "<td align=right width=\"100%\"><a href=\"javascript:"+this.ALIAS+".firstPage();\"><img noframe src=\"../../images/wdk/PREVIOUS_ARROW.gif\"></a></td>"+
   "<td align=right width=\"100%\"><a href=\"javascript:"+this.ALIAS+".prevPage();\"><img noframe src=\"../../images/wdk/PREV_STEP.gif\"></a></td>"+
   "<td><a href=\"javascript:"+this.ALIAS+".nextPage();\"><img noframe src=\"../../images/wdk/NEXT_STEP.gif\"></td>"+
   "<td><a href=\"javascript:"+this.ALIAS+".lastPage();\"><img noframe src=\"../../images/wdk/NEXT_ARROW.gif\"></td>"+
   "</tr></table> </td></tr><tr><td width=\"100%\"><table width=\"100%\"><tr><td>";
   alrt(this.ALIAS);   

   var nc = this.tits.length;
   sts+="<table width=\"100%\" border=0><tr><td  bgcolor=\""+bgtop+"\"></td>";
   for (var i=0; i<nc; i++) {
        sts+="<td  bgcolor=\""+bgtop+"\" width=\""+this.colw[i]+"\" class=\""+this.styles[0]+"\">"+this.tits[i]+"</td>"
   }; 

   if (extended) {
   sts+="<td  bgcolor=\""+bgtop+"\" class=\""+this.styles[0]+"\" colspan=2>"+""+"</td>";
   }

   if (this.checkbox) {
   sts+="<td  bgcolor=\""+bgtop+"\" class=\""+this.styles[0]+"\">"+""+"</td>";
   }

   sts+="</tr>";


   var objx;
   var vali;
   var odd = true;
   var cls = null;
   var bgcolor;
   var selected;
   var img;                                   
   var startIndex = 1;
   var ps=nsx;
   var txtcolor = DEFAULTTEXTCOLOR;

   if (this.STARTINDEX) {
       startIndex = this.STARTINDEX; 
   } else {
       this.STARTINDEX = 1;
   }

   if (this.pagesize) { 
       ps= Math.min(startIndex+this.pagesize-1,nsx-1);
   } 

   alrt("Test");

   if (this.select) {           
       if (!this.SELECTED) {
           this.SELECTED = startIndex;
           objx = jsonObj[startIndex];
           if (this.ROOTID) {
              this.SELECTEDID = objx[this.ROOTID]; 
           } 

       }
   } 

   alrt ("f2: "+startIndex+" - "+ps+"-"+this.SELECTED+"-"+this.ROOTID);


   for (var i=startIndex; i<=ps; i++) {

        alrt ("rootid: "+i);
        if (odd) bgcolor="Khaki";
        else bgcolor="LavenderBlush";


        if (odd) cls = this.styles[1];
        else cls = this.styles[2];

        
        var js="";
        var ID="";
                                                                                                                         

        sts+="<tr class=\""+cls+"\" >";
        objx = jsonObj[i];
        this.OBJ = objx;
        if (this.ROOTID) {
            ID = objx[this.ROOTID]; 
        } 
        alrt("RootId:"+this.ALIAS+"."+this.ROOTID+"-"+ID,"x1");

        if (this.select) {
            js = "onclick=\""+this.ALIAS+".selectRow("+i+",'"+ID+"');\"";
        } 

        odd = !odd; 
        img="&nbsp;";
  
        if (this.SELECTED && (i==this.SELECTED)) img="<img noframe src=\"../../images/wdk/CURSOR.PNG\" />";
       
        sts+="<td  valign=top  bgcolor=\""+bgcolor+"\" class=\""+cls+"\"><pre class=\""+cls+"\"  " +js+">"+img+"</pre></td>";
        alrt("Start legend view.");
        if (this.LEGEND) {
            txtcolor=eval(this.LEGENDJS);
        }

        alrt(txtcolor);

        for (var j=0; j<nc; j++) {
             vali = this.getFieldByName(this.cols[j]);

             if (!vali) vali="&nbsp;"; 
             sts+="<td  valign=top  bgcolor=\""+bgcolor+"\" class=\""+cls+"\"><pre class=\""+cls+"\" " +js+"> <font color=\""+txtcolor+"\">"+vali+"</font></pre></td>";
        };                       

        var im1 = "<a href=\"\"><img noframe src=\"../../images/XIMAGES/XBUS_SELECT.gif\"></a>";
        var im2 = "<a href=\"javascript:"+this.ALIAS+".showRowDetails("+i+"),'Message&nbsp;Body');\"><img noframe src=\"../../images/XIMAGES/editor.gif\"></a>";
        var im3 = "<a href=\"javascript:"+this.ALIAS+".selectCheckBoxRow("+i+",'"+ID+"');\"><img noframe src=\"../../images/wdk/BLANKBOX.gif\"></a>";

        if (this.CHECKED[i]) {
        im3 = "<a href=\"javascript:"+this.ALIAS+".selectCheckBoxRow("+i+",'"+ID+"');\"><img noframe src=\"../../images/wdk/CHKBOX.gif\"></a>";
        }
       
        if (extended) {
             sts+="<td bgcolor=\""+bgcolor+"\" class=\""+cls+"\">"+im1+"</td>";
             sts+="<td bgcolor=\""+bgcolor+"\" class=\""+cls+"\">"+im2+"</td>";
        }

        if (this.checkbox) {
             sts+="<td bgcolor=\""+bgcolor+"\" class=\""+cls+"\">"+im3+"</td>";
        }


        sts+="</tr>";
   }

   sts+="</table>";
   var pgControl = "";
   var legend = this.getLegend();
   if (legend) {
       sts = sts + "<tr><td>"+legend+"</td></tr>";
   }
   alrt ("f4: ");

   if (this.pagesize) { 

   pgControl = "<tr><td align=center width=\"100%\"><table  class=\""+this.styles[5]+"\"><tr>";
   var pgId = this.PAGE;
   var pmin = Math.max(1, pgId-npmax);
   var pmax = Math.min(this.NPAGES, pgId+npmax);
   var inx;
   inx = pmin;
   var impg;
   while (inx<=pmax) {
          if (inx == pgId) impg = "button4as";
          else  impg = "button4a";
          pgControl+="<td align=\"center\" class=\""+impg+"\">"+inx+"</td>";
          inx=inx+1;
   }

   pgControl += "</tr></table></td></tr>";


   
   } else {

   window.alert ("Data not loaded");   

   }

   alrt ("f5: ");

   sts =  sts+ "   </td></tr> </table></td> </tr> </table> </td> </tr>"+ pgControl +"</table>";
   this.HTML = sts;
 
   return sts;

  };


  grid() { 

   var title;
   title="";
   if (this.TITLE) {
   title = this.TITLE; 
   }  
   var doc;
   alrt (this.XLAYER);
   doc = document.getElementById(this.XLAYER);
   doc.innerHTML = startPane2 (title)+this.gridToHTML()+closePane2 ();

  };

  styleCode(evID, rowid, colid) {
         var c = "background-color : \"LightGray\"";
         return c;
  };

  indexingMatrix() {
  };
 

  matrixGrid() {

   var doc;
   var data;

   var divid = this.XLAYER;
   var title = this.TITLE;
   if (this.DATA) {
       data = this.DATA;
   } else {
       // retreive data
   }

   alrt(data);

   var fixedResponse = data.replace(/'/g, '\"');

   alrt(fixedResponse);
   var jsonObj = JSON.parse(fixedResponse);
   var jsonObjI;
   nsx = jsonObj.length;
   var bgtop  =  "PowderBlue";               
   doc = document.getElementById(divid);
  

   var sts =  "<table border=0 cellpadding=0 cellspacing=0  width=\"100%\"><tr><td><table border=0 width=\"100%\"><tr><td></td></tr><tr><td width=\"100%\">"+
   "<table border=0 width=\"100%\"><tr><td>";
   var nc = this.tits.length;
   indexingMatrix();
   sts+="<table width=\"100%\" border=0><tr>";
   var cls = null;
   for (var i=0; i<nc; i++) {
        cls=this.styles[0];
        bg ="NavajoWhite";
        if (i==0) {
        cls=this.styles[1];
        bg="LightBlue";
        }
        sts+="<td bgcolor=\""+bg+"\" align=center width=\""+this.colw[i]+"\" class=\""+cls+"\">"+this.tits[i]+"</td>";
   }; 

   sts+="</tr>";                                                                 

   sts+="<tr><td colspan="+nc+"><div style=\"width:100%;overflow:auto;height:400px;\"><table border=0 cellspacing='1' cellpadding='0'  width=\"100%\">";
            
   var objx;
   var vali;
   var bg;
   var ist = 0;                     
   var odd = true;
   var useStripes = true;
   var nstr = 2;

  
  
   for (var i=0;i<nsx;i++) {

        sts+="<tr class=\""+cls+"\">";
        objx = jsonObj[i];
        for (var j=0; j<nc; j++) {
             cls = this.styles[2];
             if (j==0) cls = this.styles[1];
             vali = objx[this.cols[j]];
             if (j==0) {
             if (useStripes){

             ist = ist + 1;
             if (ist > nstr) {
                ist = 1;
                odd = !odd;
             }                               

             if (odd) bg = "Blue";  
             else bg = "Pink";
 
             } else {                         
            
             bg = "Blue";  
      
             }   // end of stripe condition                                                           

             if (!vali) vali=""; 
             sts+="<td  bgcolor=\""+bg+"\" width=\""+this.colw[j]+"\">"+vali+"</td>";
             
             } else {

             bg = "Yellow";  
             if (!vali) {
             vali="";
             bg = "Thistle";              
             } 

             var st = getStyleCode(vali, i, j);     

             sts+="<td style=\""+st+"\" width=\""+this.colw[j]+"\"  onclick=\""+this.ALIAS+".showDetails("+vali+",'Event&nbsp;Body');\">"+vali+"</td>";
             }

        };  // end of all events

        sts+="</tr>";
   }

   sts+="</table></div>";
   sts+="</td></tr>\n";
   sts+="</table>";
   sts =  sts+ "   </td></tr> </table>";
   PREVREF = "javascript:load";
   NEXTREF = "javascript:load";
   doc.innerHTML = startNavPane (title)+sts+closeNavPane ();

  };                                                

  setFieldByName(name, value) {
      this.ATTRIBS [Array.length] = name;
      this.PARAMS [name] = value;
  };

  showDetails(col, row, tit) {             
      var x;
      var doc = document.getElementById(this.DETID);
      var data = this.DETAILS;
      if (data) {
      var fixedResponse = data.replace(/\\'/g, "'");
      var jsonObj = JSON.parse(fixedResponse);
      var data_i = jsonObj[row-1];
      x = data_i[col-1];
      doc.innerHTML = printStartForm(tit,this.DETID) + "<pre>" + x + "</pre>" + printFinForm();
      }
      view (this.DETID);
      $("#"+this.DET).slideDown('slow');
  };

  showRowDetails(row, tit) {
      var x;
      var data_i; 
      var doc = document.getElementById(this.DETID);
      if (this.EXTDATA) {
      var data = this.EXTDATA;
      var fixedResponse = data.replace(/'/g, '\"');
      var jsonObj = JSON.parse(fixedResponse);
      data_i = jsonObj[row-1];
      var data_i_key;

      if (data_i.startsWith("@")) {
          data_i_key=data_i.substring(1);
          data = this.DATA;
          if (data) {
          fixedResponse = data.replace(/'/g, '\"');
          jsonObj = JSON.parse(fixedResponse);
          data_i = jsonObj[row][data_i_key];
          }
      }

      } else if (this.METADATA) {

        var data=this.DATA;
        if (data) { 
        var fixedResponse = data.replace(/'/g, '\"');
        jsonObj = JSON.parse(fixedResponse);
        var data_row = jsonObj[row];
        var nsx = this.METADATA.length;
        data_i ="";  
        for(var i=0; i<nsx; i++) {
        data_i = data_i+this.METADATA[i]+": "+jsonObj[this.METADATA[i]]+"\n";
        }

        }
      
      } 


      if (data_i) {
      x = printStartForm(tit,this.DETID)+"<pre>" + data_i +"</pre>"+ printFinForm();      
      doc.innerHTML = x;
      view (this.DETID);
      $("#"+this.DETID).slideDown('slow');
      }      
  };

};



// --------------------------------  Gest Control over of Graphis Canvas  ----------------- 
class GraphisWidget {

  constructor(name) {
        this.name = name;
        this.PARAMS = new Object();
        this.ATTRIBS = new Array();
        this.TYPE = "GRAPHIS";
  };

  getSelected (){
     return null;
  };

  getChecked (){
     return null;
  };

  open() {
  };

  getFieldByName(name) {
      return this.PARAMS [name];
  };

  setFieldByName(name, value) {
       this.ATTRIBS [Array.length] = name;
       this.PARAMS [name] = value;
  };

  draw(context) {
       context.strokeRect(this.x, this.y, this.w, this.h);
  };

  over(x, y) {

  if (this.x<x && (this.x+this.w) >x && this.y<y && (this.h+this.y)>y) return true;
  else return false;

  }

};

// ----------------------    composition widget --------------------------------------------
class UICOMPOSITION {

  constructor() {
  
    this.PARAMS = new Object();
    this.ATTRIBS = new Array();
    this.TYPE = "COMPOSITION";

  };
                                             
  getSelected (){
     var selected;
     if (this.MASTER) {
         selected = this.MASTER.getSelected();
     }
     return selected;
  };


  submit() {

     if (this.MASTER) {
         if (this.FUNCTION) {
         this.MASTER.FUNCTION=this.FUNCTION;
         }
         this.MASTER.submit();
     }

  };

  getChecked (){
     var checked;
     if (this.MASTER) {
         checked = this.MASTER.getChecked();
     }

     return checked;
  };

  setFieldByName(name, value) {
       this.ATTRIBS [this.ATTRIBS.length] = name;
       this.PARAMS [name] = value;
  };

  reopen() {
      this.view(false);
  };

  open() {
      this.view(true);
  };

  view(fldiv) {
    var title;

    if (fldiv) { 
    if (CURDIV) {
        hide(CURDIV);
    } 
    CURDIV=this.XLAYER;
    view(this.XLAYER);
    }


    if (this.MASTER) {
        alrt(fldiv+" - "+this.MASTER.ALIAS+"-"+this.XLAYER);
        this.MASTER.reopen();
    }


  };




};

// --------------------------------  Gest Control over of Graphis Canvas  ----------------- 
// ----------------------  WIDGET  or GOOGLEMAP Presentation -------------------------------
class WIDGETGEO {

  constructor() {
  this.PARAMS = new Object();
  this.ATTRIBS = new Array();
  this.TYPE = "GEO";
  }


  getSelected (){
     return null;
  };

  getChecked (){
     return null;
  };


  reopen() {
    this.view(false);
  }
 
  open() {
    this.view(true);
  }

  view(fldiv) {

    alrt(this.XLAYER+" Open: "+fldiv);
    if (fldiv) {
    if (this.XLAYER) {
    if (CURDIV) {
        hide(CURDIV);
    } 

    CURDIV=this.XLAYER;
    view(this.XLAYER);
    alrt(CURDIV);
    eval(this.DRAWJS);

    }
    }


  };

  setFieldByName(name, value) {
       this.ATTRIBS [this.ATTRIBS.length] = name;
       this.PARAMS [name] = value;
  };

  fillMAP() {

  var doc = document.getElementById(this.XLAYER);
  alrt(this.XLAYER+" Open:--------------------  "+doc);

  var map = null;

       // Display the map, with some controls and set the initial location 
  var myLatlng = new google.maps.LatLng(55.75,37.52);

  var mapOptions = {
    zoom: 14,
    center: myLatlng,
    mapTypeId: google.maps.MapTypeId.SATELLITE
  }
  
       // Display the map, with some controls and set the initial location 
  map = new google.maps.Map(doc, mapOptions);
  
  
  };

};



function drawAll(map, context) {
Object.keys(map).forEach(function (key) {
       map[key].draw(context);
});

}


function cnvs_getCoordinates(e)
{
x=e.clientX;
y=e.clientY;
xs=e.layerX;
ys=e.layerY;

var x0=document.getElementById("graphis").style.left;
var y0=document.getElementById("graphis").style.top;
var p = document.getElementById("xycoordinates");

p.style.position="absolute";
p.style.left=x+"px";
p.style.top=y+"px";

p.innerHTML="Coordinates: (" + xs + "," + ys + " : " + x0 + "," + y0 + ")";
}

function displayPane(x, y, info, pane)
{
pane.innerHTML = "<p><font color='red'>" + info +"</font></p>";
pane.style.zindex="-110";
pane.style.position="absolute";
pane.style.left=x+"px";
pane.style.top=y+"px";
pane.style.visibility="visible";
pane.style.display="block";
}

function displayWidget(map,divEl,e)
{

xp=e.pageX;
yp=e.pageY;

x=e.layerX;
y=e.layerY;
var x0=divEl.style.left;
var y0=divEl.style.top;

xs=x0.substring(0,x0.length-2);
ys=y0.substring(0,y0.length-2);
xsi = xs;
ysi = ys;
var p = document.getElementById("xycoordinates");
                                                        
Object.keys(map).forEach(function (key) {

if (map[key].over(x-xsi, y-ysi)) {
  displayPane(xp, yp, map[key].memo, p)
} else {
};

});

}

function clickWidget(map,divEl,e)
{
var x0=divEl.style.left;
var y0=divEl.style.top;

xs=x0.substring(0,x0.length-2);
ys=y0.substring(0,y0.length-2);
xp=e.pageX;
yp=e.pageY;
x=e.layerX;
y=e.layerY;
xsi = xs;
ysi = ys;

var p = document.getElementById("xycoordinates");

Object.keys(map).forEach(function (key) {
       if (map[key].over(x-xsi, y-ysi)) {
           displayPane(xp, yp, "Execute Operation", p);
           eval(map[key].JS);
       };
});


}

function cnvs_clearCoordinates()
{
document.getElementById("xycoordinates").innerHTML="";
}

function openSlowly(id) {
         $("#"+id).show(1000);

};

function closeSlowly(id) {
         $("#"+id).hide(1000);
};

function loadSlowly(id,m, img) {
     
         $("#"+id).slideToggle("slow");
         $("#"+id).slideToggle("slow");
         $("#"+m).attr("src",img);
};

function loadFade(id) {
     
         $("#"+id).fadeTo('slow',0.4);
};



function refreshFileList() {
    var ns = filesIn.size();
    var ts = "<table><tr>";
    for (var i=0; i<ns; i++ ) {
         var json = filesIn[i];
         if (json == null) continue;
         var typ = json.type.toLowerCase(); 
         var img = "/images/media/Image-zip.png";
         if (typ=="jpeg") {
         img = "/images/media/Image-jpg.png";
         } else if (typ=="jpg") {
         img = "/images/media/Image-jpg.png";
         } else if (typ=="gif") {
         img = "/images/media/Image-image-gif.png";
         } else if (typ=="wav") {
         img = "/images/media/Image-audio-x-wav.png";
         } else if (typ=="avi") {
         img = "/images/media/Image-avi.png";
         } else if (typ=="mpeg") {       
         img = "/images/media/Image-audio-mpeg.png";
         } else if (typ=="png") {
         img = "/images/media/Image-image-png.png";
         } else if (typ=="zip") {
         img = "/images/media/Image-application-x-gzip.png";
         } else if (typ=="pdf") {
         img = "/images/media/Image-pdf.png";
         } else if (typ=="txt") {
         img = "/images/media/Image-txt.png";
         };
         ts = ts+"<td><table><tr><td> <img width=16 height=16 noframe onclick=\"removeFile("+json.idfile+")\" src=\"/images/email/PNGexit.png\" /> </td>"+
                 "<td>"+json.name+"</td></tr>"+"<tr><td colspan=2><img width=48 height=48 noframe src=\""+img+"\" /></td></tr></table></td>";

    };
 
    ts = ts+"</tr></table>";
    document.getElementById(CURRENT_STAGE).innerHTML = ts;


};

function removeFile(idfile) {

    $.ajax({
            url: '/cgi-bin/fupload.pl?idfile='+idfile,
            cache: false,
            contentType: false,
            processData: false,
            type: 'DELETE',     
            complete: function(data, status){

            if (status=='success') { 


                var nx = filesIn.size();
                for (var i=0; i<nx; i++) { 
                if (filesIn[i] != null && filesIn[i].idfile == idfile) {
                filesIn[i]=null; 
                break;
                };
                
                }

                refreshFileList();


            }}});


};



function initUpload (dv) {
$("#"+dv).submit( function(e) {
    e.preventDefault();
    var data = new FormData(this); // <-- 'this' is your form element
    $.ajax({
            url: '/cgi-bin/fupload.pl',
            data: data,
            cache: false,
            contentType: false,
            processData: false,
            type: 'POST',     
            complete: function(data, status){

            if (status=='success') {      
                var nx = data.responseText.indexOf("\n\n");      
                var json = data.responseText.substring(nx+2);
                var resp = JSON.parse(json); 
                filesIn[filesIn.size()] = resp;
                refreshFileList(); 
            };

            }});

   });
};



function appendIOT(IOT_S) {
// set up IOT_SCHEMAS
var xns =  IOT_S.size();
for (var i=0; i<xns; i++) {
     var iot = IOT_S[i];
     var IOT_WIDGET = new WIDGETUI();
     IOT_WIDGET.ALIAS=iot;
     IOT_WIDGET.URL=M2M_URL;
     IOT_WIDGET.XLAYER = "GRAPH";
     IOT_WIDGET.JS = "NAVMAP['"+iot+"'].open();"+iot+"('VGRAPHIS');";
     IOT_WIDGET.TITLE = iot;
     IOT_WIDGET.EXT = true;
     NAVMAP[iot] = IOT_WIDGET;
}; 

}


function appendIOTKEYS(IOT_S) {
// set up IOT_SCHEMAS
var xns =  IOT_S.size();
for (var i=0; i<xns; i++) {
     var iot = IOT_S[i];
     KEYS.push(iot);
     BOXS.push(iot);
}; 

}


function load_div(iddiv) {
$("#"+iddiv).hide(1000);
$("#"+iddiv).show(1000);
}


