"use strict";
/*Compiled using Cheerp (R) by Leaning Technologies Ltd*/
var __imul=Math.imul;
var __fround=Math.fround;
var oSlot=0;var nullArray=[null];var nullObj={d:nullArray,o:0};
function fetchBuffer(p){
	var b=null;
	if(typeof self==='object')b=fetch(p).then(r=>r.arrayBuffer());
	else if(typeof require==='function'){
		p=require('path').join(__dirname, p);
		b=new Promise((y,n)=>{
			require('fs').readFile(p,(e,d)=>{
				if(e)n(e);
				else y(d);
			});
		});
	}else b=new Promise((y,n)=>{
		y(read(p,'binary'));
	});
	return b;
}
function _cheerp_invalidate_asset_cache(){
	__ZL13getAssetNamesv();
	__ZNSt6vectorISsSaISsEE5clearB7v160000Ev();
}
function __ZL16cheerp_ls_has_jsPKc(Larg0,Marg0){
	var tmp0=null;
	tmp0=window.__vvvvvvPersistMap||null;
	if(Larg0!==nullArray||Marg0!==0){
		if(tmp0!==null)return (tmp0.has(__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0)))|0;
		return 0|0;
	}
	return 0|0;
}
function __ZN6client6String8fromUtf8EPKcj(Larg0,Marg0){
	var tmp0=0,tmp1=null,Lgeptoindexphi=0,tmp3=0,tmp4=0,tmp5=0,tmp6=null;
	tmp1=String();
	tmp3=-1;
	Lgeptoindexphi=0;
	while(1){
		tmp0=Larg0[Marg0+Lgeptoindexphi|0]|0;
		if((tmp0&255)!==0){
			tmp5=tmp0&255;
			if(tmp0<<24>-16777216){
				tmp4=tmp5;
			}else if((tmp0&255)<192){
				tmp4=(tmp5&63)+(tmp4<<6)|0;
			}else if((tmp0&255)<224){
				tmp4=tmp5&31;
			}else if((tmp0&255)<240){
				tmp4=tmp5&15;
			}else{
				tmp4=tmp5&7;
			}
			tmp3=tmp3-1|0;
			Lgeptoindexphi=Lgeptoindexphi+1|0;
			a:{
				if((tmp3|0)!==0)if((Larg0[Marg0+Lgeptoindexphi|0]&192)===128)break a;
				if(tmp4>>>0<65536){
					tmp6=String.fromCharCode(tmp4);
					tmp1=tmp1.concat(tmp6);
				}else{
					tmp5=tmp4-65536|0;
					tmp6=String.fromCharCode((tmp5>>>10)+55296|0);
					tmp1=tmp1.concat(tmp6);
					tmp6=String.fromCharCode((tmp4&1023)+56320|0);
					tmp1=tmp1.concat(tmp6);
					tmp4=tmp5;
				}
			}
			if((tmp3|0)!==0)continue;
			return tmp1;
		}
		break;
	}
	return tmp1;
}
function __ZL16cheerp_ls_set_jsPKcPKhj(Larg0,Marg0,Larg1,Marg1,Larg2){
	var tmp0=null,tmp1=null,tmp2=null,tmp3=0,tmp4=0,tmp5=0;
	if(Larg0!==nullArray||Marg0!==0)if(Larg1!==nullArray||Marg1!==0)if((Larg2|0)!==0){
		tmp0=window.__vvvvvvPersistMap||null;
		tmp1=__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0);
		tmp2=new Uint8Array((+(Larg2>>>0)));
		if(Larg2-1>>>0<3){
			tmp3=0;
		}else{
			tmp3=Larg2& -4;
			tmp4=0;
			while(1){
				tmp2[0+tmp4|0]=Larg1[Marg1+tmp4|0]|0;
				tmp5=tmp4+1|0;
				tmp2[0+tmp5|0]=Larg1[Marg1+tmp5|0]|0;
				tmp5=tmp4+2|0;
				tmp2[0+tmp5|0]=Larg1[Marg1+tmp5|0]|0;
				tmp5=tmp4+3|0;
				tmp2[0+tmp5|0]=Larg1[Marg1+tmp5|0]|0;
				tmp4=tmp4+4|0;
				if((tmp4|0)!==(tmp3|0))continue;
				break;
			}
		}
		tmp4=Larg2&3;
		if((tmp4|0)!==0){
			tmp5=0;
			while(1){
				tmp2[0+tmp3|0]=Larg1[Marg1+tmp3|0]|0;
				tmp5=tmp5+1|0;
				if((tmp5|0)!==(tmp4|0)){
					tmp3=tmp3+1|0;
					continue;
				}
				break;
			}
		}
		if(tmp0!==null)tmp0.set(tmp1,tmp2);
		window.__vvvvvvPersistFlush && window.__vvvvvvPersistFlush(tmp1, tmp2);
	}
}
function __ZL17cheerp_ls_size_jsPKc(Larg0,Marg0){
	var tmp0=null,tmp1=null;
	tmp1=window.__vvvvvvPersistMap||null;
	if(Larg0!==nullArray||Marg0!==0){
		if(tmp1!==null){
			tmp0=__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0);
			if(tmp1.has(tmp0)){
				tmp1=tmp1.get(tmp0);
				if(tmp1!==null)return ~~ +tmp1.byteLength|0;
				return 0|0;
			}
			return 0|0;
		}
		return 0|0;
	}
	return 0|0;
}
function __ZL17cheerp_ls_read_jsPKcPvj(Larg0,Marg0,Larg1,Marg1,Larg2){
	var tmp0=null,tmp1=null,tmp2=0,tmp3=0,tmp4=0;
	tmp1=window.__vvvvvvPersistMap||null;
	if(Larg0===nullArray&&Marg0===0)return 0|0;
	if(tmp1===null)return 0|0;
	tmp0=__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0);
	if(!(tmp1.has(tmp0)))return 0|0;
	tmp1=tmp1.get(tmp0);
	if(tmp1===null)return 0|0;
	if((~~ +tmp1.byteLength|0)!==(Larg2|0))return 0|0;
	if(Larg2>>>0<4){
		tmp2=0;
	}else{
		tmp2=Larg2& -4;
		tmp3=0;
		while(1){
			Larg1[Marg1+tmp3|0]=tmp1[0+tmp3|0]|0;
			tmp4=tmp3+1|0;
			Larg1[Marg1+tmp4|0]=tmp1[0+tmp4|0]|0;
			tmp4=tmp3+2|0;
			Larg1[Marg1+tmp4|0]=tmp1[0+tmp4|0]|0;
			tmp4=tmp3+3|0;
			Larg1[Marg1+tmp4|0]=tmp1[0+tmp4|0]|0;
			tmp3=tmp3+4|0;
			if((tmp3|0)!==(tmp2|0))continue;
			break;
		}
	}
	tmp3=Larg2&3;
	if((tmp3|0)===0)return 1|0;
	tmp4=0;
	while(1){
		Larg1[Marg1+tmp2|0]=tmp1[0+tmp2|0]|0;
		tmp4=tmp4+1|0;
		if((tmp4|0)===(tmp3|0))return 1|0;
		tmp2=tmp2+1|0;
		continue;
	}
}
function __ZL19cheerp_ls_remove_jsPKc(Larg0,Marg0){
	if(Larg0!==nullArray||Marg0!==0)window.__vvvvvvPersistMap && window.__vvvvvvPersistMap.delete(__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0)); window.__vvvvvvPersistDelete && window.__vvvvvvPersistDelete(__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0));;
}
function __Z19cheerp_schedule_rafv(){
	var tmp0=null;
	if((HEAP8[4433148]&255)===0){
		tmp0=__Z19cheerp_raf_callbackd;
		+requestAnimationFrame(tmp0);
	}
}
function __Z19cheerp_raf_callbackd(Larg0){
	var tmp0=0,tmp1=0,tmp2=null,tmp3=null;
	tmp0=_SDL_GetTicks()|0;
	tmp1=HEAP32[1107053]|0;
	tmp2=2292152;
	HEAP32[tmp2>>2]=tmp0;
	HEAP32[4+tmp2>>2]=tmp1;
	HEAP32[tmp2>>2]|0;
	HEAP32[4+tmp2>>2]|0;
	tmp3=2291616;
	HEAP32[tmp3>>2]|0;
	HEAP32[4+tmp3>>2]|0;
	__ZN4Game12get_timestepEv()|0;
	tmp0=HEAP32[tmp2>>2]|0;
	tmp1=HEAP32[4+tmp2>>2]|0;
	HEAP32[tmp3>>2]=tmp0;
	HEAP32[4+tmp3>>2]=tmp1;
	tmp2=2290392;
	tmp0=HEAP32[tmp2>>2]|0;
	tmp1=HEAP32[4+tmp2>>2]|0;
	tmp3=2289152;
	HEAP32[tmp3>>2]=tmp0;
	HEAP32[4+tmp3>>2]=tmp1;
	tmp0=_SDL_GetTicks()|0;
	tmp1=HEAP32[1107053]|0;
	HEAP32[tmp2>>2]=tmp0;
	HEAP32[4+tmp2>>2]=tmp1;
	__ZL9deltaloopv();
	if((HEAP8[4433148]&255)===0){
		tmp2=__Z19cheerp_raf_callbackd;
		+requestAnimationFrame(tmp2);
	}
}
function __Z11cheerp_quitv(){
	HEAP8[4433148]=1;
}
function __ZN12cheerpCanvas4initEii(){
	var tmp0=null,tmp1=null,tmp2=null,tmp3=null;
	tmp0=1106352|0;
	tmp1=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp0>>0);
	tmp2=document.getElementById(tmp1);
	__ZN12cheerpCanvasL8g_canvasE=tmp2;
	tmp1=1078880|0;
	if(tmp2===null){
		tmp2=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp1>>0);
		tmp3=document.createElement(tmp2);
		__ZN12cheerpCanvasL8g_canvasE=tmp3;
		tmp0=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp0>>0);
		tmp3.id=tmp0;
		tmp0=document.body;
		tmp0.appendChild(__ZN12cheerpCanvasL8g_canvasE);
	}
	__ZN12cheerpCanvasL8g_canvasE.width=640;
	__ZN12cheerpCanvasL8g_canvasE.height=480;
	tmp0=__ZN12cheerpCanvasL8g_canvasE.style;
	tmp2=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1106364>>0);
	tmp3=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1106380>>0);
	tmp0.setProperty(tmp2,tmp3);
	tmp0=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1078876>>0);
	tmp2=__ZN12cheerpCanvasL8g_canvasE.getContext(tmp0);
	__ZN12cheerpCanvasL12g_visibleCtxE=tmp2;
	tmp2.imageSmoothingEnabled=0;
	tmp2=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp1>>0);
	tmp3=document.createElement(tmp2);
	__ZN12cheerpCanvasL12g_backCanvasE=tmp3;
	tmp3.width=640;
	__ZN12cheerpCanvasL12g_backCanvasE.height=480;
	tmp2=__ZN12cheerpCanvasL12g_backCanvasE.getContext(tmp0);
	__ZN12cheerpCanvasL5g_ctxE=tmp2;
	tmp2.imageSmoothingEnabled=0;
	__ZN12cheerpCanvasL8g_targetE=0;
}
function _cheerpCreate_ZN6client6StringC2EPKc(Larg0,Marg0){
	var tmp0=null,Lgeptoindexphi=0,tmp2=null;
	tmp0=String();
	if((Larg0[Marg0]&255)===0)return String(tmp0);
	Lgeptoindexphi=0;
	while(1){
		tmp2=String.fromCharCode(Larg0[Marg0+Lgeptoindexphi|0]<<24>>24);
		tmp0=tmp0.concat(tmp2);
		Lgeptoindexphi=Lgeptoindexphi+1|0;
		if((Larg0[Marg0+Lgeptoindexphi|0]&255)!==0)continue;
		break;
	}
	return String(tmp0);
}
function __ZN12cheerpCanvas9clearMainEhhhh(){
	var tmp0=0,tmp1=null,tmp2=null,tmp3=null,tmp4=null;
	tmp0=__ZN12cheerpCanvasL8g_targetE|0;
	a:{
		if((tmp0|0)!=(0|0)){
			tmp0=HEAP32[tmp0>>2]|0;
			if(tmp0>>>0<=8191){
				tmp1=__ZN12cheerpCanvasL8g_texMapE[tmp0];
				if(tmp1!==null){
					tmp1=tmp1.a1;
					if(tmp1!==null)break a;
				}
			}
		}
		tmp1=__ZN12cheerpCanvasL5g_ctxE;
	}
	tmp2=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1074304>>0);
	tmp3=String(0);
	tmp2=tmp2.concat(tmp3);
	tmp3=1074312|0;
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp3>>0);
	tmp2=tmp2.concat(tmp4);
	tmp4=String(0);
	tmp2=tmp2.concat(tmp4);
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp3>>0);
	tmp2=tmp2.concat(tmp4);
	tmp4=String(0);
	tmp2=tmp2.concat(tmp4);
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp3>>0);
	tmp2=tmp2.concat(tmp4);
	tmp4=String(1);
	tmp2=tmp2.concat(tmp4);
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1074316>>0);
	tmp2=tmp2.concat(tmp4);
	tmp1.fillStyle=tmp2;
	tmp0=__ZN12cheerpCanvasL8g_targetE|0;
	if((tmp0|0)!=(0|0)){
		tmp1.fillRect(0,0,(+(HEAP32[4+tmp0>>2]|0)),(+(HEAP32[8+tmp0>>2]|0)));
		return;
	}
	tmp1.fillRect(0,0,640,480);
}
function __ZN12cheerpCanvas13createTextureEii(Larg0,Larg1){
	var tmp0=0,tmp1=null,tmp2=0,tmp3=null;
	tmp0=_malloc(28)|0;
	tmp2=__ZN12cheerpCanvasL11g_nextTexIdE|0;
	__ZN12cheerpCanvasL11g_nextTexIdE=tmp2+1|0;
	HEAP32[tmp0>>2]=tmp2;
	HEAP32[4+tmp0>>2]=Larg0;
	HEAP32[8+tmp0>>2]=Larg1;
	HEAP8[12+tmp0>>0]=255;
	HEAP8[13+tmp0>>0]=255;
	HEAP8[14+tmp0>>0]=255;
	HEAP8[15+tmp0>>0]=255;
	HEAP32[20+tmp0>>2]=372645892;
	HEAP32[24+tmp0>>2]=2;
	tmp1={a0:null,a1:null};
	tmp1.a0=null;
	tmp1.a1=null;
	tmp3=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1078880>>0);
	tmp1.a0=document.createElement(tmp3);
	tmp1.a0.width=(+(Larg0|0));
	tmp1.a0.height=(+(Larg1|0));
	tmp3=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1078876>>0);
	tmp1.a1=tmp1.a0.getContext(tmp3);
	tmp1.a1.imageSmoothingEnabled=0;
	tmp2=HEAP32[tmp0>>2]|0;
	__ZN12cheerpCanvasL8g_texMapE[tmp2]=tmp1;
	return tmp0|0;
}
function __ZN12cheerpCanvas14destroyTextureEP11SDL_Texture(Larg0){
	var tmp0=0,tmp1=0,tmp2=null,tmp3=0;
	if((Larg0|0)!=(0|0)){
		tmp0=HEAP32[Larg0>>2]|0;
		tmp1=HEAP32[1107051]|0;
		if((tmp1|0)>0){
			tmp3=0;
			while(1){
				tmp2=(tmp3<<2)+4427180|0;
				if((HEAP32[tmp2>>2]|0)===(tmp0|0)){
					__ZN12cheerpCanvasL10g_tintDataE[tmp3]=null;
					HEAP32[tmp2>>2]=-1;
				}
				tmp3=tmp3+1|0;
				if((tmp3|0)!==(tmp1|0))continue;
				break;
			}
		}
		if(tmp0>>>0<8192)if(__ZN12cheerpCanvasL8g_texMapE[tmp0]!==null)__ZN12cheerpCanvasL8g_texMapE[tmp0]=null;
		_free(Larg0|0);
	}
}
function __ZN12cheerpCanvas8fillRectEffffhhhh(Larg0,Larg1,Larg2,Larg3,Larg4,Larg5,Larg6,Larg7){
	var tmp0=0,tmp1=null,tmp2=null,tmp3=null,tmp4=null;
	tmp0=__ZN12cheerpCanvasL8g_targetE|0;
	a:{
		if((tmp0|0)!=(0|0)){
			tmp0=HEAP32[tmp0>>2]|0;
			if(tmp0>>>0<=8191){
				tmp1=__ZN12cheerpCanvasL8g_texMapE[tmp0];
				if(tmp1!==null){
					tmp1=tmp1.a1;
					if(tmp1!==null)break a;
				}
			}
		}
		tmp1=__ZN12cheerpCanvasL5g_ctxE;
	}
	tmp2=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1074304>>0);
	tmp3=String(Larg4&255);
	tmp2=tmp2.concat(tmp3);
	tmp3=1074312|0;
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp3>>0);
	tmp2=tmp2.concat(tmp4);
	tmp4=String(Larg5&255);
	tmp2=tmp2.concat(tmp4);
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp3>>0);
	tmp2=tmp2.concat(tmp4);
	tmp4=String(Larg6&255);
	tmp2=tmp2.concat(tmp4);
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp3>>0);
	tmp2=tmp2.concat(tmp4);
	tmp4=String((+(Larg7&255))/255);
	tmp2=tmp2.concat(tmp4);
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1074316>>0);
	tmp2=tmp2.concat(tmp4);
	tmp1.fillStyle=tmp2;
	tmp1.fillRect(Larg0,Larg1,Larg2,Larg3);
}
function __ZN12cheerpCanvas8drawRectEffffhhhh(Larg0,Larg1,Larg2,Larg3,Larg4,Larg5,Larg6,Larg7){
	var tmp0=0,tmp1=null,tmp2=null,tmp3=null,tmp4=null;
	tmp0=__ZN12cheerpCanvasL8g_targetE|0;
	a:{
		if((tmp0|0)!=(0|0)){
			tmp0=HEAP32[tmp0>>2]|0;
			if(tmp0>>>0<=8191){
				tmp1=__ZN12cheerpCanvasL8g_texMapE[tmp0];
				if(tmp1!==null){
					tmp1=tmp1.a1;
					if(tmp1!==null)break a;
				}
			}
		}
		tmp1=__ZN12cheerpCanvasL5g_ctxE;
	}
	tmp2=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1074304>>0);
	tmp3=String(Larg4&255);
	tmp2=tmp2.concat(tmp3);
	tmp3=1074312|0;
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp3>>0);
	tmp2=tmp2.concat(tmp4);
	tmp4=String(Larg5&255);
	tmp2=tmp2.concat(tmp4);
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp3>>0);
	tmp2=tmp2.concat(tmp4);
	tmp4=String(Larg6&255);
	tmp2=tmp2.concat(tmp4);
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp3>>0);
	tmp2=tmp2.concat(tmp4);
	tmp4=String((+(Larg7&255))/255);
	tmp2=tmp2.concat(tmp4);
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1074316>>0);
	tmp2=tmp2.concat(tmp4);
	tmp1.strokeStyle=tmp2;
	tmp1.strokeRect(Larg0,Larg1,Larg2,Larg3);
}
function __ZN12cheerpCanvas8drawLineEffffhhhh(Larg0,Larg1,Larg2,Larg3,Larg4,Larg5,Larg6,Larg7){
	var tmp0=0,tmp1=null,tmp2=null,tmp3=null,tmp4=null;
	tmp0=__ZN12cheerpCanvasL8g_targetE|0;
	a:{
		if((tmp0|0)!=(0|0)){
			tmp0=HEAP32[tmp0>>2]|0;
			if(tmp0>>>0<=8191){
				tmp1=__ZN12cheerpCanvasL8g_texMapE[tmp0];
				if(tmp1!==null){
					tmp1=tmp1.a1;
					if(tmp1!==null)break a;
				}
			}
		}
		tmp1=__ZN12cheerpCanvasL5g_ctxE;
	}
	tmp2=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1074304>>0);
	tmp3=String(Larg4&255);
	tmp2=tmp2.concat(tmp3);
	tmp3=1074312|0;
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp3>>0);
	tmp2=tmp2.concat(tmp4);
	tmp4=String(Larg5&255);
	tmp2=tmp2.concat(tmp4);
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp3>>0);
	tmp2=tmp2.concat(tmp4);
	tmp4=String(Larg6&255);
	tmp2=tmp2.concat(tmp4);
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp3>>0);
	tmp2=tmp2.concat(tmp4);
	tmp4=String((+(Larg7&255))/255);
	tmp2=tmp2.concat(tmp4);
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1074316>>0);
	tmp2=tmp2.concat(tmp4);
	tmp1.strokeStyle=tmp2;
	tmp1.beginPath();
	tmp1.moveTo(Larg0,Larg1);
	tmp1.lineTo(Larg2,Larg3);
	tmp1.stroke();
}
function __ZN12cheerpCanvas11blitTextureEP11SDL_Textureffffffffdi(Larg0,Larg1,Larg2,Larg3,Larg4,Larg5,Larg6,Larg7,Larg8,Larg9){
	var tmp0=0,tmp1=null,tmp2=null,tmp3=0,tmp4=0,tmp5=null,tmp6=-0.;
	tmp0=HEAP32[Larg0>>2]|0;
	a:if(tmp0>>>0<=8191){
		tmp1=__ZN12cheerpCanvasL8g_texMapE[tmp0];
		if(tmp1!==null){
			tmp2=tmp1.a0;
			if(tmp2!==null){
				tmp4=__ZN12cheerpCanvasL8g_targetE|0;
				b:{
					if((tmp4|0)!=(0|0)){
						tmp4=HEAP32[tmp4>>2]|0;
						if(tmp4>>>0<=8191){
							tmp5=__ZN12cheerpCanvasL8g_texMapE[tmp4];
							if(tmp5!==null){
								tmp5=tmp5.a1;
								if(tmp5!==null)break b;
							}
						}
					}
					tmp5=__ZN12cheerpCanvasL5g_ctxE;
				}
				tmp4=HEAP8[12+Larg0>>0]|0;
				b:{
					if((tmp4&255)===255)if((HEAP8[13+Larg0>>0]&255)===255){
						tmp6=(+(HEAP8[15+Larg0>>0]&255))/255;
						if((HEAP8[14+Larg0>>0]&255)!==255)break b;
						__ZN12cheerpCanvasL12drawSrcToCtxEPN6client24CanvasRenderingContext2DEPNS0_17HTMLCanvasElementEffffffffdid(tmp5,tmp2,Larg1,Larg2,Larg3,Larg4,Larg5,Larg6,Larg7,Larg8,Larg9,tmp6);
						break a;
					}
					tmp3=HEAP8[15+Larg0>>0]|0;
					tmp6=(+(tmp3&255))/255;
				}
				__ZN12cheerpCanvasL12drawSrcToCtxEPN6client24CanvasRenderingContext2DEPNS0_17HTMLCanvasElementEffffffffdid(tmp5,__ZN12cheerpCanvasL9getTintedEP11TextureDataiiii(tmp1,tmp0,tmp4&255,HEAP8[13+Larg0>>0]&255,HEAP8[14+Larg0>>0]&255).a0,Larg1,Larg2,Larg3,Larg4,Larg5,Larg6,Larg7,Larg8,Larg9,tmp6);
			}
		}
	}
}
function __ZN12cheerpCanvasL9getTintedEP11TextureDataiiii(Larg0,Larg1,Larg2,Larg3,Larg4){
	var tmp0=null,tmp1=-0.,tmp2=0,tmp3=0,tmp4=null,tmp5=null,tmp6=null;
	tmp2=HEAP32[1107051]|0;
	if((tmp2|0)>0){
		tmp3=0;
		while(1){
			if((HEAP32[(tmp3<<2)+4427180>>2]|0)===(Larg1|0))if((HEAP32[(tmp3<<2)+4429252>>2]|0)===(Larg2|0))if((HEAP32[(tmp3<<2)+4426156>>2]|0)===(Larg3|0))if((HEAP32[(tmp3<<2)+4428228>>2]|0)===(Larg4|0))return __ZN12cheerpCanvasL10g_tintDataE[tmp3];
			tmp3=tmp3+1|0;
			if((tmp3|0)!==(tmp2|0))continue;
			break;
		}
	}
	tmp0={a0:null,a1:null};
	tmp0.a0=null;
	tmp0.a1=null;
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1078880>>0);
	tmp0.a0=document.createElement(tmp4);
	tmp4=tmp0.a0;
	tmp4.width=+Larg0.a0.width;
	tmp4=tmp0.a0;
	tmp4.height=+Larg0.a0.height;
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1078876>>0);
	tmp0.a1=tmp0.a0.getContext(tmp4);
	tmp0.a1.imageSmoothingEnabled=0;
	tmp4=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1078868>>0);
	tmp5=String(Larg2);
	tmp4=tmp4.concat(tmp5);
	tmp5=1074312|0;
	tmp6=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp5>>0);
	tmp4=tmp4.concat(tmp6);
	tmp6=String(Larg3);
	tmp4=tmp4.concat(tmp6);
	tmp6=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp5>>0);
	tmp4=tmp4.concat(tmp6);
	tmp6=String(Larg4);
	tmp4=tmp4.concat(tmp6);
	tmp6=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1074316>>0);
	tmp4=tmp4.concat(tmp6);
	tmp0.a1.fillStyle=tmp4;
	tmp4=tmp0.a1;
	tmp5=1078856|0;
	tmp6=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp5>>0);
	tmp4.globalCompositeOperation=tmp6;
	tmp4=tmp0.a1;
	tmp1=+tmp0.a0.width;
	tmp4.fillRect(0,0,tmp1,+tmp0.a0.height);
	tmp4=tmp0.a1;
	tmp6=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1078844>>0);
	tmp4.globalCompositeOperation=tmp6;
	tmp0.a1.drawImage(Larg0.a0,0,0);
	tmp4=tmp0.a1;
	tmp6=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1078828>>0);
	tmp4.globalCompositeOperation=tmp6;
	tmp0.a1.drawImage(Larg0.a0,0,0);
	tmp4=tmp0.a1;
	tmp5=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,tmp5>>0);
	tmp4.globalCompositeOperation=tmp5;
	tmp2=HEAP32[1107052]|0;
	HEAP32[(tmp2<<2)+4427180>>2]=Larg1;
	HEAP32[(tmp2<<2)+4429252>>2]=Larg2;
	HEAP32[(tmp2<<2)+4426156>>2]=Larg3;
	HEAP32[(tmp2<<2)+4428228>>2]=Larg4;
	__ZN12cheerpCanvasL10g_tintDataE[tmp2]=tmp0;
	HEAP32[1107052]=(tmp2+1|0)%256|0;
	tmp2=HEAP32[1107051]|0;
	if((tmp2|0)<256){
		HEAP32[1107051]=tmp2+1|0;
		return tmp0;
	}
	return tmp0;
}
function __ZN12cheerpCanvasL12drawSrcToCtxEPN6client24CanvasRenderingContext2DEPNS0_17HTMLCanvasElementEffffffffdid(Larg0,Larg1,Larg2,Larg3,Larg4,Larg5,Larg6,Larg7,Larg8,Larg9,Larg10,Larg11){
	var tmp0=-0.,tmp1=-0.;
	if((Larg10|0)!==0){
		Larg0.save();
		Larg0.globalAlpha=Larg11;
		tmp1=Larg9;
		tmp0=Larg8;
		Larg0.translate(tmp0*.5+Larg6,tmp1*.5+Larg7);
		Larg0.rotate(0);
		Larg0.scale((Larg10&1|0)!==0? -1:1,(Larg10&2|0)!==0? -1:1);
		Larg0.drawImage(Larg1,Larg2,Larg3,Larg4,Larg5,__fround(-Larg8)*.5,__fround(-Larg9)*.5,tmp0,tmp1);
		Larg0.restore();
	}else{
		tmp1=+Larg0.globalAlpha;
		Larg0.globalAlpha=Larg11;
		Larg0.drawImage(Larg1,Larg2,Larg3,Larg4,Larg5,Larg6,Larg7,Larg8,Larg9);
		Larg0.globalAlpha=tmp1;
	}
}
function __ZN12cheerpCanvas23updateTextureFromPixelsEP11SDL_TexturePKviii(Larg0,Larg1,Marg1,Larg2,Larg3,Larg4){
	var tmp0=null,tmp1=null,tmp2=0,tmp3=0,tmp4=0,tmp5=0,tmp6=0,tmp7=0,tmp8=0,tmp9=0,tmp10=null,tmp11=0;
	if((Larg0|0)!=(0|0)){
		tmp9=HEAP32[Larg0>>2]|0;
		if(tmp9>>>0<=8191){
			tmp0=__ZN12cheerpCanvasL8g_texMapE[tmp9];
			if(tmp0!==null){
				tmp10=tmp0.a1;
				if(Larg1!==nullArray||Marg1!==0)if(tmp10!==null){
					tmp10=tmp10.createImageData((+(Larg3|0)),(+(Larg4|0)));
					tmp1=tmp10.data;
					if((Larg3|0)>0)if((Larg4|0)>0){
						tmp9=0;
						while(1){
							tmp2=__imul(tmp9,Larg3)|0;
							tmp3=__imul(tmp9,Larg2)|0;
							tmp11=0;
							while(1){
								tmp4=(tmp11<<2)+tmp3|0;
								tmp5=tmp11+tmp2<<2;
								tmp6=Larg1[Marg1+(tmp4+1|0)|0]|0;
								tmp7=Larg1[Marg1+(tmp4+2|0)|0]|0;
								tmp8=Larg1[Marg1+(tmp4+3|0)|0]|0;
								tmp1[0+tmp5|0]=(+(Larg1[Marg1+tmp4|0]&255));
								tmp1[0+(tmp5+1|0)|0]=(+(tmp6&255));
								tmp1[0+(tmp5+2|0)|0]=(+(tmp7&255));
								tmp1[0+(tmp5+3|0)|0]=(+(tmp8&255));
								tmp11=tmp11+1|0;
								if((tmp11|0)!==(Larg3|0))continue;
								break;
							}
							tmp9=tmp9+1|0;
							if((tmp9|0)!==(Larg4|0))continue;
							break;
						}
					}
					tmp0.a1.putImageData(tmp10,0,0);
				}
			}
		}
	}
}
function __ZN12cheerpCanvas8setTitleEPKc(Larg0,Marg0){
	var tmp0=null;
	if(Larg0!==nullArray||Marg0!==0){
		tmp0=__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0);
		document.title=tmp0;
	}
}
function __ZN12cheerpCanvas7presentEv(){
	var tmp0=null;
	tmp0=__ZN12cheerpCanvasL12g_visibleCtxE;
	if(__ZN12cheerpCanvasL12g_backCanvasE!==null)if(tmp0!==null){
		tmp0.clearRect(0,0,640,480);
		__ZN12cheerpCanvasL12g_visibleCtxE.drawImage(__ZN12cheerpCanvasL12g_backCanvasE,0,0);
	}
}
function __ZN11cheerpAudio4initEv(){
	var tmp0=0,tmp1=null,tmp2=-0.;
	if(__ZN11cheerpAudioL5g_ctxE===null){
		tmp1=window.__vvvvvvAudioCtx||null;
		__ZN11cheerpAudioL5g_ctxE=tmp1;
		if(tmp1===null)__ZN11cheerpAudioL5g_ctxE=new AudioContext();
		if(__ZN11cheerpAudioL9g_buffersE===null)__ZN11cheerpAudioL9g_buffersE=new Map();
		if(__ZN11cheerpAudioL11g_musicGainE===null){
			tmp1=__ZN11cheerpAudioL5g_ctxE.createGain();
			__ZN11cheerpAudioL11g_musicGainE=tmp1;
			if(tmp1!==null){
				if((HEAP8[2346140]&255)!==0){
					tmp2=0;
				}else{
					tmp0=HEAP8[2346136]|0;
					tmp2=+HEAPF64[131580];
					tmp2=(tmp0&255)!==0?0:tmp2;
				}
				tmp1.gain.value=tmp2;
			}
			tmp1=__ZN11cheerpAudioL11g_musicGainE;
			tmp1.connect(__ZN11cheerpAudioL5g_ctxE.destination);
		}
	}
}
function __ZN11cheerpAudio7destroyEv(){
	__ZN11cheerpAudioL5g_ctxE=null;
	__ZN11cheerpAudioL9g_buffersE=null;
	__ZN11cheerpAudioL13g_musicSourceE=null;
	__ZN11cheerpAudioL11g_musicGainE=null;
}
function __ZN11cheerpAudio7loadWavEPKcPKhj(Larg0,Marg0,Larg1,Marg1,Larg2){
	var tmp0=null,tmp1=null;
	if(Larg0!==nullArray||Marg0!==0){
		if(__ZN11cheerpAudioL5g_ctxE===null)__ZN11cheerpAudio4initEv();
		if(__ZN11cheerpAudioL9g_buffersE===null)__ZN11cheerpAudioL9g_buffersE=new Map();
		tmp0=__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0);
		if(__ZN11cheerpAudioL9g_buffersE.has(tmp0))return 1|0;
		tmp1=__ZN11cheerpAudioL9decodeWavEPKhj(Larg1,Marg1,Larg2);
		if(tmp1!==null){
			__ZN11cheerpAudioL9g_buffersE.set(tmp0,tmp1);
			return 1|0;
		}
		return 0|0;
	}
	return 0|0;
}
function __ZN11cheerpAudioL9decodeWavEPKhj(Larg0,Marg0,Larg1){
	var tmp0=0,tmp1=null,tmp2=0,tmp3=0,tmp4=0,tmp5=0,tmp6=0,tmp7=0,tmp8=0,tmp9=null,tmp10=0,tmp11=0,tmp12=0,tmp13=0,tmp14=0,tmp15=0,tmp16=0,tmp17=0;
	if(__ZN11cheerpAudioL5g_ctxE===null)__ZN11cheerpAudio4initEv();
	tmp1=__ZN11cheerpAudioL5g_ctxE;
	if(Larg1>>>0<12)return null;
	if(tmp1===null)return null;
	if((Larg0[Marg0]&255)!==82)return null;
	if((Larg0[Marg0+1|0]|0)!==73)return null;
	if((Larg0[Marg0+2|0]|0)!==70)return null;
	if((Larg0[Marg0+3|0]|0)!==70)return null;
	if((Larg0[Marg0+8|0]|0)!==87)return null;
	if((Larg0[Marg0+9|0]|0)!==65)return null;
	if((Larg0[Marg0+10|0]|0)!==86)return null;
	if((Larg0[Marg0+11|0]|0)!==69)return null;
	if(Larg1>>>0<20){
		tmp7=0;
		tmp6=0;
		tmp5=0;
		tmp4=0;
		tmp3=-1;
		tmp2=0;
	}else{
		tmp2=0;
		tmp3=-1;
		tmp4=0;
		tmp5=0;
		tmp6=0;
		tmp7=0;
		tmp11=12;
		tmp12=20;
		while(1){
			tmp8=Larg0[Marg0+(tmp11+4|0)|0]&255;
			tmp10=(Larg0[Marg0+(tmp11+5|0)|0]&255)<<8|(Larg0[Marg0+(tmp11+6|0)|0]&255)<<16|(Larg0[Marg0+(tmp11+7|0)|0]&255)<<24|tmp8;
			if(tmp10+tmp12>>>0<=Larg1>>>0){
				tmp13=Larg0[Marg0+(tmp11+3|0)|0]|0;
				tmp14=Larg0[Marg0+(tmp11+2|0)|0]|0;
				tmp15=Larg0[Marg0+(tmp11+1|0)|0]|0;
				tmp16=Larg0[Marg0+tmp11|0]|0;
				if(((tmp16^102)&255|(tmp15^109)&255|(tmp14^116)&255|(tmp13^32)&255|0)!==0){
					tmp2=((tmp16^100)&255|(tmp15^97)&255|(tmp14^116)&255|(tmp13^97)&255|0)===0?tmp10|0:tmp2|0;
					tmp3=((tmp16^100)&255|(tmp15^97)&255|(tmp14^116)&255|(tmp13^97)&255|0)===0?tmp12|0:tmp3|0;
				}else if(tmp10>>>0>15){
					tmp12=Larg0[Marg0+tmp12|0]|0;
					tmp7=Larg0[Marg0+(tmp11+9|0)|0]|0;
					tmp6=Larg0[Marg0+(tmp11+10|0)|0]|0;
					tmp5=Larg0[Marg0+(tmp11+11|0)|0]|0;
					tmp4=Larg0[Marg0+(tmp11+12|0)|0]|0;
					tmp13=Larg0[Marg0+(tmp11+13|0)|0]|0;
					tmp14=Larg0[Marg0+(tmp11+14|0)|0]|0;
					tmp15=Larg0[Marg0+(tmp11+15|0)|0]|0;
					tmp16=Larg0[Marg0+(tmp11+22|0)|0]|0;
					tmp0=Larg0[Marg0+(tmp11+23|0)|0]|0;
					tmp17=tmp7;
					tmp7=(tmp5&255)<<8|tmp6&255;
					tmp6=(tmp13&255)<<8|tmp4&255|(tmp14&255)<<16|(tmp15&255)<<24;
					tmp4=(tmp17&255)<<8|tmp12&255;
					tmp5=(tmp0&255)<<8|tmp16&255;
				}
				tmp11=((tmp11+8|0)+(tmp8&1)|0)+tmp10|0;
				tmp12=tmp11+8|0;
				if(tmp12>>>0<=Larg1>>>0)continue;
			}
			break;
		}
	}
	if((tmp3|0)<0)return null;
	if((tmp2|0)===0)return null;
	if((tmp4|0)!==1)return null;
	if(tmp7-3>>>0<4294967294)return null;
	if((tmp5-8& -9|0)!==0)return null;
	tmp4=tmp5>>>3;
	tmp8=__imul(tmp7,tmp4)|0;
	tmp2=(tmp2|0)/(tmp8|0)|0;
	if((tmp2|0)<1)return null;
	tmp1=tmp1.createBuffer((+(tmp7|0)),(+(tmp2|0)),(+(tmp6|0)));
	if(tmp1===null)return null;
	if((tmp5|0)===16){
		tmp5=0;
		while(1){
			tmp9=tmp1.getChannelData((+(tmp5|0)));
			if(tmp9!==null){
				tmp6=__imul(tmp5,tmp4)|0;
				tmp10=0;
				while(1){
					tmp11=(__imul(tmp10,tmp8)|0)+tmp6|0;
					tmp12=Larg0[(Marg0+tmp3|0)+(tmp11+1|0)|0]|0;
					tmp11=(tmp12&255)<<8|Larg0[(Marg0+tmp3|0)+tmp11|0]&255;
					tmp9[0+tmp10|0]=__fround(__fround(((tmp12<<24<0?tmp11-65536|0:tmp11|0)|0))*__fround(3.05175781E-5));
					tmp10=tmp10+1|0;
					if((tmp10|0)!==(tmp2|0))continue;
					break;
				}
			}
			tmp5=tmp5+1|0;
			if((tmp5|0)!==(tmp7|0))continue;
			break;
		}
		return tmp1;
	}else{
		tmp5=0;
		while(1){
			tmp9=tmp1.getChannelData((+(tmp5|0)));
			if(tmp9!==null){
				tmp6=__imul(tmp5,tmp4)|0;
				tmp10=0;
				while(1){
					tmp9[0+tmp10|0]=__fround(__fround(__fround((Larg0[(Marg0+tmp3|0)+((__imul(tmp10,tmp8)|0)+tmp6|0)|0]&255))+__fround(-128))*__fround(.0078125));
					tmp10=tmp10+1|0;
					if((tmp10|0)!==(tmp2|0))continue;
					break;
				}
			}
			tmp5=tmp5+1|0;
			if((tmp5|0)!==(tmp7|0))continue;
			break;
		}
		return tmp1;
	}
}
function __ZN11cheerpAudio7loadOggEPKcPKhj(Larg0,Marg0,Larg1,Marg1,Larg2){
	var tmp0=null,tmp1=null,tmp2=0,tmp3=0,tmp4=0,tmp5=null;
	if(Larg0!==nullArray||Marg0!==0){
		if(__ZN11cheerpAudioL5g_ctxE===null)__ZN11cheerpAudio4initEv();
		if(__ZN11cheerpAudioL9g_buffersE===null)__ZN11cheerpAudioL9g_buffersE=new Map();
		tmp0=__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0);
		if(!(__ZN11cheerpAudioL9g_buffersE.has(tmp0))){
			tmp1=new Uint8Array((+(Larg2>>>0)));
			if(Larg2-1>>>0<3){
				tmp2=0;
			}else{
				tmp2=Larg2& -4;
				tmp3=0;
				while(1){
					tmp1[0+tmp3|0]=Larg1[Marg1+tmp3|0]|0;
					tmp4=tmp3+1|0;
					tmp1[0+tmp4|0]=Larg1[Marg1+tmp4|0]|0;
					tmp4=tmp3+2|0;
					tmp1[0+tmp4|0]=Larg1[Marg1+tmp4|0]|0;
					tmp4=tmp3+3|0;
					tmp1[0+tmp4|0]=Larg1[Marg1+tmp4|0]|0;
					tmp3=tmp3+4|0;
					if((tmp3|0)!==(tmp2|0))continue;
					break;
				}
			}
			tmp3=Larg2&3;
			if((tmp3|0)!==0){
				tmp4=0;
				while(1){
					tmp1[0+tmp2|0]=Larg1[Marg1+tmp2|0]|0;
					tmp4=tmp4+1|0;
					if((tmp4|0)!==(tmp3|0)){
						tmp2=tmp2+1|0;
						continue;
					}
					break;
				}
			}
			tmp1=tmp1.buffer;
			tmp1=__ZN11cheerpAudioL5g_ctxE.decodeAudioData(tmp1);
			tmp5=[{a0:nullArray,a0o:0,a1:null}];
			tmp5[0].a0=Larg0;
			tmp5[0].a0o=Marg0;
			tmp5[0].a1=tmp0;
			tmp5=cheerpCreateClosure(__ZN6cheerp12InvokeHelperIvE6invokeIZN11cheerpAudio7loadOggEPKcPKhjE3$_0JPN6client11AudioBufferEEEEvPT_DpT0_,tmp5[0]);
			tmp1.then(tmp5);
		}
	}
}
function __ZN6cheerp12InvokeHelperIvE6invokeIZN11cheerpAudio7loadOggEPKcPKhjE3$_0JPN6client11AudioBufferEEEEvPT_DpT0_(Larg0,Larg1){
	var tmp0=0,tmp1=0,tmp2=null,tmp2o=0,tmp3=0,tmp4=0;
	tmp2=__ZN11cheerpAudioL9g_buffersE;
	a:{
		if(Larg1!==null)if(tmp2!==null){
			tmp2.set(Larg0.a1,Larg1);
			if((HEAP8[2346144>>0]|0)===0)break a;
			tmp2o=Larg0.a0o;
			tmp2=Larg0.a0;
			if(tmp2===nullArray&&tmp2o===0)break a;
			tmp3=tmp2[tmp2o]|0;
			if((tmp3&255)!==0){
				tmp4=0;
				while(1){
					tmp0=HEAP8[tmp4+2346144>>0]|0;
					tmp1=(tmp3&255)===tmp0?1:0;
					if(tmp0!==0)if(tmp1){
						tmp4=tmp4+1|0;
						tmp3=tmp2[tmp2o+tmp4|0]|0;
						if((tmp3&255)!==0)continue;
						tmp3=0;
					}
					break;
				}
			}else{
				tmp3=0;
				tmp4=0;
			}
			if((tmp3&255)!==(HEAP8[tmp4+2346144>>0]|0))break a;
			tmp3=HEAP32[288944]|0;
			HEAP8[2346144>>0]=0;
			HEAP32[288944]=-1;
			__ZN11cheerpAudio4playEPKci(tmp2,tmp2o,tmp3);
			break a;
		}
		HEAP8[2346144>>0]=0;
		HEAP32[288944]=-1;
	}
}
function __ZN11cheerpAudio4playEPKci(Larg0,Marg0,Larg1){
	var tmp0=0,tmp1=null,tmp2=null,tmp3=0,tmp4=0;
	tmp1=__ZN11cheerpAudioL5g_ctxE;
	tmp2=__ZN11cheerpAudioL9g_buffersE;
	if(Larg0!==nullArray||Marg0!==0)if(tmp1!==null)if(tmp2!==null){
		tmp1=__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0);
		if(__ZN11cheerpAudioL9g_buffersE.has(tmp1)){
			tmp2=__ZN11cheerpAudioL9g_buffersE.get(tmp1);
			if(tmp2!==null){
				HEAP8[2346144>>0]=0;
				HEAP32[288944]=-1;
				__ZN11cheerpAudioL5g_ctxE.resume();
				tmp1=__ZN11cheerpAudioL13g_musicSourceE;
				if(tmp1!==null){
					tmp1.stop(0);
					__ZN11cheerpAudioL13g_musicSourceE=null;
				}
				tmp1=__ZN11cheerpAudioL5g_ctxE.createBufferSource();
				tmp1.buffer=tmp2;
				tmp1.loop=(Larg1|0)!==0?1:0;
				tmp2=__ZN11cheerpAudioL11g_musicGainE;
				if(tmp2!==null){
					tmp2=tmp2;
				}else{
					tmp2=__ZN11cheerpAudioL5g_ctxE.destination;
					tmp2=tmp2;
				}
				tmp1.connect(tmp2);
				tmp1.start(0);
				__ZN11cheerpAudioL13g_musicSourceE=tmp1;
			}
		}else{
			tmp3=Larg0[Marg0]|0;
			if((tmp3&255)!==0){
				tmp0=0;
				while(1){
					HEAP8[tmp0+2346144>>0]=tmp3;
					tmp4=tmp0+1|0;
					tmp3=Larg0[Marg0+tmp4|0]|0;
					if((tmp3&255)!==0)if(tmp0>>>0<62){
						tmp0=tmp4;
						continue;
					}
					break;
				}
			}else{
				tmp4=0;
			}
			HEAP8[tmp4+2346144>>0]=0;
			HEAP32[288944]=Larg1;
		}
	}
}
function __ZN11cheerpAudio11playOneShotEPKc(Larg0,Marg0){
	var tmp0=null,tmp1=null,tmp2=null;
	if((HEAP8[2346140]&255)===0){
		tmp1=__ZN11cheerpAudioL5g_ctxE;
		tmp2=__ZN11cheerpAudioL9g_buffersE;
		if(Larg0!==nullArray||Marg0!==0)if(tmp1!==null)if(tmp2!==null){
			tmp1=__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0);
			if(__ZN11cheerpAudioL9g_buffersE.has(tmp1)){
				tmp1=__ZN11cheerpAudioL9g_buffersE.get(tmp1);
				if(tmp1!==null){
					__ZN11cheerpAudioL5g_ctxE.resume();
					tmp0=__ZN11cheerpAudioL5g_ctxE.createBufferSource();
					tmp0.buffer=tmp1;
					tmp0.loop=0;
					tmp1=__ZN11cheerpAudioL5g_ctxE.createGain();
					tmp2=tmp1.gain;
					tmp2.value= +HEAPF64[131543]*(+(((HEAP8[2346140]|0)^1)&255));
					tmp0.connect(tmp1);
					tmp1.connect(__ZN11cheerpAudioL5g_ctxE.destination);
					tmp0.start(0);
				}
			}
		}
	}
}
function __ZN11cheerpAudio4stopEPKc(){
	var tmp0=null;
	HEAP8[2346144>>0]=0;
	tmp0=__ZN11cheerpAudioL13g_musicSourceE;
	if(tmp0!==null){
		tmp0.stop(0);
		__ZN11cheerpAudioL13g_musicSourceE=null;
	}
}
function __ZN11cheerpAudio14setMusicVolumeEi(Larg0){
	var tmp0=null,tmp1=0,tmp2=-0.;
	tmp2=(+(Larg0|0))*.0078125;
	HEAPF64[131580]=tmp2;
	tmp0=__ZN11cheerpAudioL11g_musicGainE;
	if(tmp0!==null){
		if((HEAP8[2346140]&255)!==0){
			tmp2=0;
		}else{
			tmp1=HEAP8[2346136]|0;
			tmp2=(tmp1&255)!==0?0:tmp2;
		}
		tmp0.gain.value=tmp2;
	}
}
function __ZN11cheerpAudio14setSoundVolumeEi(Larg0){
	HEAPF64[131543]=(+(Larg0|0))*.0078125;
}
function __ZN11cheerpAudio8pauseAllEv(){
	var tmp0=null;
	tmp0=__ZN11cheerpAudioL5g_ctxE;
	if(tmp0!==null)tmp0.suspend();
}
function __ZN11cheerpAudio9resumeAllEv(){
	var tmp0=null;
	tmp0=__ZN11cheerpAudioL5g_ctxE;
	if(tmp0!==null)tmp0.resume();
}
function __ZN11cheerpAudio8setMutedEb(Larg0){
	var tmp0=null,tmp1=0,tmp2=-0.;
	HEAP8[2346140]=Larg0?1:0;
	tmp0=__ZN11cheerpAudioL11g_musicGainE;
	if(tmp0!==null){
		if(Larg0){
			tmp2=0;
		}else{
			tmp1=HEAP8[2346136]|0;
			tmp2=+HEAPF64[131580];
			tmp2=(tmp1&255)!==0?0:tmp2;
		}
		tmp0.gain.value=tmp2;
	}
}
function __ZN11cheerpAudio13setMusicMutedEb(Larg0){
	var tmp0=null,tmp1=-0.;
	HEAP8[2346136]=Larg0?1:0;
	tmp0=__ZN11cheerpAudioL11g_musicGainE;
	if(tmp0!==null){
		if((HEAP8[2346140]&255)!==0){
			tmp1=0;
		}else{
			tmp1=+HEAPF64[131580];
			tmp1=Larg0?0:tmp1;
		}
		tmp0.gain.value=tmp1;
	}
}
function _SDL_GetTicks(){
	var tmp0=-0.,tmp1=-0.,Lconv7=0,Lconv=0;
	tmp0=+Date.now();
	if((HEAP32[584074]|HEAP32[584072]|0)===0){
		tmp1=tmp0<0?-tmp0:tmp0;
		Lconv7=~~(tmp1%4294967296);
		Lconv=~~(tmp1*2.3283064365386963E-10);
		HEAP32[584072]=tmp0<0?-Lconv7|0:Lconv7|0;
		HEAP32[584074]=tmp0<0?((Lconv7|0)!==0?Lconv^ -1|0:-Lconv|0)|0:Lconv|0;
	}
	tmp0-=((+(HEAP32[584074]>>>0))*4294967296+(+(HEAP32[584072]>>>0)));
	tmp1=tmp0<0?-tmp0:tmp0;
	Lconv7=~~(tmp1%4294967296);
	Lconv=~~(tmp1*2.3283064365386963E-10);
	HEAP32[1107053]=tmp0<0?((Lconv7|0)!==0?Lconv^ -1|0:-Lconv|0)|0:Lconv|0;
	return (tmp0<0?-Lconv7|0:Lconv7|0)|0;
}
function _SDL_TextInputActive(){
	return HEAP8[2358752]|0;
}
function _SDL_StartTextInput(){
	HEAP8[2358752]=1;
}
function _SDL_StopTextInput(){
	HEAP8[2358752]=0;
}
function _SDL_Init(){
	__ZN12cheerpCanvas4initEii();
	__ZN11cheerpAudio4initEv();
	if(!(__ZZL15ensureListenersvE4done|0)){
		__ZL28cheerp_install_dom_listenersv();
		__ZZL15ensureListenersvE4done=1;
	}
}
function __ZL28cheerp_install_dom_listenersv(){
	var tmp0=null,tmp1=null,tmp2=null;
	tmp0=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1112044>>0);
	tmp1=__ZZL28cheerp_install_dom_listenersvEN3$_08__invokeEPN6client13KeyboardEventE;
	document.addEventListener(tmp0,tmp1);
	tmp0=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1112052>>0);
	tmp1=__ZZL28cheerp_install_dom_listenersvEN3$_18__invokeEPN6client13KeyboardEventE;
	document.addEventListener(tmp0,tmp1);
	tmp0=__ZN12cheerpCanvasL8g_canvasE;
	if(tmp0!==null){
		tmp1=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1112060>>0);
		tmp2=__ZZL28cheerp_install_dom_listenersvEN3$_28__invokeEPN6client10MouseEventE;
		tmp0.addEventListener(tmp1,tmp2);
		tmp1=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1112072>>0);
		tmp2=__ZZL28cheerp_install_dom_listenersvEN3$_38__invokeEPN6client10MouseEventE;
		tmp0.addEventListener(tmp1,tmp2);
		tmp1=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1112084>>0);
		tmp2=__ZZL28cheerp_install_dom_listenersvEN3$_48__invokeEPN6client10MouseEventE;
		tmp0.addEventListener(tmp1,tmp2);
	}
	tmp0=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1111960>>0);
	tmp1=__ZZL28cheerp_install_dom_listenersvEN3$_58__invokeEPN6client5EventE;
	window.addEventListener(tmp0,tmp1);
	tmp0=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1112096>>0);
	tmp1=__ZZL28cheerp_install_dom_listenersvEN3$_68__invokeEPN6client5EventE;
	window.addEventListener(tmp0,tmp1);
}
function __ZZL28cheerp_install_dom_listenersvEN3$_08__invokeEPN6client13KeyboardEventE(Larg0){
	__ZZL28cheerp_install_dom_listenersvENK3$_0clEPN6client13KeyboardEventE(Larg0);
}
function __ZZL28cheerp_install_dom_listenersvEN3$_18__invokeEPN6client13KeyboardEventE(Larg0){
	var LsavedStack=null,tmp1=null,tmp2=0;
	LsavedStack=___getStackPtr();
	tmp1=-136+LsavedStack|0;
	___setStackPtr(tmp1);
	tmp2=tmp1|0;
	HEAP32[tmp2>>2]=769;
	HEAP32[32+tmp2>>2]=__ZL14cheerp_map_keyi(~~ +Larg0.keyCode)|0;
	__ZL17g_eventQueue_pushRK9SDL_Event(tmp2);
	___setStackPtr(LsavedStack);
}
function __ZZL28cheerp_install_dom_listenersvEN3$_28__invokeEPN6client10MouseEventE(Larg0){
	__ZZL28cheerp_install_dom_listenersvENK3$_2clEPN6client10MouseEventE(Larg0);
}
function __ZZL28cheerp_install_dom_listenersvEN3$_38__invokeEPN6client10MouseEventE(Larg0){
	__ZZL28cheerp_install_dom_listenersvENK3$_3clEPN6client10MouseEventE(Larg0);
}
function __ZZL28cheerp_install_dom_listenersvEN3$_48__invokeEPN6client10MouseEventE(Larg0){
	__ZZL28cheerp_install_dom_listenersvENK3$_4clEPN6client10MouseEventE(Larg0);
}
function __ZZL28cheerp_install_dom_listenersvEN3$_58__invokeEPN6client5EventE(Larg0){
	var LsavedStack=null,tmp1=null,tmp2=0;
	LsavedStack=___getStackPtr();
	tmp1=-136+LsavedStack|0;
	___setStackPtr(tmp1);
	tmp2=tmp1|0;
	HEAP32[tmp2>>2]=279;
	__ZL17g_eventQueue_pushRK9SDL_Event(tmp2);
	___setStackPtr(LsavedStack);
}
function __ZZL28cheerp_install_dom_listenersvEN3$_68__invokeEPN6client5EventE(Larg0){
	var LsavedStack=null,tmp1=null,tmp2=0;
	LsavedStack=___getStackPtr();
	tmp1=-136+LsavedStack|0;
	___setStackPtr(tmp1);
	tmp2=tmp1|0;
	HEAP32[tmp2>>2]=280;
	__ZL17g_eventQueue_pushRK9SDL_Event(tmp2);
	___setStackPtr(LsavedStack);
}
function __ZZL28cheerp_install_dom_listenersvENK3$_4clEPN6client10MouseEventE(Larg0){
	var LsavedStack=null,tmp1=0,tmp2=0,tmp3=null,tmp4=-0.,tmp5=-0.,tmp6=-0.;
	LsavedStack=___getStackPtr();
	tmp3=-136+LsavedStack|0;
	___setStackPtr(tmp3);
	tmp1=tmp3|0;
	HEAP32[tmp1>>2]=1026;
	if( +Larg0.button===0){
		tmp2=1;
	}else{
		tmp4=+Larg0.button;
		tmp2=tmp4===2?3|0:2|0;
	}
	HEAP8[32+tmp1>>0]=tmp2;
	tmp3=__ZN12cheerpCanvasL8g_canvasE.getBoundingClientRect();
	if( +tmp3.width>1)tmp4=+tmp3.width;
	else{
		tmp4=1;
	}
	if( +tmp3.height>1)tmp5=+tmp3.height;
	else{
		tmp5=1;
	}
	tmp6=+Larg0.clientX;
	HEAP32[36+tmp1>>2]=~~(640/tmp4*(tmp6- +tmp3.left));
	tmp6=+Larg0.clientY;
	HEAP32[40+tmp1>>2]=~~(480/tmp5*(tmp6- +tmp3.top));
	__ZL17g_eventQueue_pushRK9SDL_Event(tmp1);
	___setStackPtr(LsavedStack);
}
function __ZZL28cheerp_install_dom_listenersvENK3$_3clEPN6client10MouseEventE(Larg0){
	var LsavedStack=null,tmp1=0,tmp2=0,tmp3=null,tmp4=-0.,tmp5=-0.,tmp6=-0.;
	LsavedStack=___getStackPtr();
	tmp3=-136+LsavedStack|0;
	___setStackPtr(tmp3);
	tmp1=tmp3|0;
	HEAP32[tmp1>>2]=1025;
	if( +Larg0.button===0){
		tmp2=1;
	}else{
		tmp4=+Larg0.button;
		tmp2=tmp4===2?3|0:2|0;
	}
	HEAP8[32+tmp1>>0]=tmp2;
	tmp3=__ZN12cheerpCanvasL8g_canvasE.getBoundingClientRect();
	if( +tmp3.width>1)tmp4=+tmp3.width;
	else{
		tmp4=1;
	}
	if( +tmp3.height>1)tmp5=+tmp3.height;
	else{
		tmp5=1;
	}
	tmp6=+Larg0.clientX;
	HEAP32[36+tmp1>>2]=~~(640/tmp4*(tmp6- +tmp3.left));
	tmp6=+Larg0.clientY;
	HEAP32[40+tmp1>>2]=~~(480/tmp5*(tmp6- +tmp3.top));
	__ZL17g_eventQueue_pushRK9SDL_Event(tmp1);
	___setStackPtr(LsavedStack);
}
function __ZZL28cheerp_install_dom_listenersvENK3$_2clEPN6client10MouseEventE(Larg0){
	var LsavedStack=null,tmp1=0,tmp2=null,tmp3=-0.,tmp4=-0.,tmp5=-0.;
	LsavedStack=___getStackPtr();
	tmp2=-136+LsavedStack|0;
	___setStackPtr(tmp2);
	tmp1=tmp2|0;
	HEAP32[tmp1>>2]=1024;
	tmp2=__ZN12cheerpCanvasL8g_canvasE.getBoundingClientRect();
	if( +tmp2.width>1)tmp3=+tmp2.width;
	else{
		tmp3=1;
	}
	if( +tmp2.height>1)tmp4=+tmp2.height;
	else{
		tmp4=1;
	}
	tmp5=+Larg0.clientX;
	HEAP32[32+tmp1>>2]=~~(640/tmp3*(tmp5- +tmp2.left));
	tmp5=+Larg0.clientY;
	HEAP32[36+tmp1>>2]=~~(480/tmp4*(tmp5- +tmp2.top));
	__ZL17g_eventQueue_pushRK9SDL_Event(tmp1);
	___setStackPtr(LsavedStack);
}
function __ZL14cheerp_map_keyi(Larg0){
	if(Larg0-48>>>0<10)return Larg0|0;
	if(Larg0-65>>>0<26)return Larg0+32|0;
	if(Larg0-112>>>0<12)return Larg0+1073741770|0;
	switch(Larg0|0){
		case 37:
		return 1073741904|0;
		case 38:
		return 1073741906|0;
		case 39:
		return 1073741903|0;
		case 40:
		return 1073741905|0;
		case 13:
		return Larg0|0;
		case 27:
		return Larg0|0;
		case 8:
		return Larg0|0;
		case 9:
		return Larg0|0;
		case 32:
		return Larg0|0;
		case 16:
		return 1073742049|0;
		case 17:
		return 1073742048|0;
		case 18:
		return 1073742050|0;
		case 186:
		return 59|0;
		case 187:
		return 61|0;
		case 188:
		return 44|0;
		case 189:
		return 45|0;
		case 190:
		return 46|0;
		case 191:
		return 47|0;
		case 192:
		return 96|0;
		case 219:
		return 91|0;
		case 220:
		return 92|0;
		case 221:
		return 93|0;
		case 222:
		return 39|0;
		default:
		return Larg0|0;
	}
}
function __ZZL28cheerp_install_dom_listenersvENK3$_0clEPN6client13KeyboardEventE(Larg0){
	var LsavedStack=null,tmp1=null,tmp2=0,tmp3=null,tmp4=0,tmp5=0;
	LsavedStack=___getStackPtr();
	tmp1=-272+LsavedStack|0;
	___setStackPtr(tmp1);
	tmp5=__ZL14cheerp_map_keyi(~~ +Larg0.keyCode)|0;
	tmp2=136+tmp1|0;
	HEAP32[tmp2>>2]=768;
	HEAP32[32+tmp2>>2]=tmp5;
	HEAP8[29+tmp2>>0]=Larg0.repeat?1:0;
	__ZL17g_eventQueue_pushRK9SDL_Event(tmp2);
	a:{
		if(8!==(((tmp5-24|0)^8)+8|8|0))if(tmp5-1073741903>>>0>=4)break a;
		Larg0.preventDefault();
	}
	if(HEAP8[2358752]|0){
		tmp3=Larg0.key;
		if(tmp3!==null)if(((tmp3.length)|0)===1){
			tmp5=tmp3.charCodeAt(0);
			if((tmp5|0)>31)if((tmp5|0)!==127){
				tmp4=tmp1|0;
				HEAP32[tmp4>>2]=771;
				HEAP8[28+tmp4>>0]=tmp5;
				HEAP8[29+tmp4>>0]=0;
				__ZL17g_eventQueue_pushRK9SDL_Event(tmp4);
			}
		}
	}
	___setStackPtr(LsavedStack);
}
function _SDL_CreateWindow(){
	var tmp0=null,tmp1=0;
	if(!(__ZZL15ensureListenersvE4done|0)){
		__ZL28cheerp_install_dom_listenersv();
		__ZZL15ensureListenersvE4done=1;
	}
	tmp0=__ZN6client6String8fromUtf8EPKcj(HEAP8,1112036>>0);
	document.title=tmp0;
	tmp1=1058328;
	HEAP32[tmp1>>2]=640;
	HEAP32[4+tmp1>>2]=480;
}
function _SDL_SetWindowTitle(Larg0,Marg0){
	__ZN12cheerpCanvas8setTitleEPKc(Larg0,Marg0);
}
function _SDL_GetCurrentRenderOutputSize(Larg0,Marg0,Larg1,Marg1){
	if(Larg0!==nullArray||Marg0!==0)Larg0[Marg0]=640;
	if(Larg1!==nullArray||Marg1!==0)Larg1[Marg1]=480;
}
function _SDL_GetWindowSizeInPixels(Larg0,Marg0,Larg1,Marg1){
	if(Larg0!==nullArray||Marg0!==0)Larg0[Marg0]=640;
	if(Larg1!==nullArray||Marg1!==0)Larg1[Marg1]=480;
}
function _SDL_GetWindowSize(Larg0,Marg0,Larg1,Marg1){
	if(Larg0!==nullArray||Marg0!==0)Larg0[Marg0]=640;
	if(Larg1!==nullArray||Marg1!==0)Larg1[Marg1]=480;
}
function _SDL_RenderPresent(){
	__ZN12cheerpCanvas7presentEv();
}
function _SDL_ShowWindow(){
	var tmp0=null,tmp1=null,tmp2=null;
	tmp2=__ZN12cheerpCanvasL8g_canvasE;
	if(tmp2!==null){
		tmp2=tmp2.style;
		tmp0=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1104868>>0);
		tmp1=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1104876>>0);
		tmp2.setProperty(tmp0,tmp1);
	}
}
function _SDL_ShowSimpleMessageBox(Larg0,Marg0){
	window.alert(_cheerpCreate_ZN6client6StringC2EPKc(Larg0,Marg0));
}
function _SDL_GetClipboardText(){
	var tmp0=null,tmp0o=0;
	tmp0=HEAP8;
	tmp0o=_strdup(2345804|0)|0;
	oSlot=tmp0o;
	return tmp0;
}
function _SDL_OpenGamepad(){
	var tmp0=0;
	if(((__ZZ15SDL_OpenGamepadE1g|0)|0)==(0|0)){
		tmp0=_malloc(4)|0;
		__ZZ15SDL_OpenGamepadE1g=tmp0;
		HEAP32[tmp0>>2]=1;
	}
	return (__ZZ15SDL_OpenGamepadE1g|0)|0;
}
function _SDL_ShowCursor(){
	var tmp0=null,tmp1=null,tmp2=null;
	tmp2=__ZN12cheerpCanvasL8g_canvasE;
	if(tmp2!==null){
		tmp2=tmp2.style;
		tmp0=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1107248>>0);
		tmp1=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1107264>>0);
		tmp2.setProperty(tmp0,tmp1);
	}
}
function _SDL_HideCursor(){
	var tmp0=null,tmp1=null,tmp2=null;
	tmp2=__ZN12cheerpCanvasL8g_canvasE;
	if(tmp2!==null){
		tmp2=tmp2.style;
		tmp0=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1107248>>0);
		tmp1=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1107256>>0);
		tmp2.setProperty(tmp0,tmp1);
	}
}
function _SDL_SetRenderTarget(Larg0){
	__ZN12cheerpCanvasL8g_targetE=(Larg0|0);
}
function _SDL_GetRenderTarget(){
	return (__ZN12cheerpCanvasL8g_targetE|0)|0;
}
function _SDL_RenderClear(){
	__ZN12cheerpCanvas9clearMainEhhhh();
}
function _SDL_SetRenderDrawColor(Larg0,Larg1,Larg2,Larg3){
	HEAP8[4433116]=Larg0;
	HEAP8[4433112]=Larg1;
	HEAP8[4440320]=Larg2;
	HEAP8[1074300]=Larg3;
}
function _SDL_RenderFillRect(Larg0){
	if((Larg0|0)!=(0|0))__ZN12cheerpCanvas8fillRectEffffhhhh(+HEAPF32[Larg0>>2],+HEAPF32[4+Larg0>>2],+HEAPF32[8+Larg0>>2],+HEAPF32[12+Larg0>>2],HEAP8[4433116]|0,HEAP8[4433112]|0,HEAP8[4440320]|0,HEAP8[1074300]|0);
	else __ZN12cheerpCanvas8fillRectEffffhhhh(__fround(0),__fround(0),__fround(320),__fround(240),HEAP8[4433116]|0,HEAP8[4433112]|0,HEAP8[4440320]|0,HEAP8[1074300]|0);
}
function _SDL_RenderRect(Larg0){
	var tmp0=0;
	tmp0=(Larg0|0)==(0|0)?1:0;
	if(!(tmp0))__ZN12cheerpCanvas8drawRectEffffhhhh(+HEAPF32[Larg0>>2],+HEAPF32[4+Larg0>>2],+HEAPF32[8+Larg0>>2],+HEAPF32[12+Larg0>>2],HEAP8[4433116]|0,HEAP8[4433112]|0,HEAP8[4440320]|0,HEAP8[1074300]|0);
	return (tmp0^1?1:0)|0;
}
function _SDL_RenderLine(Larg0,Larg1,Larg2,Larg3){
	__ZN12cheerpCanvas8drawLineEffffhhhh(Larg0,Larg1,Larg2,Larg3,HEAP8[4433116]|0,HEAP8[4433112]|0,HEAP8[4440320]|0,HEAP8[1074300]|0);
}
function _SDL_RenderPoints(Larg0,Larg1){
	var L$poptgep=0,tmp1=0;
	if((Larg1|0)>0){
		tmp1=0;
		while(1){
			L$poptgep=(tmp1<<3)+Larg0|0;
			__ZN12cheerpCanvas8fillRectEffffhhhh(+HEAPF32[L$poptgep>>2],+HEAPF32[4+L$poptgep>>2],__fround(1),__fround(1),HEAP8[4433116]|0,HEAP8[4433112]|0,HEAP8[4440320]|0,HEAP8[1074300]|0);
			tmp1=tmp1+1|0;
			if((tmp1|0)!==(Larg1|0))continue;
			break;
		}
	}
}
function _SDL_RenderTexture(Larg0,Larg1,Larg2){
	var tmp0=0,tmp1=-0.,tmp2=-0.,tmp3=-0.,tmp4=-0.,tmp5=-0.,tmp6=-0.,tmp7=-0.,tmp8=-0.,tmp9=0,tmp10=0;
	tmp0=(Larg0|0)==(0|0)?1:0;
	if(!(tmp0)){
		if((Larg1|0)!=(0|0)){
			tmp1=+HEAPF32[8+Larg1>>2];
			tmp2=+HEAPF32[Larg1>>2];
			tmp3=+HEAPF32[4+Larg1>>2];
			tmp4=+HEAPF32[12+Larg1>>2];
		}else{
			tmp9=HEAP32[4+Larg0>>2]|0;
			tmp10=HEAP32[8+Larg0>>2]|0;
			tmp1=__fround((tmp9|0));
			tmp4=__fround((tmp10|0));
			tmp3=__fround(0);
			tmp2=__fround(0);
		}
		if((Larg2|0)!=(0|0)){
			tmp5=+HEAPF32[8+Larg2>>2];
			tmp6=+HEAPF32[Larg2>>2];
			tmp7=+HEAPF32[4+Larg2>>2];
			tmp8=+HEAPF32[12+Larg2>>2];
		}else{
			tmp5=tmp1;
			tmp8=tmp4;
			tmp7=__fround(0);
			tmp6=__fround(0);
		}
		__ZN12cheerpCanvas11blitTextureEP11SDL_Textureffffffffdi(Larg0|0,tmp2,tmp3,tmp1,tmp4,tmp6,tmp7,tmp5,tmp8,0);
	}
	return (tmp0^1?1:0)|0;
}
function _SDL_RenderTextureRotated(Larg0,Larg1,Larg2,Larg3){
	var tmp0=0,tmp1=-0.,tmp2=-0.,tmp3=-0.,tmp4=-0.,tmp5=-0.,tmp6=-0.,tmp7=-0.,tmp8=-0.,tmp9=0,tmp10=0;
	tmp0=(Larg0|0)==(0|0)?1:0;
	if(!(tmp0)){
		if((Larg1|0)!=(0|0)){
			tmp1=+HEAPF32[8+Larg1>>2];
			tmp2=+HEAPF32[Larg1>>2];
			tmp3=+HEAPF32[4+Larg1>>2];
			tmp4=+HEAPF32[12+Larg1>>2];
		}else{
			tmp9=HEAP32[4+Larg0>>2]|0;
			tmp10=HEAP32[8+Larg0>>2]|0;
			tmp1=__fround((tmp9|0));
			tmp4=__fround((tmp10|0));
			tmp3=__fround(0);
			tmp2=__fround(0);
		}
		if((Larg2|0)!=(0|0)){
			tmp5=+HEAPF32[8+Larg2>>2];
			tmp6=+HEAPF32[Larg2>>2];
			tmp7=+HEAPF32[4+Larg2>>2];
			tmp8=+HEAPF32[12+Larg2>>2];
		}else{
			tmp5=tmp1;
			tmp8=tmp4;
			tmp7=__fround(0);
			tmp6=__fround(0);
		}
		__ZN12cheerpCanvas11blitTextureEP11SDL_Textureffffffffdi(Larg0|0,tmp2,tmp3,tmp1,tmp4,tmp6,tmp7,tmp5,tmp8,Larg3);
	}
	return (tmp0^1?1:0)|0;
}
function _SDL_CreateTexture(Larg0,Larg1){
	return (__ZN12cheerpCanvas13createTextureEii(Larg0,Larg1)|0)|0;
}
function _SDL_DestroyTexture(Larg0){
	__ZN12cheerpCanvas14destroyTextureEP11SDL_Texture(Larg0|0);
}
function _SDL_SetTextureColorMod(Larg0,Larg1,Larg2,Larg3){
	if((Larg0|0)!=(0|0)){
		HEAP8[12+Larg0>>0]=Larg1;
		HEAP8[13+Larg0>>0]=Larg2;
		HEAP8[14+Larg0>>0]=Larg3;
	}
}
function _SDL_SetTextureAlphaMod(Larg0,Larg1){
	if((Larg0|0)!=(0|0))HEAP8[15+Larg0>>0]=Larg1;
}
function _SDL_GetTextureColorMod(Larg0,Larg1,Marg1,Larg2,Marg2,Larg3,Marg3){
	if((Larg0|0)!=(0|0)){
		if(Larg1!==nullArray||Marg1!==0)Larg1[Marg1]=HEAP8[12+Larg0>>0]|0;
		if(Larg2!==nullArray||Marg2!==0)Larg2[Marg2]=HEAP8[13+Larg0>>0]|0;
		if(Larg3!==nullArray||Marg3!==0)Larg3[Marg3]=HEAP8[14+Larg0>>0]|0;
	}
}
function _SDL_GetTextureAlphaMod(Larg0,Larg1,Marg1){
	if((Larg0|0)!=(0|0))if(Larg1!==nullArray||Marg1!==0)Larg1[Marg1]=HEAP8[15+Larg0>>0]|0;
}
function _SDL_CreateTextureFromSurface(Larg0){
	var tmp0=0,tmp1=null,tmp1o=0;
	tmp0=__ZN12cheerpCanvas13createTextureEii(HEAP32[Larg0>>2]|0,HEAP32[4+Larg0>>2]|0)|0;
	tmp1o=HEAP32[16+Larg0>>2];
	tmp1=HEAP8;
	__ZN12cheerpCanvas23updateTextureFromPixelsEP11SDL_TexturePKviii(tmp0,tmp1,tmp1o,HEAP32[8+Larg0>>2]|0,HEAP32[Larg0>>2]|0,HEAP32[4+Larg0>>2]|0);
	if((tmp0|0)!=(0|0)){
		HEAP32[20+tmp0>>2]=HEAP32[12+Larg0>>2]|0;
		HEAP32[24+tmp0>>2]=0;
	}
	return tmp0|0;
}
function _cheerp_fs_get_size(Larg0,Marg0){
	var tmp0=null,tmp1=null;
	tmp1=window.cheerpFiles||null;
	if(Larg0!==nullArray||Marg0!==0){
		if(tmp1!==null){
			tmp0=__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0);
			if(tmp1.has(tmp0)){
				tmp1=tmp1.get(tmp0);
				if(tmp1!==null)return ~~ +tmp1.byteLength|0;
				return 0|0;
			}
			return 0|0;
		}
		return 0|0;
	}
	return 0|0;
}
function _cheerp_fs_read(Larg0,Marg0,Larg1,Marg1,Larg2){
	var tmp0=null,tmp1=null,tmp2=0,tmp3=0,tmp4=0;
	tmp1=window.cheerpFiles||null;
	if(Larg0===nullArray&&Marg0===0)return 0|0;
	if(tmp1===null)return 0|0;
	tmp0=__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0);
	if(!(tmp1.has(tmp0)))return 0|0;
	tmp1=tmp1.get(tmp0);
	if(tmp1===null)return 0|0;
	if((~~ +tmp1.byteLength|0)!==(Larg2|0))return 0|0;
	if(Larg2>>>0<4){
		tmp2=0;
	}else{
		tmp2=Larg2& -4;
		tmp3=0;
		while(1){
			Larg1[Marg1+tmp3|0]=tmp1[0+tmp3|0]|0;
			tmp4=tmp3+1|0;
			Larg1[Marg1+tmp4|0]=tmp1[0+tmp4|0]|0;
			tmp4=tmp3+2|0;
			Larg1[Marg1+tmp4|0]=tmp1[0+tmp4|0]|0;
			tmp4=tmp3+3|0;
			Larg1[Marg1+tmp4|0]=tmp1[0+tmp4|0]|0;
			tmp3=tmp3+4|0;
			if((tmp3|0)!==(tmp2|0))continue;
			break;
		}
	}
	tmp3=Larg2&3;
	if((tmp3|0)===0)return 1|0;
	tmp4=0;
	while(1){
		Larg1[Marg1+tmp2|0]=tmp1[0+tmp2|0]|0;
		tmp4=tmp4+1|0;
		if((tmp4|0)===(tmp3|0))return 1|0;
		tmp2=tmp2+1|0;
		continue;
	}
}
function _cheerp_fs_exists_js(Larg0,Marg0){
	var tmp0=null;
	tmp0=window.cheerpFiles||null;
	if(Larg0!==nullArray||Marg0!==0){
		if(tmp0!==null)return (tmp0.has(__ZN6client6String8fromUtf8EPKcj(Larg0,Marg0)))|0;
		return 0|0;
	}
	return 0|0;
}
function _cheerp_fs_all_names_size(){
	var tmp0=null;
	tmp0=(Array.from(window.cheerpFiles?window.cheerpFiles.keys():[]).join('\n'));
	if(tmp0!==null)return (tmp0.length)|0;
	return 0|0;
}
function _cheerp_fs_all_names_copy(Larg0,Marg0){
	var tmp0=null,tmp1=0,tmp2=0;
	tmp0=(Array.from(window.cheerpFiles?window.cheerpFiles.keys():[]).join('\n'));
	if(tmp0!==null){
		tmp1=tmp0.length;
		if((tmp1|0)>0){
			tmp2=0;
			while(1){
				Larg0[Marg0+tmp2|0]=tmp0.charCodeAt(tmp2);
				tmp2=tmp2+1|0;
				if((tmp2|0)!==(tmp1|0))continue;
				break;
			}
		}
	}
}
function _SDL_PollEvent(Larg0){
	var tmp0=0,tmp1=0,L$poptgep$poptgep11$poptgep$poptgepsqueezed$poptgepsqueezed=null,L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgep5$poptgep$poptgepsqueezed=null,tmp4=0,L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed=0;
	tmp0=HEAP32[1108285]|0;
	if((tmp0|0)!==0){
		tmp1=HEAP32[1082115]|0;
		L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed=(__imul(tmp1,136)|0)+2300184|0;
		HEAP32[Larg0>>2]=HEAP32[L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed>>2]|0;
		HEAP8[4+Larg0>>0]=HEAP8[4+L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed>>0]|0;
		HEAP8[5+Larg0>>0]=HEAP8[5+L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed>>0]|0;
		HEAP8[6+Larg0>>0]=HEAP8[6+L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed>>0]|0;
		HEAP8[7+Larg0>>0]=HEAP8[7+L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed>>0]|0;
		L$poptgep$poptgep11$poptgep$poptgepsqueezed$poptgepsqueezed=8+Larg0|0;
		L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgep5$poptgep$poptgepsqueezed=8+L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed|0;
		L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed=0;
		while(1){
			HEAP8[L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed+L$poptgep$poptgep11$poptgep$poptgepsqueezed$poptgepsqueezed>>0]=HEAP8[L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed+L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgep5$poptgep$poptgepsqueezed>>0]|0;
			tmp4=L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed+1|0;
			HEAP8[tmp4+L$poptgep$poptgep11$poptgep$poptgepsqueezed$poptgepsqueezed>>0]=HEAP8[tmp4+L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgep5$poptgep$poptgepsqueezed>>0]|0;
			L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed=L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed+2|0;
			if((L_ZL15g_eventQueueBuf$poptgep$poptgep$poptgepsqueezed|0)!==128)continue;
			break;
		}
		if((tmp0|0)>0){
			HEAP32[1082115]=(tmp1+1|0)%256|0;
			HEAP32[1108285]=tmp0-1|0;
		}
	}
	return (((tmp0|0)===0?1:0)^1?1:0)|0;
}
function __ZN10__cxxabiv1L24__cxa_throw_wasm_adapterEjPSt9type_infoj(Lthrown_object,Ltinfo,Ldest){
	var Ldest$paddr=null,Lref$ptmp=null,Ltinfo$paddr=null;
	Ltinfo$paddr=[0];
	Ltinfo$paddr[0]=(Ltinfo|0);
	Ldest$paddr=[0];
	Ldest$paddr[0]=Ldest;
	Lref$ptmp=[nullObj];
	Lref$ptmp[0]={d:null,o:Lthrown_object};
	Ltinfo$paddr=__ZN10__cxxabiv19Exception8allocateIJPvRPSt9type_infoRjEEEPS0_DpOT_(Lref$ptmp,0,Ltinfo$paddr,0,Ldest$paddr,0);
	__ZN10__cxxabiv1L8do_throwEPNS_9ExceptionE(Ltinfo$paddr);
	;
}
function __ZN10__cxxabiv19Exception8allocateIJPvRPSt9type_infoRjEEEPS0_DpOT_(Largs,Margs,Largs1,Margs1,Largs3,Margs3){
	var tmp0=0,Lid$p0$plcssa28$pi$pi=0,tmp2=null,Lid$p022$pi$pi=0,tmp4=null;
	Lid$p0$plcssa28$pi$pi=__ZN10__cxxabiv19Exception9allocatorE$p2|0;
	a:{
		b:{
			if((Lid$p0$plcssa28$pi$pi|0)>1){
				tmp2=__ZN10__cxxabiv19Exception9allocatorE$p1;
				Lid$p022$pi$pi=1;
				while(1){
					if((tmp2[Lid$p022$pi$pi]&255)!==0){
						Lid$p022$pi$pi=Lid$p022$pi$pi+1|0;
						if((Lid$p022$pi$pi|0)===(Lid$p0$plcssa28$pi$pi|0))break b;
						continue;
					}
					break;
				}
			}else{
				Lid$p022$pi$pi=1;
			}
			if((Lid$p022$pi$pi|0)!==(Lid$p0$plcssa28$pi$pi|0)){
				Lid$p0$plcssa28$pi$pi=Lid$p022$pi$pi;
				break a;
			}
		}
		__ZN10__cxxabiv19Exception9allocatorE$p2=Lid$p0$plcssa28$pi$pi<<1;
		tmp2=__ZN10__cxxabiv19Exception9allocatorE$p0;
		Lid$p022$pi$pi=__imul(Lid$p0$plcssa28$pi$pi,88)|0;
		if(tmp2!==nullArray||0!==0)tmp2=resizeArray_struct$p_ZN10__cxxabiv19ExceptionE(tmp2,tmp2.length,Lid$p022$pi$pi/44|0);
		else tmp2=createArray_struct$p_ZN10__cxxabiv19ExceptionE(Lid$p022$pi$pi/44|0);
		__ZN10__cxxabiv19Exception9allocatorE$p0=tmp2;
		Lid$p022$pi$pi=__ZN10__cxxabiv19Exception9allocatorE$p2|0;
		tmp2=__ZN10__cxxabiv19Exception9allocatorE$p1;
		if(tmp2!==nullArray||0!==0)tmp2=(function(){var __old__=tmp2;
			var __ret__=new Uint8Array(Lid$p022$pi$pi/1|0);
			__ret__.set(__old__.subarray(0, Math.min(__ret__.length,__old__.length)));
			return __ret__;})();
		else tmp2=new Uint8Array(Lid$p022$pi$pi/1|0);
		__ZN10__cxxabiv19Exception9allocatorE$p1=tmp2;
	}
	tmp2=__ZN10__cxxabiv19Exception9allocatorE$p0;
	tmp4=Largs[Margs];
	Lid$p022$pi$pi=Largs1[Margs1]|0;
	tmp0=Largs3[Margs3]|0;
	tmp2[Lid$p0$plcssa28$pi$pi].a1=tmp4.d[tmp4.o];
	tmp2[Lid$p0$plcssa28$pi$pi].a2=null;
	tmp2[Lid$p0$plcssa28$pi$pi].a3=Lid$p022$pi$pi;
	tmp2[Lid$p0$plcssa28$pi$pi].a4=null;
	tmp2[Lid$p0$plcssa28$pi$pi].i5=tmp0;
	tmp2[Lid$p0$plcssa28$pi$pi].i6=1;
	tmp2[Lid$p0$plcssa28$pi$pi].i7=0;
	tmp2[Lid$p0$plcssa28$pi$pi].a9=null;
	tmp2[Lid$p0$plcssa28$pi$pi].a10=null;
	tmp4=__ZN10__cxxabiv19Exception9allocatorE$p1;
	tmp4[Lid$p0$plcssa28$pi$pi]=1;
	return tmp2[Lid$p0$plcssa28$pi$pi];
}
function __ZN10__cxxabiv1L8do_throwEPNS_9ExceptionE(Lex){
	var tmp0=0,LretConstructor8=null,LretConstructor=null,LretConstructoro=0;
	__ZN10__cxxabiv1L18uncaughtExceptionsE=(__ZN10__cxxabiv1L18uncaughtExceptionsE|0)+1|0;
	tmp0=Lex.a3|0;
	LretConstructoro=HEAP32[4+tmp0>>2];
	LretConstructor=HEAP8;
	LretConstructor=_cheerpCreate_ZN6client6StringC2EPKc(LretConstructor,LretConstructoro);
	LretConstructor8=new CheerpException(LretConstructor);
	Lex.a0=LretConstructor8;
	throw LretConstructor8;
	;
}
function ___cxa_uncaught_exceptions(){
	return __ZN10__cxxabiv1L18uncaughtExceptionsE|0;
}
function __ZL17do_syscall_writevPK5iovecl(Lios,Llen){
	var tmp0=null,tmp0o=0,Lmask$p1$pi=0,Lbuilder$psroa$p0$p047=null,L__ret$p049=0,Li$p048=0,Lios$poptgep=0,Li15$p054=0,L$psink$pi=0,Lconv$pi=0,Lcall$pi=null;
	if(!(__ZGVZL17do_syscall_writevPK5ioveclE4curr|0)){
		__ZZL17do_syscall_writevPK5ioveclE4curr=String();
		__ZGVZL17do_syscall_writevPK5ioveclE4curr=1;
	}
	Lbuilder$psroa$p0$p047=__ZZL17do_syscall_writevPK5ioveclE4curr;
	if((Llen|0)>0){
		Li$p048=0;
		L__ret$p049=0;
		while(1){
			Lios$poptgep=(Li$p048<<3)+Lios|0;
			Li15$p054=HEAP32[4+Lios$poptgep>>2]|0;
			if((Li15$p054|0)!==0){
				L__ret$p049=Li15$p054+L__ret$p049|0;
				tmp0o=HEAP32[Lios$poptgep>>2];
				tmp0=HEAP8;
				if((Li15$p054|0)>0){
					Lios$poptgep=0;
					while(1){
						L$psink$pi=tmp0[tmp0o+Lios$poptgep|0]|0;
						Lconv$pi=L$psink$pi&255;
						a:if((L$psink$pi&255)<192){
							L$psink$pi=__ZZL17do_syscall_writevPK5ioveclE9remaining|0;
							if((L$psink$pi|0)!==0){
								__ZZL17do_syscall_writevPK5ioveclE9codepoint=(__ZZL17do_syscall_writevPK5ioveclE9codepoint<<6)+(Lconv$pi&63)|0;
								Lconv$pi=L$psink$pi-1|0;
								__ZZL17do_syscall_writevPK5ioveclE9remaining=Lconv$pi;
								if((Lconv$pi|0)!==0)break a;
							}else __ZZL17do_syscall_writevPK5ioveclE9codepoint=Lconv$pi;
							Lconv$pi=__ZZL17do_syscall_writevPK5ioveclE9codepoint|0;
							if(Lconv$pi>>>0<65536){
								if((Lconv$pi|0)!==0){
									Lcall$pi=String.fromCharCode(Lconv$pi);
									Lbuilder$psroa$p0$p047=Lbuilder$psroa$p0$p047.concat(Lcall$pi);
								}
							}else{
								Lcall$pi=String.fromCharCode((Lconv$pi-65536>>>10)+55296|0);
								Lbuilder$psroa$p0$p047=Lbuilder$psroa$p0$p047.concat(Lcall$pi);
								Lcall$pi=String.fromCharCode((Lconv$pi&1023)+56320|0);
								Lbuilder$psroa$p0$p047=Lbuilder$psroa$p0$p047.concat(Lcall$pi);
							}
						}else{
							if((L$psink$pi&255)<224){
								Lmask$p1$pi=31;
								L$psink$pi=1;
							}else{
								Lmask$p1$pi=(L$psink$pi&255)<240?15|0:7|0;
								L$psink$pi=(L$psink$pi&255)<240?2|0:3|0;
							}
							__ZZL17do_syscall_writevPK5ioveclE9remaining=L$psink$pi;
							__ZZL17do_syscall_writevPK5ioveclE9codepoint=Lmask$p1$pi&Lconv$pi;
						}
						Lios$poptgep=Lios$poptgep+1|0;
						if((Lios$poptgep|0)!==(Li15$p054|0))continue;
						break;
					}
				}
			}
			Li$p048=Li$p048+1|0;
			if((Li$p048|0)!==(Llen|0))continue;
			break;
		}
	}else{
		L__ret$p049=0;
	}
	Lcall$pi=_cheerpCreate_ZN6client6StringC2EPKc(HEAP8,1060196>>0);
	Lbuilder$psroa$p0$p047=Lbuilder$psroa$p0$p047.split(Lcall$pi);
	Li$p048=Lbuilder$psroa$p0$p047.length;
	if((Li$p048|0)>1){
		Li15$p054=0;
		Lios$poptgep=1;
		while(1){
			Lcall$pi=Lbuilder$psroa$p0$p047[0+Li15$p054|0];
			console.log(Lcall$pi);
			Li15$p054=Lios$poptgep+1|0;
			if((Li15$p054|0)!==(Li$p048|0)){
				Lmask$p1$pi=Li15$p054;
				Li15$p054=Lios$poptgep;
				Lios$poptgep=Lmask$p1$pi;
				continue;
			}
			break;
		}
	}
	__ZZL17do_syscall_writevPK5ioveclE4curr=Lbuilder$psroa$p0$p047[0+(Li$p048-1|0)|0];
	return L__ret$p049|0;
}
function _offsetInMilliseconds(){
	return  +new Date().getTimezoneOffset()* -60*1000;
}
function __ZN6cheerpL8date_nowEv(){
	return +Date.now();
}
function _raiseSignal(){
	throw new Error('Cheerp: Signal raised');
	;
}
function __start(){
	___cxx_global_var_init();
	___cxx_global_var_init$p1();
	___cxx_global_var_init$p3();
	___cxx_global_var_init$p4();
	___cxx_global_var_init$p1203();
	___cxx_global_var_init$p1$p1204();
	___cxx_global_var_init$p2065();
	__Z7webMainv();
}
function ___wrapper__SDL_SetWindowTitle(Larg0){
	_SDL_SetWindowTitle(HEAP8,Larg0>>0);
}
function ___wrapper__SDL_ShowSimpleMessageBox(Larg0){
	_SDL_ShowSimpleMessageBox(HEAP8,Larg0>>0);
}
function ___wrapper___ZN11cheerpAudio11playOneShotEPKc(Larg0){
	__ZN11cheerpAudio11playOneShotEPKc(HEAP8,Larg0>>0);
}
function ___wrapper___ZL16cheerp_ls_set_jsPKcPKhj(Larg0,Larg1,Larg2){
	__ZL16cheerp_ls_set_jsPKcPKhj(HEAP8,Larg0>>0,HEAP8,Larg1>>0,Larg2);
}
function ___wrapper___ZN11cheerpAudio7loadOggEPKcPKhj(Larg0,Larg1,Larg2){
	__ZN11cheerpAudio7loadOggEPKcPKhj(HEAP8,Larg0>>0,HEAP8,Larg1>>0,Larg2);
}
function ___wrapper___ZN11cheerpAudio4playEPKci(Larg0,Larg1){
	__ZN11cheerpAudio4playEPKci(HEAP8,Larg0>>0,Larg1);
}
function ___wrapper___ZL17cheerp_ls_size_jsPKc(Larg0){
	return (__ZL17cheerp_ls_size_jsPKc(HEAP8,Larg0>>0)|0)|0;
}
function ___wrapper___ZL17cheerp_ls_read_jsPKcPvj(Larg0,Larg1,Larg2){
	return (__ZL17cheerp_ls_read_jsPKcPvj(HEAP8,Larg0>>0,HEAP8,Larg1>>0,Larg2)|0)|0;
}
function ___wrapper__cheerp_fs_get_size(Larg0){
	return (_cheerp_fs_get_size(HEAP8,Larg0>>0)|0)|0;
}
function ___wrapper__cheerp_fs_read(Larg0,Larg1,Larg2){
	return (_cheerp_fs_read(HEAP8,Larg0>>0,HEAP8,Larg1>>0,Larg2)|0)|0;
}
function ___wrapper___ZN11cheerpAudio7loadWavEPKcPKhj(Larg0,Larg1,Larg2){
	return (__ZN11cheerpAudio7loadWavEPKcPKhj(HEAP8,Larg0>>0,HEAP8,Larg1>>0,Larg2)|0)|0;
}
function ___wrapper__SDL_GetTextureColorMod(Larg0,Larg1,Larg2,Larg3){
	_SDL_GetTextureColorMod(Larg0|0,HEAP8,Larg1>>0,HEAP8,Larg2>>0,HEAP8,Larg3>>0);
}
function ___wrapper__SDL_GetTextureAlphaMod(Larg0,Larg1){
	_SDL_GetTextureAlphaMod(Larg0|0,HEAP8,Larg1>>0);
}
function ___wrapper__SDL_GetCurrentRenderOutputSize(Larg0,Larg1){
	_SDL_GetCurrentRenderOutputSize(HEAP32,Larg0>>2,HEAP32,Larg1>>2);
}
function ___wrapper__SDL_GetClipboardText(){
	var tmp0=null,tmp0o=0,tmp1=0;
	tmp0=_SDL_GetClipboardText();
	tmp0o=oSlot;
	tmp1=tmp0o;
	return tmp1;
}
function ___wrapper___ZL19cheerp_ls_remove_jsPKc(Larg0){
	__ZL19cheerp_ls_remove_jsPKc(HEAP8,Larg0>>0);
}
function ___wrapper___ZL16cheerp_ls_has_jsPKc(Larg0){
	return (__ZL16cheerp_ls_has_jsPKc(HEAP8,Larg0>>0)|0)|0;
}
function ___wrapper__cheerp_fs_exists_js(Larg0){
	return (_cheerp_fs_exists_js(HEAP8,Larg0>>0)|0)|0;
}
function ___wrapper__cheerp_fs_all_names_copy(Larg0){
	_cheerp_fs_all_names_copy(HEAP8,Larg0>>0);
}
function ___wrapper__SDL_GetWindowSizeInPixels(Larg0,Larg1){
	_SDL_GetWindowSizeInPixels(HEAP32,Larg0>>2,HEAP32,Larg1>>2);
}
function ___wrapper__SDL_GetWindowSize(Larg0,Larg1){
	_SDL_GetWindowSize(HEAP32,Larg0>>2,HEAP32,Larg1>>2);
}
var __ZN11cheerpAudioL5g_ctxE=null;
var __ZN10__cxxabiv1L18uncaughtExceptionsE=0;
var __ZN10__cxxabiv19Exception9allocatorE$p2=16;
var _promotedMalloc$p8=new Uint8Array(16);
var __ZN10__cxxabiv19Exception9allocatorE$p1=_promotedMalloc$p8;
var _promotedMalloc$p7=createArray_struct$p_ZN10__cxxabiv19ExceptionE(16);
var __ZN10__cxxabiv19Exception9allocatorE$p0=_promotedMalloc$p7;
var __ZN11cheerpAudioL9g_buffersE=null;
var __ZN11cheerpAudioL13g_musicSourceE=null;
var __ZN11cheerpAudioL11g_musicGainE=null;
var __ZN12cheerpCanvasL10g_tintDataE=createPointerArray([],0,256,null);
var __ZN12cheerpCanvasL8g_texMapE=createPointerArray([],0,8192,null);
var __ZN12cheerpCanvasL8g_targetE=0;
var __ZN12cheerpCanvasL5g_ctxE=null;
var __ZGVZL17do_syscall_writevPK5ioveclE4curr=0;
var __ZZL17do_syscall_writevPK5ioveclE4curr=null;
var __ZZL17do_syscall_writevPK5ioveclE9remaining=0;
var __ZZL17do_syscall_writevPK5ioveclE9codepoint=0;
var __ZN12cheerpCanvasL11g_nextTexIdE=1;
var __ZN12cheerpCanvasL8g_canvasE=null;
var __ZZL15ensureListenersvE4done=0;
var __ZN12cheerpCanvasL12g_visibleCtxE=null;
var __ZN12cheerpCanvasL12g_backCanvasE=null;
var __ZZ15SDL_OpenGamepadE1g=0;
function constructor_struct$p_ZN10__cxxabiv19ExceptionE(){
	this.a0=null;
	this.a1=null;
	this.a2=null;
	this.a3=0;
	this.a4=null;
	this.i5=0;
	this.i6=0;
	this.i7=0;
	this.a8=null;
	this.a9=null;
	this.a10=null;
}
function createArray_struct$p_ZN10__cxxabiv19ExceptionE(e){
	var r=[];
	for(var i=0;i<e;i++)
	r[i]=new constructor_struct$p_ZN10__cxxabiv19ExceptionE();
	return r;
}
function resizeArray_struct$p_ZN10__cxxabiv19ExceptionE(r,s,e){
	for(var i=s;i<e;i++)
	r[i]=new constructor_struct$p_ZN10__cxxabiv19ExceptionE();
	return r;
}
function createPointerArray(r,s,e,v){for(var i=s;i<e;i++)r[i]=v;return r;}
function cheerpCreateClosure(func, obj){return function(){var a=Array.prototype.slice.call(arguments);a.unshift(obj);return func.apply(null,a);};}
function cheerpCreateClosureSplit(func, obj, objo){return function(){var a=Array.prototype.slice.call(arguments);a.unshift(obj,objo);return func.apply(null,a);};}
function CheerpException(m){
	var instance=new Error('Uncaught C++ exception: '+m);
	instance.name='CheerpException';
	Object.setPrototypeOf(instance,Object.getPrototypeOf(this));
	if(Error.captureStackTrace){
		Error.captureStackTrace(instance, CheerpException);
	}
	return instance;
}
CheerpException.prototype=Object.create(Error.prototype);
function growLinearMemory(bytes){
	var pages=(bytes+65535)>>16;
	try{
		__asm.memory.grow(pages);
		__heap=__asm.memory.buffer;
		assignHeaps(__heap);
		return pages<<16;
	}catch(e){
		return -1;
	}
}
var HEAP8=null,HEAP32=null,HEAPF32=null,HEAPF64=null,__asm=null,__heap=null;function __dummy(){throw new Error('this should be unreachable');};
var _cheerp_reload_assets=null;
var __Z7webMainv=null;
var _cheerp_audio_resume=null;
var _cheerp_audio_is_suspended=null;
var ___cxx_global_var_init=null;
var ___cxx_global_var_init$p1=null;
var ___cxx_global_var_init$p3=null;
var ___cxx_global_var_init$p4=null;
var ___cxx_global_var_init$p1203=null;
var ___cxx_global_var_init$p1$p1204=null;
var ___cxx_global_var_init$p2065=null;
var _strdup=null;
var _malloc=null;
var __ZL17g_eventQueue_pushRK9SDL_Event=null;
var __ZN4Game12get_timestepEv=null;
var __ZL9deltaloopv=null;
var __ZL13getAssetNamesv=null;
var __ZNSt6vectorISsSaISsEE5clearB7v160000Ev=null;
var _free=null;
var ___getStackPtr=null;
var ___setStackPtr=null;
var cheerp_audio_is_suspended=__dummy;
var cheerp_audio_resume=__dummy;
var cheerp_reload_assets=__dummy;
var webMain=__dummy;
__dummy.promise=
fetchBuffer('VVVVVV.wasm').then(Lf=>
WebAssembly.instantiate(Lf,
{i:{
		_raiseSignal:_raiseSignal,
		__ZN11cheerpAudio9resumeAllEv:__ZN11cheerpAudio9resumeAllEv,
		__Z19cheerp_schedule_rafv:__Z19cheerp_schedule_rafv,
		_SDL_Init:_SDL_Init,
		_SDL_TextInputActive:_SDL_TextInputActive,
		_SDL_StopTextInput:_SDL_StopTextInput,
		_SDL_CreateWindow:_SDL_CreateWindow,
		___wrapper__SDL_GetWindowSize:___wrapper__SDL_GetWindowSize,
		___wrapper__SDL_GetWindowSizeInPixels:___wrapper__SDL_GetWindowSizeInPixels,
		_SDL_CreateTexture:_SDL_CreateTexture,
		_SDL_ShowWindow:_SDL_ShowWindow,
		___wrapper__cheerp_fs_all_names_copy:___wrapper__cheerp_fs_all_names_copy,
		__ZN10__cxxabiv1L24__cxa_throw_wasm_adapterEjPSt9type_infoj:__ZN10__cxxabiv1L24__cxa_throw_wasm_adapterEjPSt9type_infoj,
		___wrapper__cheerp_fs_exists_js:___wrapper__cheerp_fs_exists_js,
		___cxa_uncaught_exceptions:___cxa_uncaught_exceptions,
		___wrapper___ZL16cheerp_ls_has_jsPKc:___wrapper___ZL16cheerp_ls_has_jsPKc,
		___wrapper___ZL19cheerp_ls_remove_jsPKc:___wrapper___ZL19cheerp_ls_remove_jsPKc,
		___wrapper__SDL_GetClipboardText:___wrapper__SDL_GetClipboardText,
		___wrapper__SDL_GetCurrentRenderOutputSize:___wrapper__SDL_GetCurrentRenderOutputSize,
		___wrapper__SDL_GetTextureAlphaMod:___wrapper__SDL_GetTextureAlphaMod,
		___wrapper__SDL_GetTextureColorMod:___wrapper__SDL_GetTextureColorMod,
		__ZN11cheerpAudio14setMusicVolumeEi:__ZN11cheerpAudio14setMusicVolumeEi,
		_SDL_GetTicks:_SDL_GetTicks,
		_SDL_DestroyTexture:_SDL_DestroyTexture,
		__ZN11cheerpAudio4stopEPKc:__ZN11cheerpAudio4stopEPKc,
		___wrapper___ZN11cheerpAudio7loadWavEPKcPKhj:___wrapper___ZN11cheerpAudio7loadWavEPKcPKhj,
		_SDL_GetRenderTarget:_SDL_GetRenderTarget,
		_SDL_SetRenderTarget:_SDL_SetRenderTarget,
		_SDL_SetRenderDrawColor:_SDL_SetRenderDrawColor,
		_SDL_RenderClear:_SDL_RenderClear,
		_SDL_RenderPoints:_SDL_RenderPoints,
		__ZL17do_syscall_writevPK5iovecl:__ZL17do_syscall_writevPK5iovecl,
		_SDL_StartTextInput:_SDL_StartTextInput,
		___wrapper__cheerp_fs_read:___wrapper__cheerp_fs_read,
		___wrapper__cheerp_fs_get_size:___wrapper__cheerp_fs_get_size,
		_SDL_SetTextureColorMod:_SDL_SetTextureColorMod,
		_SDL_SetTextureAlphaMod:_SDL_SetTextureAlphaMod,
		_SDL_RenderTextureRotated:_SDL_RenderTextureRotated,
		_SDL_RenderFillRect:_SDL_RenderFillRect,
		___wrapper___ZL17cheerp_ls_read_jsPKcPvj:___wrapper___ZL17cheerp_ls_read_jsPKcPvj,
		_SDL_RenderRect:_SDL_RenderRect,
		_SDL_RenderLine:_SDL_RenderLine,
		_SDL_RenderTexture:_SDL_RenderTexture,
		___wrapper___ZL17cheerp_ls_size_jsPKc:___wrapper___ZL17cheerp_ls_size_jsPKc,
		___wrapper___ZN11cheerpAudio4playEPKci:___wrapper___ZN11cheerpAudio4playEPKci,
		_SDL_CreateTextureFromSurface:_SDL_CreateTextureFromSurface,
		___wrapper___ZN11cheerpAudio7loadOggEPKcPKhj:___wrapper___ZN11cheerpAudio7loadOggEPKcPKhj,
		___wrapper___ZL16cheerp_ls_set_jsPKcPKhj:___wrapper___ZL16cheerp_ls_set_jsPKcPKhj,
		_cheerp_fs_all_names_size:_cheerp_fs_all_names_size,
		___wrapper___ZN11cheerpAudio11playOneShotEPKc:___wrapper___ZN11cheerpAudio11playOneShotEPKc,
		__ZN11cheerpAudio7destroyEv:__ZN11cheerpAudio7destroyEv,
		__Z11cheerp_quitv:__Z11cheerp_quitv,
		__ZN11cheerpAudio4initEv:__ZN11cheerpAudio4initEv,
		__ZN11cheerpAudio8setMutedEb:__ZN11cheerpAudio8setMutedEb,
		__ZN11cheerpAudio13setMusicMutedEb:__ZN11cheerpAudio13setMusicMutedEb,
		__ZN11cheerpAudio14setSoundVolumeEi:__ZN11cheerpAudio14setSoundVolumeEi,
		_SDL_RenderPresent:_SDL_RenderPresent,
		_SDL_PollEvent:_SDL_PollEvent,
		__ZN6cheerpL8date_nowEv:__ZN6cheerpL8date_nowEv,
		_offsetInMilliseconds:_offsetInMilliseconds,
		_SDL_OpenGamepad:_SDL_OpenGamepad,
		__ZN11cheerpAudio8pauseAllEv:__ZN11cheerpAudio8pauseAllEv,
		_SDL_ShowCursor:_SDL_ShowCursor,
		_SDL_HideCursor:_SDL_HideCursor,
		___wrapper__SDL_ShowSimpleMessageBox:___wrapper__SDL_ShowSimpleMessageBox,
		___wrapper__SDL_SetWindowTitle:___wrapper__SDL_SetWindowTitle,
		_cheerp_invalidate_asset_cache:_cheerp_invalidate_asset_cache,
		growLinearMemory:growLinearMemory,
	}})
).then(Lf=>{
	__asm=Lf.instance.exports;
	__heap=__asm.memory.buffer;
	assignHeaps(__heap);
	_cheerp_reload_assets=__asm._cheerp_reload_assets;
	__Z7webMainv=__asm.__Z7webMainv;
	_cheerp_audio_resume=__asm._cheerp_audio_resume;
	_cheerp_audio_is_suspended=__asm._cheerp_audio_is_suspended;
	___cxx_global_var_init=__asm.___cxx_global_var_init;
	___cxx_global_var_init$p1=__asm.___cxx_global_var_init$p1;
	___cxx_global_var_init$p3=__asm.___cxx_global_var_init$p3;
	___cxx_global_var_init$p4=__asm.___cxx_global_var_init$p4;
	___cxx_global_var_init$p1203=__asm.___cxx_global_var_init$p1203;
	___cxx_global_var_init$p1$p1204=__asm.___cxx_global_var_init$p1$p1204;
	___cxx_global_var_init$p2065=__asm.___cxx_global_var_init$p2065;
	_strdup=__asm._strdup;
	_malloc=__asm._malloc;
	__ZL17g_eventQueue_pushRK9SDL_Event=__asm.__ZL17g_eventQueue_pushRK9SDL_Event;
	__ZN4Game12get_timestepEv=__asm.__ZN4Game12get_timestepEv;
	__ZL9deltaloopv=__asm.__ZL9deltaloopv;
	__ZL13getAssetNamesv=__asm.__ZL13getAssetNamesv;
	__ZNSt6vectorISsSaISsEE5clearB7v160000Ev=__asm.__ZNSt6vectorISsSaISsEE5clearB7v160000Ev;
	_free=__asm._free;
	___getStackPtr=__asm.___getStackPtr;
	___setStackPtr=__asm.___setStackPtr;
	cheerp_audio_is_suspended=_cheerp_audio_is_suspended;
	cheerp_audio_resume=_cheerp_audio_resume;
	cheerp_reload_assets=_cheerp_reload_assets;
	webMain=__Z7webMainv;
	cheerp_audio_is_suspended.promise=
	cheerp_audio_resume.promise=
	cheerp_reload_assets.promise=
	webMain.promise=
	Promise.resolve();
	__start();
});
function assignHeaps(Lf){
	HEAP8=new Uint8Array(Lf);
	HEAP32=new Int32Array(Lf);
	HEAPF32=new Float32Array(Lf);
	HEAPF64=new Float64Array(Lf);
}
