const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scenes-D4P4sKBV.js","./run-B2NjafH_.js","./skeleton-YQRQ6IPf.js","./runner-BDXykiy4.js","./volumes-DU737U29.js","./mocap-DrSLlHoM.js","./scene-B58JPTMA.js","./scene-Z4zvUIoe.css"])))=>i.map(i=>d[i]);
import{$ as e,$t as t,A as n,Ar as r,At as i,B as a,Br as o,Bt as s,C as c,Ct as l,Dr as u,Dt as d,E as f,Er as p,Et as m,F as h,Fr as g,Ft as _,G as v,Gn as y,Gr as b,Gt as x,H as S,Hr as C,Ht as w,I as T,Ir as E,It as D,J as O,Jn as k,Jt as A,K as j,Kr as M,Kt as N,L as ee,Lr as P,Lt as F,M as I,Mr as te,Mt as ne,N as L,Nr as re,Nt as ie,O as R,Or as z,Ot as ae,P as B,Pr as oe,Pt as se,Q as ce,Qt as le,R as ue,Rr as de,Rt as V,S as fe,Sr as H,St as pe,T as U,Tr as me,Tt as he,U as ge,Un as _e,Ur as ve,Ut as ye,V as be,Vr as xe,Vt as Se,W as Ce,Wn as we,Wr as Te,Wt as Ee,X as De,Xn as Oe,Xt as ke,Y as Ae,Yn as je,Yt as W,Z as Me,Zt as Ne,_ as Pe,_r as G,_t as Fe,an as K,b as q,br as Ie,bt as Le,c as Re,cn as ze,cr as Be,ct as Ve,d as He,dr as Ue,dt as We,en as Ge,et as Ke,f as qe,fn as Je,fr as Ye,ft as Xe,g as Ze,gr as Qe,gt as $e,h as et,hr as tt,ht as nt,i as rt,in as it,ir as at,it as ot,j as st,jr as ct,jt as lt,k as ut,kr as J,kt as dt,l as ft,lr as pt,lt as mt,m as ht,mr as gt,n as _t,nn as vt,nr as yt,nt as bt,on as xt,or as St,ot as Ct,p as wt,pn as Tt,pr as Et,pt as Dt,q as Ot,qn as kt,qt as At,r as jt,rn as Mt,rr as Nt,rt as Pt,s as Ft,sr as It,st as Lt,tn as Rt,tr as zt,tt as Bt,u as Vt,ur as Ht,ut as Ut,v as Wt,vr as Gt,vt as Kt,w as qt,wr as Jt,wt as Yt,x as Xt,xt as Zt,yr as Qt,yt as $t,z as en,zr as tn,zt as nn}from"./mocap-DrSLlHoM.js";import{A as rn,B as an,E as on,H as sn,I as cn,L as ln,M as un,N as dn,O as fn,P as pn,R as mn,S as hn,T as gn,V as _n,a as vn,d as yn,i as bn,l as xn,m as Sn,n as Cn,o as wn,p as Tn,r as En,s as Dn,t as On,u as kn,w as An,z as Y}from"./run-B2NjafH_.js";import{S as X,d as jn,f as Mn,h as Nn,m as Pn,n as Fn,p as In}from"./skeleton-YQRQ6IPf.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function Ln(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Rn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new L(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new D},alphaMap:{value:null},alphaMapTransform:{value:new D},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new D}},envmap:{envMap:{value:null},envMapRotation:{value:new D},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new D}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new D}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new D},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new D},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new D},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new D}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new D}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new D}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new L(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new L(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new D},alphaTest:{value:0},uvTransform:{value:new D}},sprite:{diffuse:{value:new L(16777215)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new D},alphaMap:{value:null},alphaMapTransform:{value:new D},alphaTest:{value:0}}},zn={basic:{uniforms:ve([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:ve([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new L(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:ve([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new L(0)},specular:{value:new L(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:ve([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new L(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:ve([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new L(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:ve([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:ve([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:ve([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:ve([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:ve([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:ve([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new D},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new D}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:ve([Q.common,Q.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:ve([Q.lights,Q.fog,{color:{value:new L(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};zn.physical={uniforms:ve([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new D},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new D},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new D},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new D},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new D},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new D},sheen:{value:0},sheenColor:{value:new L(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new D},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new D},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new D},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new D},attenuationDistance:{value:0},attenuationColor:{value:new L(0)},specularColor:{value:new L(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new D},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new D},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new D}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var Bn={r:0,b:0,g:0},Vn=new F,Hn=new D;Hn.set(-1,0,0,0,1,0,0,0,1);function Un(e,t,n,r,i,a){let o=new L(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new V(new qt(1,1,1),new at({name:`BackgroundCubeMaterial`,uniforms:g(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hn),l.material.toneMapped=B.getTransfer(i.colorSpace)!==yt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new V(new Ge(2,2),new at({name:`BackgroundMaterial`,uniforms:g(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=B.getTransfer(i.colorSpace)!==yt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function _(t,r){t.getRGB(Bn,xe(e)),n.buffers.color.setClear(Bn.r,Bn.g,Bn.b,r,a)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:m,addToRenderList:h,dispose:v}}function Wn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Gn(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Kn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(b(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&b(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&b(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,maxSamples:S,samples:C}}function qn(e){let n=this,r=null,i=0,a=!1,o=!1,s=new t,c=new D,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||i!==0||a;return a=t,i=e.length,n},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(e,t){r=d(e,t,0)},this.setState=function(t,n,s){let c=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!a||c===null||c.length===0||o&&!p)o?d(null):u();else{let e=o?0:i,t=e*4,a=m.clippingState||null;l.value=a,a=d(c,n,t,s);for(let e=0;e!==t;++e)a[e]=r[e];m.clippingState=a,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function d(e,t,r,i){let a=e===null?0:e.length,o=null;if(a!==0){if(o=l.value,i!==!0||o===null){let n=r+a*4,i=t.matrixWorldInverse;c.getNormalMatrix(i),(o===null||o.length<n)&&(o=new Float32Array(n));for(let t=0,n=r;t!==a;++t,n+=4)s.copy(e[t]).applyMatrix4(i,c),s.normal.toArray(o,n),o[n+3]=s.constant}l.value=o,l.needsUpdate=!0}return n.numPlanes=a,n.numIntersection=0,o}}var Jn=class extends re{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ue(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new qt(5,5,5),i=new at({name:`CubemapFromEquirect`,uniforms:g(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=d),new T(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Yn=256,Xn=3,Zn=20,Qn=256,$n=16,er=3,tr=new J,nr=new L,rr=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new T(1,10,null),this._boxMesh=new V(new qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=tr}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(nr));let h=new T(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ur(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yn,tn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Yn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ir(e,!1,!1),n=Math.log2(e)-Xn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ir(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ur()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lr()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=or(),this._integrationMaterial=sr());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/$n);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-er)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Qn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cr());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ir(e,t,n){return new Jn(e,{minFilter:ae,generateMipmaps:t,type:Lt,colorSpace:i,depthBuffer:n})}function ar(e,t,n){return new at({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function or(){return ar(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qn}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sr(){return ar(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$n}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cr(){return ar(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zn}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function lr(){return ar(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ur(){return ar(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dr(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Jn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new rr(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new rr(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function fr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&M(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pr(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Gt:G)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function mr(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function hr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:de(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function gr(e,t,n){let i=new WeakMap,a=new r;function o(r,o,s){let c=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=i.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,r=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),r===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new be(h,p,m,u);g.type=Bt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let i=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<i.count;t++){let s=t*_;e===!0&&(a.fromBufferAttribute(i,t),h[d+s+0]=a.x,h[d+s+1]=a.y,h[d+s+2]=a.z,h[d+s+3]=0),n===!0&&(a.fromBufferAttribute(o,t),h[d+s+4]=a.x,h[d+s+5]=a.y,h[d+s+6]=a.z,h[d+s+7]=0),r===!0&&(a.fromBufferAttribute(u,t),h[d+s+8]=a.x,h[d+s+9]=a.y,h[d+s+10]=a.z,h[d+s+11]=u.itemSize===4?a.w:1)}}d={count:u,texture:g,size:new z(p,m)},i.set(o,d);function v(){g.dispose(),i.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,r.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:o}}function _r(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var vr={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yr(e,t,n,r,i,a){let o=new re(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new f;u.setAttribute(`position`,new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ke([0,2,0,0,2,0],2));let d=new y({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new V(u,d),m=new Ne(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new re(t,n,{type:Lt,depthBuffer:!1,stencilBuffer:!1}),c=new re(t,n,{type:Lt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ot(t,n),a===!0&&(l.format=j,l.type=H)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,d.defines={},B.getTransfer(h)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=vr[g];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(p,m),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var br=new Et,xr=new Ot(1,1),Sr=new ee(1),Cr=new be,wr=new a,Tr=new ue,Er=[],Dr=[],Or=new Float32Array(16),kr=new Float32Array(9),Ar=new Float32Array(4);function jr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Er[i];if(a===void 0&&(a=new Float32Array(i),Er[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Mr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Nr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Pr(e,t){let n=Dr[t];n===void 0&&(n=new Int32Array(t),Dr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Fr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Mr(n,t))return;e.uniform2fv(this.addr,t),Nr(n,t)}}function Lr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Mr(n,t))return;e.uniform3fv(this.addr,t),Nr(n,t)}}function Rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Mr(n,t))return;e.uniform4fv(this.addr,t),Nr(n,t)}}function zr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Mr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Nr(n,t)}else{if(Mr(n,r))return;Ar.set(r),e.uniformMatrix2fv(this.addr,!1,Ar),Nr(n,r)}}function Br(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Mr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Nr(n,t)}else{if(Mr(n,r))return;kr.set(r),e.uniformMatrix3fv(this.addr,!1,kr),Nr(n,r)}}function Vr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Mr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Nr(n,t)}else{if(Mr(n,r))return;Or.set(r),e.uniformMatrix4fv(this.addr,!1,Or),Nr(n,r)}}function Hr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ur(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Mr(n,t))return;e.uniform2iv(this.addr,t),Nr(n,t)}}function Wr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Mr(n,t))return;e.uniform3iv(this.addr,t),Nr(n,t)}}function Gr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Mr(n,t))return;e.uniform4iv(this.addr,t),Nr(n,t)}}function Kr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function qr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Mr(n,t))return;e.uniform2uiv(this.addr,t),Nr(n,t)}}function Jr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Mr(n,t))return;e.uniform3uiv(this.addr,t),Nr(n,t)}}function Yr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Mr(n,t))return;e.uniform4uiv(this.addr,t),Nr(n,t)}}function Xr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Zr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Xr(xr):br,n.setTexture2D(t||a,i)}function Qr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wr,i)}function $r(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Xr(Sr):Tr,n.setTextureCube(t||a,i)}function ei(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cr,i)}function ti(e){switch(e){case 5126:return Fr;case 35664:return Ir;case 35665:return Lr;case 35666:return Rr;case 35674:return zr;case 35675:return Br;case 35676:return Vr;case 5124:case 35670:return Hr;case 35667:case 35671:return Ur;case 35668:case 35672:return Wr;case 35669:case 35673:return Gr;case 5125:return Kr;case 36294:return qr;case 36295:return Jr;case 36296:return Yr;case 35678:case 36198:case 36298:case 36306:case 35682:return Zr;case 35679:case 36299:case 36307:return Qr;case 35680:case 36300:case 36308:case 36293:return $r;case 36289:case 36303:case 36311:case 36292:return ei}}function ni(e,t){e.uniform1fv(this.addr,t)}function ri(e,t){let n=jr(t,this.size,2);e.uniform2fv(this.addr,n)}function ii(e,t){let n=jr(t,this.size,3);e.uniform3fv(this.addr,n)}function ai(e,t){let n=jr(t,this.size,4);e.uniform4fv(this.addr,n)}function oi(e,t){let n=jr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function si(e,t){let n=jr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ci(e,t){let n=jr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function li(e,t){e.uniform1iv(this.addr,t)}function ui(e,t){e.uniform2iv(this.addr,t)}function di(e,t){e.uniform3iv(this.addr,t)}function fi(e,t){e.uniform4iv(this.addr,t)}function pi(e,t){e.uniform1uiv(this.addr,t)}function mi(e,t){e.uniform2uiv(this.addr,t)}function hi(e,t){e.uniform3uiv(this.addr,t)}function gi(e,t){e.uniform4uiv(this.addr,t)}function _i(e,t,n){let r=this.cache,i=t.length,a=Pr(n,i);Mr(r,a)||(e.uniform1iv(this.addr,a),Nr(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Xr(xr):br;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vi(e,t,n){let r=this.cache,i=t.length,a=Pr(n,i);Mr(r,a)||(e.uniform1iv(this.addr,a),Nr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wr,a[e])}function yi(e,t,n){let r=this.cache,i=t.length,a=Pr(n,i);Mr(r,a)||(e.uniform1iv(this.addr,a),Nr(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Xr(Sr):Tr;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bi(e,t,n){let r=this.cache,i=t.length,a=Pr(n,i);Mr(r,a)||(e.uniform1iv(this.addr,a),Nr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cr,a[e])}function xi(e){switch(e){case 5126:return ni;case 35664:return ri;case 35665:return ii;case 35666:return ai;case 35674:return oi;case 35675:return si;case 35676:return ci;case 5124:case 35670:return li;case 35667:case 35671:return ui;case 35668:case 35672:return di;case 35669:case 35673:return fi;case 5125:return pi;case 36294:return mi;case 36295:return hi;case 36296:return gi;case 35678:case 36198:case 36298:case 36306:case 35682:return _i;case 35679:case 36299:case 36307:return vi;case 35680:case 36300:case 36308:case 36293:return yi;case 36289:case 36303:case 36311:case 36292:return bi}}var Si=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ti(t.type)}},Ci=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xi(t.type)}},wi=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ti=/(\w+)(\])?(\[|\.)?/g;function Ei(e,t){e.seq.push(t),e.map[t.id]=t}function Di(e,t,n){let r=e.name,i=r.length;for(Ti.lastIndex=0;;){let a=Ti.exec(r),o=Ti.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ei(n,l===void 0?new Si(s,e,t):new Ci(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wi(s),Ei(n,e)),n=e}}}var Oi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Di(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ki(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ai=37297,ji=0;function Mi(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ni=new D;function Pi(e){B._getMatrix(Ni,B.workingColorSpace,e);let t=`mat3( ${Ni.elements.map(e=>e.toFixed(4))} )`;switch(B.getTransfer(e)){case lt:return[t,`LinearTransferOETF`];case yt:return[t,`sRGBTransferOETF`];default:return b(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Fi(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Mi(e.getShaderSource(t),r)}return i}function Ii(e,t){let n=Pi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Li={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ri(e,t){let n=Li[t];return n===void 0?(b(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var zi=new J;function Bi(){return B.getLuminanceCoefficients(zi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${zi.x.toFixed(4)}, ${zi.y.toFixed(4)}, ${zi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Vi(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Wi).join(`
`)}function Hi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ui(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Wi(e){return e!==``}function Gi(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ki(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qi=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ji(e){return e.replace(qi,Yi)}function Yi(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ji(n)}var Xi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zi(e){return e.replace(Xi,Qi)}function Qi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function $i(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ea={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ta(e){return ea[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var na={302:`ENVMAP_MODE_REFRACTION`};function ra(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:na[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ia={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function aa(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ia[e.combine]||`ENVMAP_BLENDING_NONE`}function oa(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ta(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ra(n),d=aa(n),f=Vi(n),p=Hi(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wi).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wi).join(`
`),g.length>0&&(g+=`
`)):(h=[$i(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Wi).join(`
`),g=[$i(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:Ri(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,Ii(`linearToOutputTexel`,n.outputColorSpace),Bi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Wi).join(`
`)),o=Ji(o),o=Gi(o,n),o=Ki(o,n),s=Ji(s),s=Gi(s,n),s=Ki(s,n),o=Zi(o),s=Zi(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,x=ki(i,i.VERTEX_SHADER,v),S=ki(i,i.FRAGMENT_SHADER,y);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=Fi(i,x,`vertex`),n=Fi(i,S,`fragment`);de(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):b(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(x),i.deleteShader(S),w=new Oi(i,m),T=Ui(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,Ai)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ji++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var sa=0,ca=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new la(e),t.set(e,n)),n}},la=class{constructor(e){this.id=sa++,this.code=e,this.usedTimes=0}};function ua(e){return e===1030||e===37490||e===36285}function da(e,t,n,r,i,a){let o=new Zt,s=new ca,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||v,y),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision),C!==i.precision&&b(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`));let w=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,T=w===void 0?0:w.length,E=0;_.morphAttributes.position!==void 0&&(E=1),_.morphAttributes.normal!==void 0&&(E=2),_.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(S){let e=zn[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!x,te=I&&x.isPMREMTexture===!0,ne=!!i.aoMap,L=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,R=!!i.displacementMap,z=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,V=i.iridescence>0,fe=i.sheen>0,H=i.transmission>0,pe=se&&!!i.anisotropyMap,U=ce&&!!i.clearcoatMap,me=ce&&!!i.clearcoatNormalMap,he=ce&&!!i.clearcoatRoughnessMap,ge=le&&!!i.diffuseRoughnessMap,_e=V&&!!i.iridescenceMap,ve=V&&!!i.iridescenceThicknessMap,ye=fe&&!!i.sheenColorMap,be=fe&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,we=H&&!!i.transmissionMap,Te=H&&!!i.thicknessMap,Ee=!!i.gradientMap,De=!!i.alphaMap,Oe=i.alphaTest>0,ke=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(je=e.toneMapping);let W=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Me={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:B.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:te,envMapMaxLod:te?W.length-1:null,envMapSize:te?W[0].width:null,aoMap:ne,lightMap:L,bumpMap:re,normalMap:ie,displacementMap:R,emissiveMap:z,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&ua(i.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:pe,clearcoat:ce,clearcoatMap:U,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:le,diffuseRoughnessMap:ge,dispersion:ue,retroreflection:de,iridescence:V,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:fe,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:H,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:De,alphaTest:Oe,alphaHash:ke,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:R&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:U&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:Ce&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:De&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||De),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&B.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&B.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=zn[t];n=Qt.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new oa(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function fa(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function pa(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ma(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ha(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||pa),r.length>1&&r.sort(t||ma),i.length>1&&i.sort(t||ma)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ga(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ha,e.set(t,[i])):n>=r.length?(i=new ha,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function _a(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new L};break;case`SpotLight`:n={position:new J,direction:new J,color:new L,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new L,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new L,groundColor:new L};break;case`RectAreaLight`:n={color:new L,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function va(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ya=0;function ba(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xa(e){let t=new _a,n=va(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new F,o=new F;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ba);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ya++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Sa(e){let t=new xa(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ca(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Sa(e),t.set(n,[a])):r>=i.length?(a=new Sa(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var wa=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ta=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ea=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Da=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Oa=new F,ka=new J,Aa=new J;function ja(e,t,n){let i=new Pt,a=new z,o=new z,c=new r,l=new s,u=new Se,p={},m=n.maxTextureSize,h={0:1,1:0,2:2},g=new at({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:wa,fragmentShader:Ta}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let y=new f;y.setAttribute(`position`,new U(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new V(y,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(t,n,r){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||t.length===0)return;this.type===2&&(b(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let s=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=C!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let s=0,l=t.length;s<l;s++){let l=t[s],u=l.shadow;if(u===void 0){b(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;a.copy(u.mapSize);let h=u.getFrameExtents();a.multiply(h),o.copy(u.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(o.x=Math.floor(m/h.x),a.x=o.x*h.x,u.mapSize.x=o.x),a.y>m&&(o.y=Math.floor(m/h.y),a.y=o.y*h.y,u.mapSize.y=o.y));let g=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=g,u.map===null||p===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){b(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new re(a.x,a.y,{format:_e,type:Lt,minFilter:d,magFilter:d,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new Ot(a.x,a.y,Bt),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=v,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=N,u.map.depthTexture.magFilter=N}else l.isPointLight?(u.map=new Jn(a.x),u.map.depthTexture=new ee(a.x,Jt)):(u.map=new re(a.x,a.y),u.map.depthTexture=new Ot(a.x,a.y,Jt)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=v,this.type===1?(u.map.depthTexture.compareFunction=g?518:515,u.map.depthTexture.minFilter=d,u.map.depthTexture.magFilter=d):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=N,u.map.depthTexture.magFilter=N);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==a.x||u.map.height!==a.y)&&u.map.setSize(a.x,a.y);let _=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,r);let y=u.camera.layers.mask&4294967294?u.camera.layers:r.layers;for(let t=0;t<_;t++){let a=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ka.setFromMatrixPosition(l.matrixWorld),e.position.copy(ka),Aa.copy(e.position),Aa.add(Ea[t]),e.up.copy(Da[t]),e.lookAt(Aa),e.updateMatrixWorld(),n.makeTranslation(-ka.x,-ka.y,-ka.z),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(Oa,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),f.viewport(c)}i=u.getFrustum(t),E(n,r,a,l,y,this.type)}u.isPointLightShadow!==!0&&this.type===3&&w(u,r),u.needsUpdate=!1}C=this.type,S.needsUpdate=!1,e.setRenderTarget(s,l,u)};function w(n,r){let i=t.update(x);g.defines.VSM_SAMPLES!==n.blurSamples&&(g.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new re(a.x,a.y,{format:_e,type:Lt}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),g.uniforms.shadow_pass.value=n.map.depthTexture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,g,x,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,_,x,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=T(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ma(e,t){function n(){let t=!1,n=new r,i=null,a=new r(0,0,0,0);return{setMask:function(n){i!==n&&!t&&(e.colorMask(n,n,n,n),i=n)},setLocked:function(e){t=e},setClear:function(t,r,i,o,s){s===!0&&(t*=o,r*=o,i*=o),n.set(t,r,i,o),a.equals(n)===!1&&(e.clearColor(t,r,i,o),a.copy(n))},reset:function(){t=!1,i=null,a.set(-1,0,0,0)}}}function i(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?B(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=je[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function a(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?B(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let o=new n,s=new i,c=new a,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new L(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),ee=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),ee=P>=1);let I=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new r().fromArray(ne),R=new r().fromArray(re);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),B(e.DEPTH_TEST),s.setFunc(3),pe(!1),U(1),B(e.CULL_FACE),fe(0);function B(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function oe(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function se(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return g!==t&&(e.useProgram(t),g=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let V={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(oe(e.BLEND),_=!1);else if(_===!1&&(B(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:de(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:de(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:de(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:de(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(ue[n],ue[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(V[r],V[i],V[o],V[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function H(t,n){t.side===2?oe(e.CULL_FACE):B(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),o.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function U(t){t===0?oe(e.CULL_FACE):(B(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function me(t){t!==A&&(ee&&e.lineWidth(t),A=t)}function he(t,n,r){t?(B(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(j=n,M=r,s.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function ge(t){t?B(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function _e(t){t===void 0&&(t=e.TEXTURE0+N-1),I!==t&&(e.activeTexture(t),I=t)}function ve(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+N-1:I);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)}function ye(){let t=te[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D(...arguments)}catch(e){de(`WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Se(){try{e.texSubImage2D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Ce(){try{e.texSubImage3D(...arguments)}catch(e){de(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage2D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){de(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){de(`WebGLState:`,e)}}function ke(){try{e.texImage3D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Ae(t){return f[t]===void 0?e.getParameter(t):f[t]}function W(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function Me(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function Ne(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))}function Pe(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function G(t,n,r){let i=u.get(n).get(t);l[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),l[i]=r)}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},I=null,te={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new L(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,ie.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:B,disable:oe,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:H,setFlipSided:pe,setCullFace:U,setLineWidth:me,setPolygonOffset:he,setScissorTest:ge,activeTexture:_e,bindTexture:ve,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:xe,texImage2D:Oe,texImage3D:ke,pixelStorei:W,getParameter:Ae,updateUBOMapping:Pe,uniformBlockBinding:G,texStorage2D:Ee,texStorage3D:De,texSubImage2D:Se,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:Me,viewport:Ne,reset:Fe}}function Na(e,t,n,r,i,a,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new z,f=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):P(`canvas`)}function S(e,t,n){let r=1,i=Fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=y(n,a));let o=t?y(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),b(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&b(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];b(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||b(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?lt:B.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,b(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function F(e){ne(e.target)}function te(e){L(e.target)}function ne(e){e.removeEventListener(`dispose`,F),ee(e),ie(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function L(e){e.removeEventListener(`dispose`,te),ee(e),oe(e)}function re(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?L(t):ne(t))}g.clear(),p.clear()}function ie(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&R(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function R(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],s.memory.textures--}function oe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let se=0;function ce(){se=0}function le(){return se}function ue(e){se=e}function V(){let e=se;return e>=i.maxTextures&&b(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),se+=1,e}function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function H(t,i){let a=r.get(t);if(t.isVideoTexture&&Pe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)b(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)b(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function U(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function me(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let he={[k]:e.REPEAT,[I]:e.CLAMP_TO_EDGE,[x]:e.MIRRORED_REPEAT},ge={[N]:e.NEAREST,[A]:e.NEAREST_MIPMAP_NEAREST,[At]:e.NEAREST_MIPMAP_LINEAR,[d]:e.LINEAR,[dt]:e.LINEAR_MIPMAP_NEAREST,[ae]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&b(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,he[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,he[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,he[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ge[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ge[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),M(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=fe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&R(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=be(n.start,r.width,4),c=be(t.start,r.width,4);n.start<=i+1&&a===c&&be(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Se(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=ye(t,s),d=s.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=B.getPrimaries(B.workingColorSpace),r=s.colorSpace===``?null:B.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let t=S(s.image,!1,i.maxTextureSize);t=G(s,t);let r=a.convert(s.format,s.colorSpace),m=a.convert(s.type),h=E(s.internalFormat,r,m,s.normalized,s.colorSpace,s.isVideoTexture);ve(l,s);let g,_=s.mipmaps,v=s.isVideoTexture!==!0,y=f.__version===void 0||u===!0,x=d.dataReady,T=O(s,t);if(s.isDepthTexture)h=D(s.format===j,s.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(s.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);s.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height),x&&xe(s,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,_[0].width,_[0].height,t.depth);for(let i=0,a=_.length;i<a;i++)if(g=_[i],s.format!==1023){if(r!==null){if(v){if(x){if(s.layerUpdates.size>0){let t=o(g.width,g.height,s.format,s.type);for(let a of s.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],s.format===1023?v?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(s.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,t.width,t.height,t.depth),x){if(s.layerUpdates.size>0){let i=o(t.width,t.height,s.format,s.type);for(let a of s.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(s.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,T,h,t.width,t.height,t.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(s.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<T;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),p.add(s),n.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Fe(_[0]);n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);s.generateMipmaps=!1}else if(v){if(y){let r=Fe(t);n.texStorage2D(e.TEXTURE_2D,T,h,r.width,r.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);C(s)&&s.mipmapsAutoUpdate===!0&&w(l),f.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function Ce(t,o,s){if(o.image.length!==6)return;let c=ye(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=B.getPrimaries(B.workingColorSpace),r=o.colorSpace===``?null:B.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=S(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=G(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=E(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,x=u.__version===void 0||c===!0,T=l.dataReady,k=O(o,h);ve(e.TEXTURE_CUBE_MAP,o);let A;if(o.isDepthTexture){if(v=D(o.format===j,o.type),x){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,v,h.width,h.height);for(let t=0;t<6;t++){A=m[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];o.format===1023?y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(A=o.mipmaps,y&&x){A.length>0&&k++;let t=Fe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<A.length;r++){let i=A[r];y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}C(o)&&o.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function we(t,i,o,s,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=E(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ne(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,Me(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ne(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=E(o.internalFormat,s,l,o.normalized,o.colorSpace);Ne(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?me(i.depthTexture,0):H(i.depthTexture,0);let u=s.__webglTexture,d=Me(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ne(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ne(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function De(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ee(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(i.__webglFramebuffer[0],t,0):Ee(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Te(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Te(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(t,n,i){let a=r.get(t);n!==void 0&&we(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&De(t)}function ke(t){let i=t.texture,o=r.get(t),c=r.get(i);t.addEventListener(`dispose`,te),M(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&Ne(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),c=E(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ve(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)we(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else we(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],s=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ve(c,a),we(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),C(a)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ve(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)we(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else we(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&De(t)}function Ae(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}}let je=[];function W(t){if(t.samples>0){if(Ne(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(je.length=0,je.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&je.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,je))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Me(e){return Math.min(i.maxSamples,e.samples)}function Ne(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Pe(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function G(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(B.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&b(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):de(`WebGLTextures: Unsupported texture color space:`,n)),t}function Fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=V,this.resetTextureUnits=ce,this.getTextureUnits=le,this.setTextureUnits=ue,this.setTexture2D=H,this.setTexture2DArray=pe,this.setTexture3D=U,this.setTextureCube=me,this.rebindTextures=Oe,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ne,this.dispose=re}function Pa(e,t){function n(n,r=``){let i,a=B.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Fa=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ia=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,La=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ce(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new at({vertexShader:Fa,fragmentShader:Ia,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ra=class extends Me{constructor(e,t){super();let n=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new La,_={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new z,E=null,D=null,O=new le;O.viewport=new r;let k=new le;k.viewport=new r;let A=[O,k],M=new Xt,N=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new oe,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new oe,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new oe,C[e]=t),t.getHandSpace()};function P(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){i.removeEventListener(`select`,P),i.removeEventListener(`selectstart`,P),i.removeEventListener(`selectend`,P),i.removeEventListener(`squeeze`,P),i.removeEventListener(`squeezestart`,P),i.removeEventListener(`squeezeend`,P),i.removeEventListener(`end`,F),i.removeEventListener(`inputsourceschange`,I);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}N=null,ee=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(x),p=null,f=null,d=null,i=null,S=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&b(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&b(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(r){if(i=r,i!==null){if(x=e.getRenderTarget(),i.addEventListener(`select`,P),i.addEventListener(`selectstart`,P),i.addEventListener(`selectend`,P),i.addEventListener(`squeeze`,P),i.addEventListener(`squeezestart`,P),i.addEventListener(`squeezeend`,P),i.addEventListener(`end`,F),i.addEventListener(`inputsourceschange`,I),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,r=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?j:v,r=y.stencil?H:Jt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(s),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new re(f.textureWidth,f.textureHeight,{format:Je,type:Ie,depthTexture:new Ot(f.textureWidth,f.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new re(p.framebufferWidth,p.framebufferHeight,{format:Je,type:Ie,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),R.setContext(i),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function I(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),M.near=k.near=O.near=t,M.far=k.far=O.far=n,(N!==M.near||ee!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,ee=M.far),M.layers.mask=e.layers.mask|6,O.layers.mask=M.layers.mask&-5,k.layers.mask=M.layers.mask&-3;let r=e.parent,a=M.cameras;te(M,r);for(let e=0;e<a.length;e++)te(a[e],r);M.projectionMatrix.copy(O.projectionMatrix),M.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,M,r)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ze*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(e){return _[e]};let L=null;function ie(t,a){if(u=a.getViewerPose(l||o),m=a,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let a=!1;t.length!==M.cameras.length&&(M.cameras.length=0,a=!0);for(let n=0;n<t.length;n++){let i=t[n],o=null;if(p!==null)o=p.getViewport(i);else{let t=d.getViewSubImage(f,i);o=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let s=A[n];s===void 0&&(s=new le,s.layers.enable(n),s.viewport=new r,A[n]=s),s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(i.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(o.x,o.y,o.width,o.height),n===0&&(M.matrix.copy(s.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),a===!0&&M.cameras.push(s)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new ce,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,a,l||o)}L&&L(t,a),a.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:a}),m=null}let R=new Ln;R.setAnimationLoop(ie),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},za=new F,Ba=new D;Ba.set(-1,0,0,0,1,0,0,0,1);function Va(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,xe(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(za.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ba),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ha(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?b(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):b(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ua=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wa=null;function Ga(){return Wa===null&&(Wa=new S(Ua,16,16,_e,Lt),Wa.name=`DFG_LUT`,Wa.minFilter=d,Wa.magFilter=d,Wa.wrapS=I,Wa.wrapT=I,Wa.generateMipmaps=!1,Wa.needsUpdate=!0),Wa}var Ka=class{constructor(e={}){let{canvas:t=E(),context:n=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:h=Ie}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=o;let _=h,v=new Set([Tt,we,kt]),y=new Set([Ie,Jt,u,H,me,p]),x=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},T=null,D=null,O=[],k=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,M=!1,N=null,ee=null,P=null,I=null;this._outputColorSpace=zt;let ne=0,ie=0,R=null,z=-1,oe=null,se=new r,ce=new r,le=null,ue=new L(0),V=0,fe=t.width,pe=t.height,U=1,he=null,ge=null,_e=new r(0,0,fe,pe),ve=new r(0,0,fe,pe),ye=!1,be=new Pt,xe=new ot,Se=!1,Ce=!1,Ee=new F,De=new J,Oe=new r,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return R===null?U:1}let W=n;function Me(e,n){return t.getContext(e,n)}let Ne,Pe,G,Fe,K,q,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e;try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,nt,!1),t.addEventListener(`webglcontextrestored`,rt,!1),t.addEventListener(`webglcontextcreationerror`,it,!1),W===null){let t=`webgl2`;if(W=Me(t,e),W===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}et()}catch(e){throw t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),de(`WebGLRenderer: `+e.message),e}function et(){Ne=new fr(W),Ne.init(),Ze=new Pa(W,Ne),Pe=new Kn(W,Ne,e,Ze),G=new Ma(W,Ne),Pe.reversedDepthBuffer&&m&&G.buffers.depth.setReversed(!0),ee=W.createFramebuffer(),P=W.createFramebuffer(),I=W.createFramebuffer(),Fe=new hr(W),K=new fa,q=new Na(W,Ne,G,K,Pe,Ze,Fe),Le=new dr(j),Re=new Rn(W),Qe=new Wn(W,Re),ze=new pr(W,Re,Fe,Qe),Be=new _r(W,ze,Re,Qe,Fe),Je=new gr(W,Pe,q),Ge=new qn(K),Ve=new da(j,Le,Ne,Pe,Qe,Ge),He=new Va(j,K),Ue=new ga,We=new Ca(Ne),qe=new Un(j,Le,G,Be,g,c),Ke=new ja(j,Be,Pe),$e=new Ha(W,Fe,Pe,G),Ye=new Gn(W,Ne,Fe),Xe=new mr(W,Ne,Fe),Fe.programs=Ve.programs,j.capabilities=Pe,j.extensions=Ne,j.properties=K,j.renderLists=Ue,j.shadowMap=Ke,j.state=G,j.info=Fe}_!==1009&&(A=new yr(_,t.width,t.height,s,i,a));let tt=new Ra(j,W);this.xr=tt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(e){e!==void 0&&(U=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){tt.isPresenting?b(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*U),t.height=Math.floor(n*U),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*U,pe*U).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,U=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009)de(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){b(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),G.viewport(se.copy(_e).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),G.scissor(ce.copy(ve).multiplyScalar(je()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){G.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=v.has(t)}if(e){let e=R.texture.type,t=y.has(e),n=qe.getClearColor(),r=qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,W.clearBufferuiv(W.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,W.clearBufferiv(W.COLOR,0,S))}else r|=W.COLOR_BUFFER_BIT}t&&(r|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&W.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),qe.dispose(),Ue.dispose(),We.dispose(),q.dispose(),K.dispose(),Le.dispose(),Be.dispose(),ze.dispose(),Qe.dispose(),$e.dispose(),Ve.dispose(),tt.dispose(),tt.removeEventListener(`sessionstart`,ft),tt.removeEventListener(`sessionend`,pt),mt.stop()};function nt(e){e.preventDefault(),C(`WebGLRenderer: Context Lost.`),M=!0}function rt(){C(`WebGLRenderer: Context Restored.`),M=!1;let e=Fe.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;et(),Fe.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function it(e){de(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function at(e){let t=e.target;t.removeEventListener(`dispose`,at),st(t)}function st(e){ct(e),K.remove(e)}function ct(e){let t=K.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Et(e,t,n,r,i);G.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Qe.setup(i,r,s,n,c);let h,g=Ye;if(c!==null&&(h=Re.get(c),g=Xe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(G.setLineWidth(r.wireframeLinewidth*je()),g.setMode(W.LINES)):g.setMode(W.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),G.setLineWidth(e*je()),i.isLineSegments?g.setMode(W.LINES):i.isLineLoop?g.setMode(W.LINE_LOOP):g.setMode(W.LINE_STRIP)}else i.isPoints?g.setMode(W.POINTS):i.isSprite&&g.setMode(W.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=K.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(W,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function lt(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),Se===!0&&Ge.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xt(e,t,r),e.side=0,e.needsUpdate=!0,xt(e,t,r),e.side=2):xt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),D=We.get(n),D.init(t),k.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights(),N!==null&&N.updateLights(D.state.lightsArray),Ce=this.localClippingEnabled,Se=Ge.init(this.clippingPlanes,Ce),Se===!0&&Ge.setGlobalState(this.clippingPlanes,t),N!==null&&Ke.render(D.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lt(o,n,t,e),r.add(o)}else lt(i,n,t,e),r.add(i)}}),D=k.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=K.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function dt(e){ut&&ut(e)}function ft(){mt.stop()}function pt(){mt.start()}let mt=new Ln;mt.setAnimationLoop(dt),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){ut=e,tt.setAnimationLoop(e),e===null?mt.stop():mt.start()},tt.addEventListener(`sessionstart`,ft),tt.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){de(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;N!==null&&N.renderStart(e,t);let n=tt.enabled===!0&&tt.isPresenting===!0,r=A!==null&&(R===null||n)&&A.begin(j,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(t),t=tt.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,R),D=We.get(e,k.length),D.init(t),D.state.textureUnits=q.getTextureUnits(),k.push(D),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(Ee,te,t.reversedDepth),Ce=this.localClippingEnabled,Se=Ge.init(this.clippingPlanes,Ce),T=Ue.get(e,O.length),T.init(),O.push(T),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,j.sortObjects)}ht(e,t,0,j.sortObjects),T.finish(),N!==null&&N.updateLights(D.state.lightsArray),j.sortObjects===!0&&T.sort(he,ge),Ae=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Ae&&qe.addToRenderList(T,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&Ge.beginShadows();let i=D.state.shadowsArray;if(Ke.render(i,e,t),Se===!0&&Ge.endShadows(),(r&&A.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];_t(n,r,e,a)}Ae&&qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(T,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),Ae&&qe.render(e),gt(T,e,t)}R!==null&&ie===0&&(q.updateMultisampleRenderTarget(R),q.updateRenderTargetMipmap(R)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),Qe.resetDefaultState(),z=-1,oe=null,k.pop(),k.length>0?(D=k[k.length-1],q.setTextureUnits(D.state.textureUnits),Se===!0&&Ge.setGlobalState(j.clippingPlanes,D.state.camera)):D=null,O.pop(),T=O.length>0?O[O.length-1]:null,N!==null&&N.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=Be.update(e),a=e.material;a.visible&&T.push(e,i,a,n,Oe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&T.push(e,i,a,n,Oe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),Se===!0&&Ge.setGlobalState(j.clippingPlanes,n),r&&G.viewport(se.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new re(1,1,{generateMipmaps:!0,type:e?Lt:Ie,minFilter:ae,samples:Math.max(4,Pe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:B.workingColorSpace})}let i=D.state.transmissionRenderTarget[r.id],o=r.viewport||se;i.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(i),j.getClearColor(ue),V=j.getClearAlpha(),V<1&&j.setClearColor(16777215,.5),j.clear(),Ae&&qe.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),Se===!0&&Ge.setGlobalState(j.clippingPlanes,r),vt(e,n,r),q.updateMultisampleRenderTarget(i),q.updateRenderTargetMipmap(i),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(q.updateMultisampleRenderTarget(i),q.updateRenderTargetMipmap(i))}j.setRenderTarget(s,c,l),j.setClearColor(ue,V),d!==void 0&&(r.viewport=d),j.toneMapping=u}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function bt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xt(e,t,n){t.isScene!==!0&&(t=ke);let r=K.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,at),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=Ve.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,j),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),wt(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bt(D.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function St(e,t,n,r,i){let a=K.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Oi.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=K.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t,n,r,i){t.isScene!==!0&&(t=ke),q.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?j.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:B.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=K.get(r),y=D.state.lights;if(Se===!0&&(Ce===!0||e!==oe)){let t=e===oe&&r.id===z;Ge.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ge.numPlanes||v.numIntersection!==Ge.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bt(D.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?St(r,t,i,s,h):xt(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,S,v));let C=!1,T=!1,E=!1,O=S.getUniforms(),k=v.uniforms;if(G.useProgram(S.program)&&(C=!0,T=!0,E=!0),r.id!==z&&(z=r.id,T=!0),C||oe!==e){G.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(W,`projectionMatrix`,e.projectionMatrix),O.setValue(W,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(W,De.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&O.setValue(W,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(W,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,T=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(W,`sunShadowMap`,y.state.sunShadowMap,q),y.state.directionalShadowMap.length>0&&O.setValue(W,`directionalShadowMap`,y.state.directionalShadowMap,q),y.state.spotShadowMap.length>0&&O.setValue(W,`spotShadowMap`,y.state.spotShadowMap,q),y.state.pointShadowMap.length>0&&O.setValue(W,`pointShadowMap`,y.state.pointShadowMap,q)),i.isSkinnedMesh){O.setOptional(W,i,`bindMatrix`),O.setOptional(W,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(W,`boneTexture`,e.boneTexture,q))}i.isBatchedMesh&&(O.setOptional(W,i,`batchingTexture`),O.setValue(W,`batchingTexture`,i._matricesTexture,q),O.setOptional(W,i,`batchingIdTexture`),O.setValue(W,`batchingIdTexture`,i._indirectTexture,q),O.setOptional(W,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(W,`batchingColorTexture`,i._colorsTexture,q));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Je.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(W,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=Ga()),T){if(O.setValue(W,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&Dt(k,E),a&&r.fog===!0&&He.refreshFogUniforms(k,a),He.refreshMaterialUniforms(k,r,U,pe,D.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of D.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}Oi.upload(W,Ct(v),k,q)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Oi.upload(W,Ct(v),k,q),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(W,`center`,i.center),O.setValue(W,`modelViewMatrix`,i.modelViewMatrix),O.setValue(W,`normalMatrix`,i.normalMatrix),O.setValue(W,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];$e.update(n,S),$e.bind(n,S)}}return S}function Dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=K.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),K.get(e.texture).__webglTexture=t,K.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=K.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,ne=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=K.get(e);if(o.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(W.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,G.viewport(se),G.scissor(ce),G.setScissorTest(le),z=-1;return}if(o.__webglFramebuffer===void 0)q.setupRenderTarget(e);else if(o.__hasExternalTextures)q.rebindTextures(e,K.get(e.texture).__webglTexture,K.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&K.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);q.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=K.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&q.useMultisampledRTT(e)===!1?K.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(_e).multiplyScalar(U).floor(),ce.copy(ve).multiplyScalar(U).floor(),le=ye;if(n!==0&&(r=ee),G.bindFramebuffer(W.FRAMEBUFFER,r)&&G.drawBuffers(e,r),G.viewport(se),G.scissor(ce),G.setScissorTest(le),i){let r=K.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=K.get(e.textures[t]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=K.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,t.__webglTexture,n)}z=-1};function At(e){let t=K.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){de(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){G.bindFramebuffer(W.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let u=At(o);if(u.__formatReadable===!1){de(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){de(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&W.readPixels(t,n,r,i,Ze.convert(c),Ze.convert(l),a)}finally{let e=R===null?null:K.get(R).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){G.bindFramebuffer(W.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let d=At(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.bufferData(W.PIXEL_PACK_BUFFER,a.byteLength,W.STREAM_READ),W.readPixels(t,n,r,i,Ze.convert(l),Ze.convert(u),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let p=R===null?null:K.get(R).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,p);let m=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Te(W,m,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,a),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(f),W.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;q.setTexture2D(e,0),W.copyTexSubImage2D(W.TEXTURE_2D,n,0,0,o,s,i,a),G.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ze.convert(t.format),_=Ze.convert(t.type),v;t.isData3DTexture?(q.setTexture3D(t,0),v=W.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(q.setTexture2DArray(t,0),v=W.TEXTURE_2D_ARRAY):(q.setTexture2D(t,0),v=W.TEXTURE_2D),G.activeTexture(W.TEXTURE0),G.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,t.flipY),G.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),G.pixelStorei(W.UNPACK_ALIGNMENT,t.unpackAlignment);let y=G.getParameter(W.UNPACK_ROW_LENGTH),b=G.getParameter(W.UNPACK_IMAGE_HEIGHT),x=G.getParameter(W.UNPACK_SKIP_PIXELS),S=G.getParameter(W.UNPACK_SKIP_ROWS),C=G.getParameter(W.UNPACK_SKIP_IMAGES);G.pixelStorei(W.UNPACK_ROW_LENGTH,h.width),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,h.height),G.pixelStorei(W.UNPACK_SKIP_PIXELS,l),G.pixelStorei(W.UNPACK_SKIP_ROWS,u),G.pixelStorei(W.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=K.get(e),r=K.get(t),h=K.get(n.__renderTarget),g=K.get(r.__renderTarget);G.bindFramebuffer(W.READ_FRAMEBUFFER,h.__webglFramebuffer),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,K.get(e).__webglTexture,i,d+n),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,K.get(t).__webglTexture,a,m+n)),W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.DEPTH_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||K.has(e)){let n=K.get(e),r=K.get(t);G.bindFramebuffer(W.READ_FRAMEBUFFER,P),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,I);for(let e=0;e<c;e++)w?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,n.__webglTexture,i),T?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,r.__webglTexture,a),i===0?T?W.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):W.copyTexSubImage2D(v,a,f,p,l,u,o,s):W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.COLOR_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?W.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h);G.pixelStorei(W.UNPACK_ROW_LENGTH,y),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,b),G.pixelStorei(W.UNPACK_SKIP_PIXELS,x),G.pixelStorei(W.UNPACK_SKIP_ROWS,S),G.pixelStorei(W.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&W.generateMipmap(v),G.unbindTexture()},this.initRenderTarget=function(e){K.get(e).__webglFramebuffer===void 0&&q.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?q.setTextureCube(e,0):e.isData3DTexture?q.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?q.setTexture2DArray(e,0):q.setTexture2D(e,0),G.unbindTexture()},this.resetState=function(){ne=0,ie=0,R=null,G.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return te}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=B._getDrawingBufferColorSpace(e),t.unpackColorSpace=B._getUnpackColorSpace()}};function qa(){let e=new URLSearchParams(location.search);return{coarsePointer:matchMedia(`(pointer: coarse)`).matches,cores:navigator.hardwareConcurrency||4,reducedMotion:matchMedia(`(prefers-reduced-motion: reduce)`).matches,params:e,debug:e.has(`debug`)}}var Ja=class{phase=`run`;screen=`boot`;opening=6;owed=!1;get frozen(){return this.phase!==`run`}get draws(){return this.phase===`run`||this.phase===`back`||this.phase===`wait`}update(e){this.opening=e.settled||!e.tall?0:Math.max(0,this.opening-1);let t=this.phase===`hold`||this.phase===`turned`;e.tall?(t||(this.phase=`hold`),e.settled&&this.phase===`hold`&&(this.phase=`turned`,e.seen&&(this.owed=!0)),this.screen=this.opening>0?`boot`:e.turnable?e.begun?`resume`:`start`:`narrow`):(this.screen===`boot`&&(this.screen=`hidden`),(!t||e.settled)&&(e.lost?(this.phase=`lost`,e.seen&&(this.owed=!0),this.screen=`hidden`):((t||this.phase===`lost`)&&(this.phase=`back`),this.phase===`back`&&!e.ready&&this.done(),this.phase===`wait`&&!e.live&&this.done())))}drawn(e){this.phase===`back`&&(this.screen=`hidden`,this.owed&&e?this.phase=`wait`:this.done())}tap(){this.phase===`wait`&&this.done()}done(){this.phase=`run`,this.screen=`hidden`,this.owed=!1}},Ya=class{d;turn=new Ja;ready=!1;byHand=!1;lost=!1;seen=!1;clock=0;applied=-1;constructor(e){this.d=e,e.screen.now.portrait||(this.applied=e.screen.now.version),e.canvas(!1),e.screen.onTall=()=>this.look(),this.look()}setLost(e){this.lost=e,e?this.d.canvas(!1):this.d.repaint(),this.look()}proceed(){this.turn.tap(),this.tell()}tick(e,t){let{d:n,turn:r}=this;n.screen.frame();let i=n.screen.now,a=!1;!i.portrait&&i.version!==this.applied&&(this.applied=i.version,n.apply(i),a=!0),this.look(),this.ready&&r.draws&&(r.phase===`back`?(n.repaint(),this.draw(0,0),r.drawn(n.live()),this.tell()):r.phase===`wait`?a?this.draw(0,0):n.rest(t):this.byHand?a&&this.draw(0,0):(this.clock+=e,this.draw(e,t)))}step(e,t,n){this.ready&&!this.turn.frozen&&(this.clock=t,this.draw(e,n))}draw(e,t){this.d.frame(e,this.clock,t),this.d.canvas(!0),this.seen=!0}look(){let{screen:e,live:t,begun:n}=this.d;this.turn.update({tall:e.tall,settled:!e.settling,turnable:e.turnable,lost:this.lost,ready:this.ready,seen:this.seen,live:t(),begun:n()}),this.tell()}tell(){let{turn:e,d:t}=this;t.show(e.screen),t.state(e.phase===`run`?`run`:e.phase===`wait`?`ask`:`off`)}},Xa={"moscow-autumn":148e5,"moscow-winter":1745e4,newyork:1555e4,change:75e5},Za=class{expected;whole=new Map;partial=new Map;best=0;constructor(e){this.expected=e}part(e,t){!this.whole.has(e)&&t>(this.partial.get(e)??0)&&this.partial.set(e,t)}done(e,t){this.whole.set(e,Math.max(t,this.partial.get(e)??0)),this.partial.delete(e)}get bytes(){let e=0;for(let t of this.whole.values())e+=t;for(let t of this.partial.values())e+=t;return e}get share(){let e=this.expected>0?this.bytes/this.expected:0;return this.best=Math.max(this.best,Math.min(.98,Number.isFinite(e)?e:0))}};function Qa(t,n){let r=new Za(Xa[t]),i=t===`change`?performance.now():0,a=!1,o=()=>a||n(r.share),s=e=>new URL(e,document.baseURI).href,c=null;try{c=new PerformanceObserver(e=>{for(let t of e.getEntries())t.startTime<i||t.initiatorType===`script`||t.initiatorType===`link`||t.name.startsWith(`blob:`)||r.done(t.name,t.decodedBodySize||t.encodedBodySize||0);o()}),c.observe({type:`resource`,buffered:!0})}catch{}let l=Ce.itemStart,u=Ce,d=new Set;return u.itemStart=t=>{l(t),t.endsWith(`.glb`)&&!d.has(t)&&(d.add(t),queueMicrotask(()=>{let n=new e(u);n.setResponseType(`arraybuffer`),n.load(t,()=>{},e=>(r.part(s(t),e.loaded),o()),()=>{})}))},()=>{a=!0,c?.disconnect(),u.itemStart=l}}function $a(e,t){let n=performance.now(),r=0,i=0,a=t=>{i=requestAnimationFrame(a);let o=Math.max(0,(t-n)/1e3);n=Math.max(n,t);let s=Math.min(Math.max(o,0),.1);r+=s,e(s,r,o)};return document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&(n=performance.now(),t?.())}),i=requestAnimationFrame(a),()=>cancelAnimationFrame(i)}var eo=`sf.settings`,to=e=>e.replace(/^sf\./,``).replace(/\.v\d+$/,``);function no(e){if(!e||typeof e!=`object`)return{};let{v:t,set:n}=e;return typeof t!=`number`||t>1||!n||typeof n!=`object`||Array.isArray(n)?{}:{...n}}function ro(){try{return no(JSON.parse(localStorage.getItem(eo)??`null`))}catch{return{}}}function io(e){try{let t=localStorage.getItem(e);if(t===null)return;try{let e=JSON.parse(t);return e&&typeof e==`object`?e:t}catch{return t}}catch{return}}function ao(e,t){let n=ro(),r=to(e);return t(r in n?n[r]:io(e))}function oo(e,t){try{let n=ro();n[to(e)]=t,localStorage.setItem(eo,JSON.stringify({v:1,set:n}))}catch{}}function so(e,t,n){return ao(e,e=>t.includes(e)?e:n)}var co=(e,t)=>oo(e,t),lo=(e,t)=>e.w===t.w&&e.h===t.h&&e.dpr===t.dpr&&e.safe.l===t.safe.l&&e.safe.t===t.safe.t&&e.safe.r===t.safe.r&&e.safe.b===t.safe.b,uo=class{value=null;open=!0;last=null;run=0;spent=0;hint(){this.open||(this.spent=0),this.open=!0,this.run=0}feed(e){if(!this.open){if(this.value&&lo(this.value,e))return!1;this.hint()}return this.run=this.last&&lo(this.last,e)?this.run+1:1,this.last=e,this.spent++,!(e.w>0&&e.h>0)||this.run<(e.agree?3:10)&&this.spent<40||(this.open=!1,this.spent=0,this.value&&lo(this.value,e))?!1:(this.value=e,!0)}};function fo(e,t,n){return e?t<n:t*1.05<n}function po(e,t,n,r){let i=Math.min(n.w,n.h),a=n.w*n.h;return!r||!(a>0)?!1:e*t>=(i<600?.5:.7)*a&&Math.min(e,t)>=.85*i}var mo=class{root;now;tall;turnable=!0;onTall=null;settler=new uo;ends;idle=0;constructor(e){this.root=e,this.ends=[e.children[0],e.children[1]];let t=this.read();t.w>0&&t.h>0&&(this.settler.value=t),this.tall=fo(!1,t.w,t.h),this.turnable=this.helps(t),this.now=this.snap(t,0);let n=()=>{this.settler.hint(),this.sense(this.read())};if(typeof ResizeObserver<`u`){let t=new ResizeObserver(n);for(let n of[e,...this.ends])t.observe(n)}for(let e of[`resize`,`orientationchange`,`pageshow`])window.addEventListener(e,n);window.visualViewport?.addEventListener(`resize`,n),document.addEventListener(`visibilitychange`,()=>document.visibilityState===`visible`&&n())}get settling(){return this.settler.open}frame(){if(!this.settler.open&&window.devicePixelRatio===this.now.dpr&&++this.idle<90)return!1;this.idle=0;let e=this.read(),t=this.settler.feed(e);return this.sense(e),t&&(this.now=this.snap(e,this.now.version+1)),t}sense(e){if(!(e.w>0&&e.h>0))return;let t=this.tall;this.tall=fo(t,e.w,e.h),this.turnable=this.helps(e),this.tall&&!t&&this.onTall?.()}read(){let{width:e,height:t}=this.root.getBoundingClientRect(),[n,r]=this.ends,i=Math.ceil(e-.01),a=Math.ceil(t-.01),o=window.visualViewport,s=(e,t)=>Math.abs(e-t)<=2,c=!!o&&Math.abs(o.scale-1)>.01||s(window.innerWidth,i)&&s(window.innerHeight,a)&&(!o||s(o.width,i)&&s(o.height,a));return{w:i,h:a,dpr:window.devicePixelRatio||1,safe:{l:n.offsetWidth,t:n.offsetHeight,r:r.offsetWidth,b:r.offsetHeight},agree:c}}get device(){return{w:window.screen.width,h:window.screen.height}}helps(e){return po(e.w,e.h,this.device,navigator.maxTouchPoints>0)}snap(e,t){let{w:n,h:r,dpr:i,safe:a}=e;return{w:n,h:r,dpr:i,safe:a,portrait:this.tall,turnable:this.turnable,tablet:Math.min(n,r)>=600,device:this.device,version:t}}};function ho(e){if(!e.portrait)return e;let{t,b:n}=e.safe;return{...e,w:Math.max(e.w,e.h),h:Math.min(e.w,e.h),safe:{l:Math.max(t,n),r:Math.max(t,n),t:0,b:0},portrait:!1}}function go(e,t){let n=document.documentElement;e.style.width=`${t.w}px`,e.style.height=`${t.h}px`,n.style.setProperty(`--safe-left`,`${t.safe.l}px`),n.style.setProperty(`--safe-top`,`${t.safe.t}px`),n.style.setProperty(`--safe-right`,`${t.safe.r}px`),n.style.setProperty(`--safe-bottom`,`${t.safe.b}px`),n.classList.toggle(`tablet`,t.tablet),(window.scrollX||window.scrollY)&&window.scrollTo(0,0)}var _o=10,vo=1.27,yo=8,bo=11;function xo(e,t,n){if(!(e>yo)||!(n>0))return 1;let r=rn.radius*2/(2*Math.tan(t*Math.PI/360)*e)*n;return 1+(_.clamp(_o/r,1,vo)-1)*_.smoothstep(e,yo,bo)}var So=class{ball;lift=0;constructor(e){this.ball=e}show(e,t,n){let r=this.ball(),i=n?1:xo(e.position.distanceTo(r.position),e.fov,t);this.lift=rn.radius*(i-1),r.scale.setScalar(i),r.position.y+=this.lift}hide(){let e=this.ball();e.position.y-=this.lift,e.scale.setScalar(1),this.lift=0}},Co=`sf.level.v1`,wo=()=>ao(Co,e=>e===`normal`||e===`hard`?e:`easy`),To=e=>oo(Co,e);function Eo(e,t){e.aspect=t,e.updateProjectionMatrix()}function Do(e,t,n=40,r=62,i=78){let a=_.radToDeg(2*Math.atan(Math.tan(_.degToRad(r)/2)/t));e.aspect=t,e.fov=Math.min(i,Math.max(n,a)),e.updateProjectionMatrix()}var Oo=class{reducedMotion;camera=new le(40,1,.1,400);center=new J(0,1.2,-5);radius=22;height=8.5;swayAmount=.22;yaw=0;time=0;yawVelocity=0;pitchOffset=0;idle=10;dragging=!1;lastX=0;lastY=0;constructor(e,t){this.reducedMotion=t,e.addEventListener(`pointerdown`,t=>{this.dragging=!0,this.lastX=t.clientX,this.lastY=t.clientY,e.setPointerCapture(t.pointerId)}),e.addEventListener(`pointermove`,e=>{if(!this.dragging)return;let t=e.clientX-this.lastX,n=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY,this.yaw-=t*.006,this.yawVelocity=-t*.006*60,this.pitchOffset=_.clamp(this.pitchOffset+n*.02,-4,6),this.idle=0});let n=()=>this.dragging=!1;e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n)}fixed=null;setFixed(e,t){this.fixed={pos:e,target:t}}resize(e,t){Do(this.camera,e/t)}update(e){if(this.fixed){this.camera.position.copy(this.fixed.pos),this.camera.lookAt(this.fixed.target);return}this.dragging||(this.idle+=e,this.yaw+=this.yawVelocity*e,this.yawVelocity*=Math.exp(-e*3),this.idle>3&&!this.reducedMotion&&(this.time+=e*Math.min(1,(this.idle-3)/2)));let t=this.yaw+Math.sin(this.time*.16)*this.swayAmount,n=this.height+this.pitchOffset;this.camera.position.set(this.center.x+Math.sin(t)*this.radius,Math.max(1.2,n),this.center.z+Math.cos(t)*this.radius),this.camera.lookAt(this.center)}},ko={_:`Где что стоит в осеннем дворе. Общий источник для игры (plan.ts) и для сборки в Blender (tools/world/). Поменяли — пересоберите мир: tools/world/README.md. Метры; x — поперёк поля, z — вдоль; ry — поворот вокруг вертикали.`,houses:[{id:`main`,kind:`silicate`,facing:`px`,face:-27,from:-35,to:29,depth:12,floors:5,porches:[5,-11,21,-27],seed:11},{id:`far`,kind:`silicate`,facing:`pz`,face:-34,from:-19,to:13,depth:12,floors:5,porches:[5,-11],seed:23},{id:`red`,kind:`red`,facing:`nz`,face:34,from:-20,to:14,depth:12,floors:5,porches:[6],arch:-5,seed:37}],trees:[{x:-14.1,z:-20.5,kind:0,h:16.5,ry:.3},{x:-13.9,z:-10.6,kind:1,h:17.5,ry:2.1},{x:-14.4,z:-3.4,kind:2,h:15,ry:4},{x:-14,z:7.4,kind:0,h:11,ry:1.2},{x:-14.2,z:17.6,kind:1,h:8.5,ry:5.2},{x:-25,z:-17.4,kind:2,h:12,ry:.8},{x:-25.2,z:13.4,kind:2,h:11,ry:2.9},{x:-20.5,z:-31.5,kind:0,h:15,ry:3.5},{x:-3.3,z:-21.4,kind:1,h:17,ry:.4},{x:8.3,z:-21.2,kind:0,h:16.5,ry:2.6},{x:14.2,z:-23.5,kind:2,h:14,ry:1.7},{x:-10.2,z:-31.8,kind:2,h:11.5,ry:5},{x:-9.2,z:22.3,kind:3,h:14,ry:0},{x:-8,z:23.4,kind:4,h:15,ry:1.1},{x:7.6,z:22.6,kind:3,h:14.5,ry:2.4},{x:9.6,z:23.6,kind:4,h:13,ry:3.9},{x:-20.5,z:31.2,kind:1,h:15,ry:4.4},{x:28.6,z:-15,kind:0,h:14,ry:.9},{x:28.8,z:12,kind:1,h:14.5,ry:3.1},{x:28.7,z:-26,kind:1,h:15,ry:2.2},{x:28.5,z:26,kind:0,h:15.5,ry:5}],bushes:[[-25.6,-3.2],[-25.7,-1.4],[-25.5,9.2],[-25.6,11],[-25.6,16.6],[-25.5,-7.2],[-25.7,-21.5],[-6.8,-32.6],[-1.5,-32.7],[1.4,-32.5],[9.4,-32.6],[13.2,13.5],[13.1,-13.8],[13.4,4.2],[-13.4,2.8],[-13.6,-15.4],[-13.5,14.2]],lamps:[{x:-24.4,z:12.2,face:[1,0],h:6.2,power:1},{x:-24.4,z:-14.2,face:[1,0],h:6.2,power:.8},{x:9.8,z:-30.2,face:[0,1],h:6.2,power:1},{x:-15.2,z:27,face:[.7,.7],h:6.2,power:1},{x:26.4,z:-4,face:[-1,0],h:7.4,power:1},{x:26.4,z:27,face:[-1,0],h:7.4,power:1},{x:26.4,z:-34,face:[-1,0],h:7.4,power:1}],cars:[{kind:`sedan`,x:-17,z:-15.4,ry:.02,paint:`#1d2a3d`},{kind:`sedan2`,x:-16.9,z:-8.6,ry:3.16,paint:`#8f959b`},{kind:`hatch`,x:-17,z:-2,ry:.03,paint:`#23262b`},{kind:`sedan`,x:-16.9,z:11.4,ry:3.12,paint:`#2c3b52`},{kind:`sedan2`,x:-17,z:17.4,ry:-.02,paint:`#5d1f22`},{kind:`hatch`,x:-21.4,z:-4.6,ry:3.15,paint:`#b9bbb8`},{kind:`sedan`,x:-21.4,z:-21.4,ry:3.13,paint:`#2a2d31`},{kind:`sedan2`,x:-21.5,z:9.6,ry:0,paint:`#1e2226`},{kind:`hatch`,x:-21.4,z:23.6,ry:.03,paint:`#33506b`},{kind:`sedan2`,x:-8.2,z:-23.6,ry:1.58,paint:`#a7abae`},{kind:`sedan`,x:-13.6,z:-23.7,ry:1.55,paint:`#1f2733`},{kind:`hatch`,x:1.6,z:-27.6,ry:-1.57,paint:`#22262c`},{kind:`sedan`,x:11.4,z:-26.8,ry:1.6,paint:`#3a4046`},{kind:`van`,x:5.6,z:25.2,ry:1.57,paint:`#c9c9c4`},{kind:`sedan2`,x:.4,z:25,ry:-1.56,paint:`#23303f`},{kind:`hatch`,x:-11.6,z:30,ry:1.55,paint:`#6a6d70`},{kind:`sedan`,x:17.9,z:-21,ry:0,paint:`#8b8f93`},{kind:`hatch`,x:24.2,z:-9,ry:3.14,paint:`#28313c`},{kind:`sedan2`,x:24.2,z:3,ry:3.14,paint:`#24272b`},{kind:`van`,x:24.1,z:17.5,ry:3.14,paint:`#6f7b85`},{kind:`sedan`,x:17.9,z:27,ry:0,paint:`#4c2023`}],benches:[{x:-12.1,z:11.6,ry:1.5708,bags:!0},{x:6.6,z:-18.9,ry:0,bags:!0},{x:-25.3,z:7.6,ry:1.5708,bags:!1},{x:-25.3,z:2.4,ry:1.5708,bags:!1}],people:[{x:-10.75,z:-9.1,ry:1.62,idle:`lean`},{x:-10.78,z:-8.2,ry:1.45,idle:`lean`},{x:-10.85,z:-2.7,ry:1.55,idle:`wait`},{x:-10.75,z:-1.8,ry:1.68,idle:`lean`},{x:-10.8,z:2.9,ry:1.5,idle:`wait`},{x:-10.76,z:3.75,ry:1.7,idle:`lean`},{x:-10.8,z:7.4,ry:1.55,idle:`idle`},{x:-7.6,z:-17.75,ry:.1,idle:`lean`},{x:-6.8,z:-17.8,ry:-.1,idle:`wait`},{x:-3,z:-17.76,ry:.05,idle:`lean`},{x:3.6,z:-17.75,ry:-.05,idle:`lean`},{x:4.5,z:-17.85,ry:-.2,idle:`idle`},{x:-12.1,z:11.2,ry:1.55,idle:`sit`},{x:6.3,z:-18.9,ry:0,idle:`sit`}]},Ao={_:`Зимний двор: дома, деревья, фонари и скамейки — те же, что осенью (moscow-autumn/plan.json); здесь только то, что изменилось за месяцы. Читают игра (plan.ts) и сборка (tools/world/winter/). snow: full — под сугробом, half — стёкла смели, dust — припорошило.`,fir:{x:-14.3,z:.7,h:5.2},snowman:{x:-11.75,z:-5.5,ry:1.35},cars:[{kind:`sedan`,x:-17,z:-15.4,ry:.02,paint:`#1d2a3d`,snow:`full`},{kind:`sedan2`,x:-16.9,z:-8.6,ry:3.16,paint:`#8f959b`,snow:`half`},{kind:`hatch`,x:-17,z:-2,ry:.03,paint:`#7d2226`,snow:`dust`},{kind:`sedan`,x:-16.9,z:11.4,ry:3.12,paint:`#2c3b52`,snow:`full`},{kind:`sedan2`,x:-17,z:17.4,ry:-.02,paint:`#5d1f22`,snow:`half`},{kind:`hatch`,x:-21.4,z:-4.6,ry:3.15,paint:`#a9adab`,snow:`dust`},{kind:`sedan`,x:-21.4,z:-21.4,ry:3.13,paint:`#2a2d31`,snow:`full`},{kind:`sedan2`,x:-21.5,z:9.6,ry:0,paint:`#24405c`,snow:`full`},{kind:`hatch`,x:-21.4,z:23.6,ry:.03,paint:`#33506b`,snow:`half`},{kind:`sedan2`,x:-8.2,z:-23.6,ry:1.58,paint:`#a7abae`,snow:`full`},{kind:`sedan`,x:-13.6,z:-23.7,ry:1.55,paint:`#1f2733`,snow:`half`},{kind:`hatch`,x:1.6,z:-27.6,ry:-1.57,paint:`#8a5a2a`,snow:`dust`},{kind:`sedan`,x:11.4,z:-26.8,ry:1.6,paint:`#3a4046`,snow:`full`},{kind:`van`,x:5.6,z:25.2,ry:1.57,paint:`#73878f`,snow:`dust`},{kind:`sedan2`,x:.4,z:25,ry:-1.56,paint:`#23303f`,snow:`full`},{kind:`hatch`,x:-11.6,z:30,ry:1.55,paint:`#6a6d70`,snow:`full`},{kind:`sedan`,x:17.9,z:-21,ry:0,paint:`#8b8f93`,snow:`half`},{kind:`hatch`,x:24.2,z:-9,ry:3.14,paint:`#2d4f3c`,snow:`dust`},{kind:`sedan2`,x:24.2,z:3,ry:3.14,paint:`#24272b`,snow:`full`},{kind:`van`,x:24.1,z:17.5,ry:3.14,paint:`#6f7b85`,snow:`half`},{kind:`sedan`,x:17.9,z:27,ry:0,paint:`#4c2023`,snow:`full`}],people:[{x:-10.75,z:-9.1,ry:1.62,idle:`lean`},{x:-10.78,z:-8.2,ry:1.45,idle:`lean`},{x:-10.85,z:-2.7,ry:1.55,idle:`wait`},{x:-10.75,z:-1.8,ry:1.68,idle:`lean`},{x:-10.8,z:2.9,ry:1.5,idle:`wait`},{x:-10.76,z:3.75,ry:1.7,idle:`lean`},{x:-10.8,z:7.4,ry:1.55,idle:`idle`},{x:-7.6,z:-17.75,ry:.1,idle:`lean`},{x:-6.8,z:-17.8,ry:-.1,idle:`wait`},{x:-3,z:-17.76,ry:.05,idle:`lean`},{x:3.6,z:-17.75,ry:-.05,idle:`lean`},{x:4.5,z:-17.85,ry:-.2,idle:`idle`},{x:-12.1,z:11.2,ry:1.55,idle:`sit`},{x:6.3,z:-18.9,ry:0,idle:`sit`}]},jo={_:`Где что стоит в Нью-Йорке. Общий источник для игры (plan.ts) и для сборки в Blender (tools/world/newyork/). Поменяли — пересоберите мир: tools/world/newyork/README.md. Метры; x — поперёк поля, z — вдоль; ry — поворот вокруг вертикали. Все названия выдуманы.`,sun:[.62,.52,.58],blocks:[[-14.5,-20,14.5,20],[-60,-17.4,-23.5,12],[-60,17,-23.5,60],[-60,-62,-23.5,-31],[-14.5,-62,60,-31],[-14.5,31,60,62],[23.5,-20,60,20]],houses:[{id:`w5`,side:`w`,kind:`shop`,facing:`px`,face:-27,from:-17.4,to:-8,depth:12,floors:6,seed:11,brick:`#8f6244`,sat:.5,trim:`#a99a80`,style:`arch`,cornice:`#2f4a42`,frame:`#22302c`,escape:[0,1],belts:[1,4],shop:{room:1,sign:1,door:-1,paint:`#1d4a34`,awning:1,neon:[[0,.2]]}},{id:`w4`,side:`w`,kind:`stoop`,facing:`px`,face:-27,from:-8,to:1,depth:12,floors:5,seed:24,brick:`#6b4334`,sat:.35,trim:`#7d5a48`,style:`hood`,cornice:`#4a2f26`,frame:`#17181a`,doors:[-2.2,2.3],stone:`#6d4c3d`,belts:[1],lit:.5},{id:`w3`,side:`w`,kind:`shop`,facing:`px`,face:-27,from:1,to:10,depth:12,floors:5,seed:37,brick:`#7f3a2c`,sat:.55,trim:`#b3a68e`,style:`key`,cornice:`#6d6a5c`,frame:`#e0dccd`,escape:[2,3],belts:[1,2],quoins:!0,lit:.46,shop:{room:0,sign:0,door:1,paint:`#5c1712`,awning:0,neon:[[1,.16],[0,.44]]}},{id:`w3s`,side:`w`,kind:`side`,facing:`pz`,face:10,from:-39,to:-27,depth:9,floors:5,seed:41,brick:`#7f3a2c`,sat:.55,trim:`#b3a68e`,cornice:`#6d6a5c`,frame:`#e0dccd`,lit:.4,part:!0,corner:{end:1,room:0,paint:`#5c1712`},posters:-4.5},{id:`w2`,side:`w`,kind:`shop`,facing:`px`,face:-27,from:19,to:28,depth:12,floors:6,seed:58,brick:`#74402f`,sat:.6,trim:`#9d9482`,style:`flat`,cornice:`#33302b`,frame:`#1d2124`,escape:[1,2],belts:[1,5],shop:{room:4,sign:4,door:-1,paint:`#1f2a2c`,neon:[[2,.8]]}},{id:`w2s`,side:`w`,kind:`side`,facing:`nz`,face:19,from:-39,to:-27,depth:9,floors:6,seed:63,brick:`#74402f`,sat:.6,trim:`#9d9482`,cornice:`#33302b`,frame:`#1d2124`,lit:.42,part:!0,escape:[2,3],corner:{end:-1,room:4,paint:`#1f2a2c`},posters:-1.4,tags:[[4.4,0,2.2]]},{id:`w1`,side:`w`,kind:`shop`,facing:`px`,face:-27,from:28,to:38,depth:12,floors:5,seed:71,brick:`#9a5a40`,sat:.6,trim:`#a89a82`,style:`arch`,cornice:`#4c4a40`,frame:`#d8d2c0`,belts:[1],shop:{room:3,sign:3,door:1,paint:`#1c4055`}},{id:`w5s`,side:`w`,kind:`side`,facing:`nz`,face:-17.4,from:-39,to:-27,depth:9,floors:6,seed:77,brick:`#8f6244`,sat:.5,trim:`#a99a80`,cornice:`#2f4a42`,frame:`#22302c`,lit:.42,part:!0,escape:[3,4],corner:{end:-1,room:1,paint:`#1d4a34`},tags:[[2.6,3,2.4]]},{id:`w6`,side:`n`,kind:`shop`,facing:`px`,face:-27,from:-46,to:-33.5,depth:14,floors:6,seed:83,brick:`#7a3a2c`,sat:.65,trim:`#a2937c`,style:`flat`,cornice:`#3a3f3c`,frame:`#24282a`,escape:[1,2],shop:{room:5,sign:5,door:-1,paint:`#2b2540`}},{id:`w6s`,side:`n`,kind:`side`,facing:`pz`,face:-33.5,from:-41,to:-27,depth:9,floors:6,seed:87,brick:`#7a3a2c`,sat:.65,trim:`#a2937c`,cornice:`#3a3f3c`,frame:`#24282a`,part:!0,lit:.45,tags:[[-2,1,2.6]],posters:1.2},{id:`w7`,side:`n`,kind:`plain`,facing:`px`,face:-27,from:-61,to:-46,depth:14,floors:7,seed:91,brick:`#86604a`,sat:.5,trim:`#9d9482`,cornice:`#3b3a34`,lod:1},{id:`x1`,side:`w`,kind:`plain`,facing:`nz`,face:19,from:-57,to:-39,depth:12,floors:5,seed:95,brick:`#8a6a50`,sat:.4,trim:`#9d9482`,cornice:`#3b3a34`,lod:1},{id:`x2`,side:`w`,kind:`plain`,facing:`pz`,face:10,from:-57,to:-39,depth:12,floors:6,seed:99,brick:`#6a3226`,sat:.6,trim:`#9d9482`,cornice:`#3b3a34`,lod:1},{id:`n1`,side:`n`,kind:`factory`,facing:`pz`,face:-34,from:-12,to:3.6,depth:13,floors:3,top:13.6,seed:103,brick:`#7c4334`,sat:.55,trim:`#94897a`,cornice:`#5a4a40`,frame:`#26302f`},{id:`n2`,side:`n`,kind:`garage`,facing:`pz`,face:-34,from:3.6,to:13.4,depth:13,floors:1,top:5.3,seed:107,brick:`#8d7a62`,sat:.3,trim:`#a39a88`,cornice:`#4b5a52`,shop:{room:6,sign:6,paint:`#2f5a44`,awning:1}},{id:`n3`,side:`n`,kind:`stoop`,facing:`pz`,face:-34,from:13.4,to:24,depth:13,floors:6,seed:111,brick:`#8c4030`,sat:.7,trim:`#ab9c84`,style:`arch`,cornice:`#2f3f4a`,frame:`#1d2124`,doors:[0],stone:`#8d8272`,escape:[1,3],lit:.45},{id:`s1`,side:`s`,kind:`shop`,facing:`nz`,face:34,from:-12,to:-2,depth:12,floors:5,seed:121,brick:`#7d3628`,sat:.7,trim:`#aa9c86`,style:`hood`,cornice:`#4a4a40`,frame:`#d8d2c0`,escape:[2,3],belts:[1],shop:{room:2,sign:2,door:-1,paint:`#20344e`,neon:[[0,.75]]}},{id:`s2`,side:`s`,kind:`stoop`,facing:`nz`,face:34,from:-2,to:7,depth:12,floors:6,seed:127,brick:`#94704f`,sat:.4,trim:`#b0a48c`,style:`arch`,cornice:`#5a4030`,frame:`#22302c`,doors:[0],stone:`#8a7a66`,escape:[1,2]},{id:`s3`,side:`s`,kind:`shop`,facing:`nz`,face:34,from:7,to:17,depth:12,floors:5,seed:131,brick:`#64352a`,sat:.55,trim:`#94897a`,style:`key`,cornice:`#33302b`,frame:`#1d2124`,escape:[0,1],shop:{room:5,sign:5,door:1,paint:`#2b2540`}}],water_towers:[{x:-33,z:5,s:1,on:`w3`},{x:-33.5,z:24,s:1.05,on:`w2`},{x:-7.5,z:-41,s:1.1,on:`n1`},{x:19,z:-40.5,s:1,on:`n3`},{x:2.6,z:40,s:1,on:`s2`}],trees:[{x:-13.5,z:-13.2,kind:1,h:9.5,ry:.3},{x:-13.6,z:-1.6,kind:0,h:8.6,ry:2.1},{x:-13.5,z:13.6,kind:2,h:10,ry:4},{x:-24.6,z:26,kind:1,h:9.5,ry:5.2},{x:-24.5,z:-7.6,kind:1,h:8,ry:1.1},{x:-5.4,z:-18.9,kind:1,h:9,ry:.4},{x:9.4,z:-32.2,kind:0,h:9.5,ry:2.6},{x:-6.4,z:18.9,kind:2,h:9.5,ry:1.7},{x:8.2,z:32.3,kind:1,h:9.5,ry:5},{x:25,z:-13,kind:0,h:9.5,ry:.9},{x:25,z:13,kind:1,h:9.5,ry:3.1}],lamps:[{x:-24.1,z:9,face:[1,0],h:7.2,power:1.1},{x:-24.1,z:-12.4,face:[1,0],h:7.2,power:1},{x:-24.1,z:29.6,face:[1,0],h:7.2,power:.9},{x:6.8,z:-31.5,face:[0,1],h:7.2,power:1},{x:-14,z:-31.6,face:[-.7,.7],h:7.2,power:1},{x:1.8,z:31.5,face:[0,-1],h:7.2,power:1},{x:24.1,z:-4,face:[-1,0],h:7.4,power:.9},{x:24.1,z:18.6,face:[-1,0],h:7.4,power:.9},{x:-36,z:17.4,face:[0,-1],h:7,power:.9}],signals:[{x:-24,z:18,arm:[1,0],len:5,face:[0,-1]},{x:-14,z:-19.4,arm:[-1,0],len:4.6,face:[0,1]}],cars:[{kind:`taxi`,x:-18.4,z:4.6,ry:3.14,paint:`#e8a413`,lights:!0},{kind:`sedan2`,x:-22.4,z:6.6,ry:.02,paint:`#20262e`},{kind:`hatch`,x:-22.4,z:.6,ry:-.02,paint:`#8b2a24`},{kind:`sedan`,x:-22.4,z:-5,ry:.03,paint:`#a9b0b4`},{kind:`van`,x:-22.3,z:-15,ry:0,paint:`#d7d5cc`},{kind:`sedan2`,x:-15.7,z:-7,ry:3.13,paint:`#2c4456`},{kind:`hatch`,x:-15.7,z:8.6,ry:3.16,paint:`#3a3f45`},{kind:`sedan`,x:-22.4,z:24.4,ry:0,paint:`#1c1f24`},{kind:`sedan2`,x:-22.4,z:34,ry:.02,paint:`#6d7378`},{kind:`sedan`,x:-19.2,z:-41,ry:0,paint:`#22252a`,lights:!0},{kind:`taxi`,x:8.4,z:-25.6,ry:-1.57,paint:`#e8a413`,lights:!0},{kind:`sedan2`,x:-2.8,z:-30,ry:1.57,paint:`#1f2a38`},{kind:`hatch`,x:3.4,z:-30,ry:1.56,paint:`#7f868b`},{kind:`sedan`,x:-8.4,z:-30,ry:1.58,paint:`#4a1c1c`},{kind:`sedan2`,x:-8.4,z:30,ry:1.57,paint:`#33424e`},{kind:`van`,x:8.6,z:29.9,ry:-1.57,paint:`#3b4a44`},{kind:`sedan`,x:1.6,z:21.1,ry:-1.57,paint:`#8c9296`},{kind:`sedan2`,x:22.4,z:-9,ry:0,paint:`#262b33`},{kind:`hatch`,x:22.4,z:7,ry:0,paint:`#6a2320`},{kind:`sedan`,x:15.6,z:-12.4,ry:3.14,paint:`#7d868c`},{kind:`taxi`,x:19.4,z:15.5,ry:0,paint:`#e8a413`,lights:!0},{kind:`sedan`,x:-44,z:13.2,ry:1.57,paint:`#1d2126`,lights:!0}],benches:[{x:-11.7,z:5.4,ry:1.571,bags:!0},{x:-11.7,z:-9.2,ry:1.571,bags:!1}],hydrants:[[-24.1,3.4],[-14,-17.2],[-3.2,32]],steam:{holes:[[-20.4,14.2],[-17.2,-23.6],[4.6,25.8]],stack:[-20.6,-26.4]},people:[{x:-10.75,z:-11.6,ry:1.5,idle:`lean`},{x:-10.8,z:-5.4,ry:1.7,idle:`wait`},{x:-10.75,z:-4.5,ry:1.4,idle:`lean`},{x:-10.85,z:2.2,ry:1.6,idle:`applaud`},{x:-10.75,z:3.1,ry:1.5,idle:`wait`},{x:-11.72,z:5,ry:1.571,idle:`sit`},{x:-10.8,z:9,ry:1.7,idle:`wait`},{x:-10.75,z:12,ry:1.8,idle:`lean`},{x:-5,z:-17.85,ry:.1,idle:`wait`},{x:4.4,z:-17.9,ry:-.1,idle:`lean`},{x:5.4,z:-17.85,ry:-.2,idle:`wait`}]},{halfWidth:Mo,halfLength:No}=Y,Po=[{x:-(Mo+1.2),z:-(No-3),y:8.6,tx:1.5,tz:-6},{x:-(Mo+1.2),z:No-3,y:8.6,tx:1.5,tz:6},{x:Mo+1.2,z:-(No-3),y:8.6,tx:-1.5,tz:-6},{x:Mo+1.2,z:No-3,y:8.6,tx:-1.5,tz:6}],{halfWidth:Fo,halfLength:Io}=Y,Lo=Y.fenceTopSide+.4,Ro=Y.fenceTopEnd+.4,zo=[{kind:`box`,x1:Fo-.45,x2:Fo+.5,y1:-1,y2:Lo,z1:-Io-.5,z2:Io+.5},{kind:`box`,x1:-Fo-.5,x2:-Fo+.45,y1:-1,y2:Lo,z1:-Io-.5,z2:Io+.5},{kind:`box`,x1:-Fo-.5,x2:Fo+.5,y1:-1,y2:Ro,z1:Io-.45,z2:Io+.5},{kind:`box`,x1:-Fo-.5,x2:Fo+.5,y1:-1,y2:Ro,z1:-Io-.5,z2:-Io+.45},...[-1,1].map(e=>({kind:`box`,x1:-1.9,x2:1.9,y1:-1,y2:2.4,z1:e<0?-Io:Io-1.45,z2:e<0?-Io+1.45:Io}))],Bo=(e,t,n,r=.75)=>({kind:`pole`,x:e,z:t,r,y2:n});function Vo(e,t=[]){let n=[...zo,...t];for(let t of e.houses){if(t.part)continue;let[e,r]=[t.from-1,t.to+1],i=t.floors*2.9+2.5;if(t.facing===`px`)n.push({kind:`box`,x1:t.face-t.depth,x2:t.face+1.8,y1:-1,y2:i,z1:e,z2:r}),n.push({kind:`box`,x1:8-t.face-1.8,x2:8-t.face+t.depth,y1:-1,y2:i,z1:-r,z2:-e});else{let a=Math.sign(t.face);n.push({kind:`box`,x1:e,x2:r,y1:-1,y2:i,z1:a>0?t.face-1.8:t.face-t.depth,z2:a>0?t.face+t.depth:t.face+1.8})}}for(let t of e.trees){let e=t.kind>=3,r=t.h*(e?.32:.24);n.push(Bo(t.x,t.z,t.h*.6,.9)),n.push({kind:`crown`,x:t.x,y:(r+t.h)/2,z:t.z,r:t.h*(e?.17:.32)+.6,ry:(t.h-r)/2+.6})}for(let t of e.lamps)n.push(Bo(t.x,t.z,t.h+1));for(let e of Po)n.push(Bo(e.x,e.z,e.y+1,.9));return{region:{x1:-25,x2:26,y1:.45,y2:16.5,z1:-30,z2:30},obstacles:n}}var Ho={"moscow-autumn":()=>Vo(ko),"moscow-winter":()=>Vo(ko,[Bo(Ao.fir.x,Ao.fir.z,Ao.fir.h+.8,2.3),Bo(Ao.snowman.x,Ao.snowman.z,2.4,1.1)]),newyork:()=>Vo(jo,jo.signals.map(e=>Bo(e.x,e.z,7)))},Uo=new Map;function Wo(e){let t=Uo.get(e);return t||Uo.set(e,t=Ho[e]()),t}var Go=new Map;function Ko(e){let t=Go.get(e);return t||Go.set(e,t={region:e.region,obstacles:e.obstacles.filter(e=>!zo.includes(e)&&!(e.kind===`pole`&&e.x>Fo&&e.x<Fo+5&&e.y2>7))}),t}function qo(e,t,n,r){return e.kind===`box`?t>e.x1&&t<e.x2&&n>e.y1&&n<e.y2&&r>e.z1&&r<e.z2:e.kind===`pole`?n<e.y2&&X(t-e.x,r-e.z)<e.r:((t-e.x)/e.r)**2+((n-e.y)/e.ry)**2+((r-e.z)/e.r)**2<1}function Jo(e,t,n,r,i,a,o){if(e.kind===`box`){let s=0,c=1/0,l=(e,t,n,r)=>{if(Math.abs(t)<1e-9){(e<n||e>r)&&(c=-1);return}let i=(n-e)/t,a=(r-e)/t;s=Math.max(s,Math.min(i,a)),c=Math.min(c,Math.max(i,a))};return l(t,i,e.x1,e.x2),l(n,a,e.y1,e.y2),l(r,o,e.z1,e.z2),s<=c?s:1/0}let s=e.kind===`pole`?0:1/(e.ry*e.ry),c=1/(e.r*e.r),l=t-e.x,u=r-e.z,d=e.kind===`pole`?0:n-e.y,f=(i*i+o*o)*c+a*a*s,p=(l*i+u*o)*c+d*a*s,m=(l*l+u*u)*c+d*d*s-1;if(m<=0)return e.kind===`pole`&&n>e.y2?1/0:0;let h=p*p-f*m;if(f<1e-12||h<0)return 1/0;let g=Math.sqrt(h),_=(-p-g)/f;if(_<0)return 1/0;if(e.kind===`pole`&&n+a*_>e.y2){if(a>=0)return 1/0;let t=(e.y2-n)/a;return t<=(-p+g)/f?t:1/0}return _}var Yo={fov:46,minHFov:58,lookY:1.15,minPitch:-.06,maxPitch:1.25,minDist:2.6,maxDist:26,start:8.5,match:11.7,turn:4,tilt:2.2,spin:4.2,glide:3.6,margin:.6},Xo=.42,Zo=.32,Qo=26,$o=9,es=4;function ts(e,t,n){let r=Math.cos(t);return n.set(Math.sin(e)*r,Math.sin(t),Math.cos(e)*r)}var ns=new J;function rs(e,t,n,r,i=e.obstacles){let a=ts(n,r,ns),o=Yo.maxDist,s=e.region;a.x>1e-6&&(o=Math.min(o,(s.x2-t.x)/a.x)),a.x<-1e-6&&(o=Math.min(o,(s.x1-t.x)/a.x)),a.z>1e-6&&(o=Math.min(o,(s.z2-t.z)/a.z)),a.z<-1e-6&&(o=Math.min(o,(s.z1-t.z)/a.z)),a.y>1e-6&&(o=Math.min(o,(s.y2-t.y)/a.y)),a.y<-1e-6&&(o=Math.min(o,(s.y1-t.y)/a.y));for(let e of i)o=Math.min(o,Jo(e,t.x,t.y,t.z,a.x,a.y,a.z)-Yo.margin);return Math.max(.5,o)}function is(e,t){return e.kind===`box`?X(Math.max(0,e.x1-t.x,t.x-e.x2),Math.max(0,e.z1-t.z,t.z-e.z2)):X(e.x-t.x,e.z-t.z)-e.r}var as=[];function os(e,t,n,r,i=1/0){let a=i;as.length=0;for(let n of e.obstacles)is(n,t)-Yo.margin<i&&as.push(n);for(let i=-9;i<=$o;i++)for(let o=-4;o<=es;o++){let s=Qo*((i/$o)**2+(o/es)**2);s<a&&(a=Math.min(a,rs(e,t,n+i/$o*Xo,r+o/es*Zo,as)+s))}return a}var ss=class{yard;active=!1;center=new J;aim=new J;yaw=0;pitch=.3;dist=Yo.start;wantYaw=0;wantPitch=.3;wantDist=Yo.start;vYaw=0;vPitch=0;held=!1;blend=0;fromPos=new J;fromLook=new J;look=new J;people=[];floor=0;least=0;constructor(e){this.yard=e}setYard(e){this.yard=e}enter(e,t,n=[],r=!0){this.active=!0,this.aimAt(t),this.center.copy(this.aim),this.fromPos.copy(e.position),e.getWorldDirection(this.fromLook).multiplyScalar(Math.max(4,e.position.distanceTo(this.center))).add(e.position);let i=e.position.x-this.center.x,a=e.position.z-this.center.z;this.yaw=this.wantYaw=X(i,a)>.5?Math.atan2(i,a):Math.PI/2;let o=Math.atan2(e.position.y-this.center.y,X(i,a));this.pitch=this.wantPitch=_.clamp(Number.isFinite(o)?o:.3,.1,.55),this.wantDist=_.clamp(e.position.distanceTo(this.center),6,Yo.start+2),this.dist=Math.min(this.wantDist,os(this.yard,this.center,this.yaw,this.pitch)),this.vYaw=this.vPitch=0,this.held=!1,this.blend=+!!r,this.floor=this.least=0,this.people=n.map(e=>({kind:`pole`,x:e.x,z:e.z,r:.75,y2:2.1}))}exit(){this.active=!1,this.held=!1}set(e,t){Number.isFinite(e)&&(this.wantDist=_.clamp(e,Yo.minDist,Yo.maxDist)),Number.isFinite(t)&&(this.wantPitch=_.clamp(t,Yo.minPitch,Yo.maxPitch))}get distance(){return this.wantDist}get tilt(){return this.wantPitch}aimAt(e){Number.isFinite(e.x+e.z)&&this.aim.set(_.clamp(e.x,-6.5,6.5),Yo.lookY,_.clamp(e.z,-12.5,12.5))}jump(e){this.aimAt(e),this.center.copy(this.aim),this.dist=Math.min(this.wantDist,os(this.yard,this.center,this.yaw,this.pitch,this.wantDist))}toward(e,t){return(e-this.center.x)*Math.sin(this.yaw)+(t-this.center.z)*Math.cos(this.yaw)}grab(){this.held=!0,this.vYaw=this.vPitch=0}rotate(e,t,n=1/60){if(!Number.isFinite(e+t))return;let r=-e*Yo.turn,i=t*Yo.tilt;this.wantYaw+=r,this.wantPitch=_.clamp(this.wantPitch+i,Yo.minPitch,Yo.maxPitch);let a=Math.max(1/240,n);this.vYaw=_.lerp(this.vYaw,_.clamp(r/a,-5,5),.4),this.vPitch=_.lerp(this.vPitch,_.clamp(i/a,-2,2),.4)}zoom(e){if(!(e>0)||!Number.isFinite(e))return;let t=Math.min(Yo.maxDist,Math.max(this.dist*1.15,Yo.minDist));this.wantDist=_.clamp(Math.min(this.wantDist,t)/e,Yo.minDist,Yo.maxDist)}release(e=!1){this.held=!1,e&&(this.vYaw=this.vPitch=0)}update(e,t){if(!this.active)return;let n=Number.isFinite(e)?_.clamp(e,0,.1):0;if(!this.held){this.wantYaw+=this.vYaw*n,this.wantPitch=_.clamp(this.wantPitch+this.vPitch*n,Yo.minPitch,Yo.maxPitch);let e=Math.exp(-n*Yo.glide);this.vYaw*=e,this.vPitch*=e}let r=1-Math.exp(-n*20),i=Yo.spin*n,a=_.clamp((this.wantYaw-this.yaw)*r,-i,i),o=_.clamp((this.wantPitch-this.pitch)*r,-i/2,i/2);this.center.lerp(this.aim,1-Math.exp(-n*3));let s=Math.max(this.wantDist,Math.min(this.least,Yo.maxDist)),c=os(this.yard,this.center,this.yaw+a,this.pitch+o,s),l=Math.min(s,c),u=l<this.dist?22:s>this.wantDist?9:3.5;this.dist+=Math.min((l-this.dist)*(1-Math.exp(-n*u)),16*n);let d=1;for(;d>.1&&rs(this.yard,this.center,this.yaw+a*d,this.pitch+o*d)<this.dist-.25;)d-=.25;this.yaw+=a*d,this.pitch+=o*d,this.dist=Math.min(this.dist,rs(this.yard,this.center,this.yaw,this.pitch));let f=t.position;ts(this.yaw,this.pitch,f).multiplyScalar(this.dist).add(this.center),this.look.copy(this.center);for(let e of this.people)qo(e,f.x,f.y,f.z)&&(f.y=Math.max(f.y,2.15));if(f.y=Math.max(this.yard.region.y1,this.floor,f.y),this.blend>0){let e=this.blend*this.blend*(3-2*this.blend);f.lerp(this.fromPos,e),this.look.lerp(this.fromLook,e),this.blend=Math.max(0,this.blend-n/.7)}t.near=.3,Do(t,t.aspect,Yo.fov,Yo.minHFov,80),t.lookAt(this.look),t.updateMatrixWorld()}},cs=new Set;function ls(e){cs.add(e)}function us(){for(let e of cs)e()}var ds=14,fs=600;function ps(e,t,n=window){let r=null,i=null;e.addEventListener(`pointerdown`,e=>r=e.pointerId),e.addEventListener(`pointercancel`,()=>r=null),ls(()=>r=null),e.addEventListener(`pointerup`,n=>{let a=n;if(a.pointerId!==r||(r=null,e.disabled))return;let o=e.getBoundingClientRect(),{clientX:s,clientY:c}=a;s<o.left-ds||s>o.right+ds||c<o.top-ds||c>o.bottom+ds||(i={x:s,y:c,t:a.timeStamp},t(a))}),n.addEventListener(`click`,e=>{let t=e,n=i;i=null,!n||!t.detail||t.timeStamp-n.t>fs||Math.hypot(t.clientX-n.x,t.clientY-n.y)>ds||(t.stopImmediatePropagation(),t.preventDefault())},{capture:!0}),e.addEventListener(`click`,t)}var ms=260;function hs(e,t){let n=null;e.addEventListener(`pointerdown`,e=>{let t=e;n=t.target?.closest?.(`button, a, input, [role="button"]`)?null:{id:t.pointerId,x:t.clientX,y:t.clientY,t:t.timeStamp}}),e.addEventListener(`pointercancel`,()=>n=null),ls(()=>n=null),e.addEventListener(`pointerup`,e=>{let r=e,i=n;i&&i.id===r.pointerId&&(n=null,r.timeStamp-i.t<=ms&&Math.hypot(r.clientX-i.x,r.clientY-i.y)<=ds&&t())})}function gs(e,t){let n=new Map,r=!1,i={x:0,y:0},a=0,o=0,s=()=>{let e=0,t=0;for(let r of n.values())e+=r.x,t+=r.y;let r=n.size||1;return{x:e/r,y:t/r}},c=()=>{let[e,t]=[...n.values()];return e&&t?Math.hypot(e.x-t.x,e.y-t.y):0},l=()=>e.clientWidth||1;e.addEventListener(`pointerdown`,t=>{if(!t.target.closest?.(`button`)&&(t.preventDefault(),!(n.size>=2))){n.size||(r=!1,i={x:t.clientX,y:t.clientY}),n.set(t.pointerId,{x:t.clientX,y:t.clientY}),o=c(),a=performance.now();try{e.setPointerCapture(t.pointerId)}catch{}}}),e.addEventListener(`pointermove`,e=>{let u=n.get(e.pointerId);if(!u)return;let d=s(),f={x:e.clientX,y:e.clientY};if(!r){if(n.size<2&&Math.hypot(f.x-i.x,f.y-i.y)<10)return;r=!0,u.x=f.x,u.y=f.y,o=c(),a=performance.now(),t.start?.();return}u.x=f.x,u.y=f.y;let p=s(),m=performance.now();t.rotate((p.x-d.x)/l(),(p.y-d.y)/l(),(m-a)/1e3),a=m;let h=c();h>20&&o>20&&t.zoom(h/o),o=h});let u=e=>{n.delete(e.pointerId)&&(o=c(),n.size||r&&t.end(performance.now()-a>80))};e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u),ps(e,e=>{r||n.size||e.target.closest?.(`button`)||t.tap?.()}),e.addEventListener(`wheel`,e=>t.zoom(Math.exp(-e.deltaY*.0015)),{passive:!0});let d=()=>{n.clear(),r=!1};return ls(()=>{n.size&&r&&t.end(!0),d()}),{reset:d}}function _s(e,t,n,r){let i=e.querySelector(`[data-swipe]`),a=document.createElement(`div`);a.dataset.freepad=``,a.style.cssText=`position:absolute;inset:0;touch-action:none;pointer-events:auto;`;for(let e of[`pointerdown`,`pointermove`,`pointerup`,`pointercancel`])a.addEventListener(e,e=>e.stopPropagation());let o=gs(a,{start:()=>t().grab(),rotate:(e,n,r)=>t().rotate(e,n,r),zoom:e=>t().zoom(e),end:e=>{t().release(e),r.moved()}}),s=document.createElement(`button`);s.type=`button`,s.textContent=`Вернуть камеру`,s.dataset.freeback=``,s.className=`gh-back`;let c=!1;return ps(s,()=>r.back()),n?.button({kind:`pill`,el:s,when:()=>c}),{show(r){r!==c&&(c=r,r?((i??e).append(a),(i?.parentElement??e).append(s)):(o.reset(),t().release(!0),a.remove(),s.remove()),n?.invalidate())}}}var vs=()=>({pos:new J,yaw:0,pitch:0,fov:40});function ys(e,t){e.pos.copy(t.pos),e.yaw=t.yaw,e.pitch=t.pitch,e.fov=t.fov}var bs=Math.PI/180,xs=(e,t)=>_.euclideanModulo(t-e+Math.PI,Math.PI*2)-Math.PI,Ss=new J;function Cs(e,t){e.getWorldDirection(Ss),t.pos.copy(e.position),t.yaw=Math.atan2(-Ss.x,-Ss.z),t.pitch=Math.asin(_.clamp(Ss.y,-1,1)),t.fov=e.fov}function ws(e,t){t.position.copy(e.pos),t.rotation.set(e.pitch,e.yaw,0,`YXZ`),Math.abs(t.fov-e.fov)>1e-4&&(t.fov=e.fov,t.updateProjectionMatrix())}function Ts(e,t,n,r){let i=t-e.pos.x,a=r-e.pos.z;e.yaw=Math.atan2(-i,-a),e.pitch=Math.atan2(n-e.pos.y,X(i,a))}var Es=()=>({ball:{x:0,y:.14,z:0},vel:{x:0,y:0,z:0},me:{x:0,z:0},hasMe:!1,mate:{x:0,z:0},hasMate:!1,attack:0,long:0,duel:0});function Ds(e,t,n,r,i=1/0){if(!(r>0)||!Number.isFinite(t))return e.x;let a=2/Math.max(.001,n),o=a*r,s=1/(1+o+.48*o*o+.235*o*o*o),c=_.clamp(e.x-t,-i*n,i*n),l=(e.v+a*c)*r,u=e.x-c;return e.v=(e.v-a*l)*s,e.x=u+(c+l)*s,e.x}var Os=1.75,ks=(e,t,n,r)=>_.clamp(2*Math.atan(Os/(2*t*Math.max(1,e)))/bs,n,r);function As(e,t,n,r=.8){let i=t*n;return(e+i+Math.sqrt((e-i)*(e-i)+r))/2}function js(e,t,n){let r=Math.max(1,X(e,n));return(r*r+t*t)/r}var Ms=e=>1-_.smoothstep(e,1.5,1.75),Ns=(e,t,n,r)=>Math.max(e,2*Math.atan(n/(2*Math.max(1,t)*r))/bs);function Ps(e,t,n,r){let i=t-e.pos.x,a=n-e.pos.z,o=Math.max(.5,-Math.sin(e.yaw)*i-Math.cos(e.yaw)*a);e.pitch=Math.atan2(-e.pos.y,o)-Math.atan(r*Math.tan(e.fov*bs/2))}var Fs={dist:7.8,room:6.8,height:3.7,rise:.34,fov:50,size:.153,most:Math.PI/180*24,at:-.08,far:19.7};function Is(e,t,n){let r=-e*.55+(n-e)*.6,i=Math.min(-9,-16-t);return _.clamp(Math.atan2(-r,-i),-Fs.most,Fs.most)}var Ls={maxTurn:.7,widen:1.35,floor:.14,behind:!0,goals:!0,pose(e,t,n,r,i){let a=e.way,o=Math.min(Fs.far,Math.max(e.mz+Math.cos(a)*Fs.dist,e.back+Fs.room)),s=o-e.mz,c=8.8-2.8*_.smoothstep(o,14,17.5),l=e.mx+Math.tan(a)*Math.min(s,9),u=_.clamp(l,-c,c),d=Math.max(0,s-Fs.dist)*Fs.rise+_.smoothstep(o,14,20)*2.1;i.pos.set(u,Fs.height+Math.min(4.5,d)+n.height*1.4,o);let f=Math.max(Math.tan(Fs.fov*Math.PI/360),Math.tan(62*Math.PI/360)/r),p=Os/(2*Fs.size*js(s,i.pos.y-1,0)),m=1/As(1/f,1/p,1,.02);i.fov=Math.atan(m*(1+.06*e.fast)*(1-.04*e.close)/n.zoom)*360/Math.PI,i.yaw=a+Math.atan2(u-_.clamp(l,-8.8,8.8),s+4),Ps(i,u-Math.sin(i.yaw)*s,o-Math.cos(a)*Math.min(s,11),Fs.at)}},Rs={back:22,front:9.5,gap:15.5,height:5.7,size:.162,keep:.93,at:-.16,width:13,fast:.08,close:.04},zs={maxTurn:.6,widen:1.35,floor:.14,goals:!0,pose(e,t,n,r,i){let a=_.clamp((e.z+Rs.gap-Rs.front)/(Rs.back-Rs.front),0,1),o=_.lerp(Rs.front,Rs.back,a*a*(3-2*a)*.35+a*.65),s=_.smoothstep(e.z,6,14);i.pos.set(e.x*.42,Rs.height+s*1.6+n.height*1.8,o);let c=X(i.pos.x-e.x,i.pos.y-1,o-e.z);i.fov=Math.atan(Math.tan(Ns(ks(As(c,js(i.pos.x-e.mx,i.pos.y-1,o-e.mz),Rs.keep),Rs.size,18,62),c,Rs.width,r)*Math.PI/360)*(1+Rs.fast*e.fast)*(1-Rs.close*e.close)/n.zoom)*360/Math.PI,i.yaw=Math.atan2(i.pos.x-e.x*.75,o-(e.z-7)),Ps(i,i.pos.x,e.z,Rs.at)}},Bs={size:.167,x:20,dolly:.62,min:14.2,max:21.6,height:6,drop:.11,at:-.13,low:-.5,width:16.4,wide:20,tablet:{width:14.2,wide:16,height:2,at:-.1,low:-.4,edge:.15,ball:.18},keep:.9,fast:.08,close:.04,goal:{edge:.235,ball:.27,back:16.9}};function Vs(e,t,n,r){let i=Bs.goal.back-n*(1-2*_.lerp(Bs.goal.edge,Bs.tablet.edge,r)),a=e*t+n*(1-2*_.lerp(Bs.goal.ball,Bs.tablet.ball,r));return e*Math.min(i,a)}var Hs={maxTurn:.6,widen:1.35,floor:.14,goals:!0,pose(e,t,n,r,i){let a=_.clamp(Bs.x+Bs.dolly*e.x,Bs.min,Bs.max),o=Ms(r),s=Bs.height+Bs.tablet.height*o+Bs.drop*e.x+n.height*2.2,c=Math.abs(e.box),l=X(a-e.x,s-1),u=_.lerp(_.lerp(Bs.width,Bs.tablet.width,o),_.lerp(Bs.wide,Bs.tablet.wide,o),c),d=Ns(ks(As(l,js(a-e.mx,s-1,0),Bs.keep),Bs.size,16,50),l,u,r),f=Math.tan(d*Math.PI/360)*(1+Bs.fast*e.fast)*(1-Bs.close*e.close)/n.zoom;i.fov=Math.atan(f)*360/Math.PI;let p=_.lerp(e.z,Vs(e.box<0?-1:1,e.z,a*f*r,o),c);i.pos.set(a,s,p),i.yaw=Math.PI/2;let m=_.smoothstep(e.x,0,8.5);Ps(i,e.x,p,_.lerp(_.lerp(Bs.at,Bs.tablet.at,o),_.lerp(Bs.low,Bs.tablet.low,o),m))}},Us={x:9,y:16.5,follow:.6,rail:.86,fov:40,at:-.06,width:21},Ws={sky:5,soft:3.5},Gs={maxTurn:.55,widen:1.25,floor:0,slide:!0,goals:!0,pose(e,t,n,r,i){let a=Math.max(0,t.ball.y-Ws.sky)||0,o=a*a/(a+Ws.soft);i.pos.set(Us.x+e.x*Us.follow,Us.y+n.height*3+o,e.z*Us.rail);let s=X(i.pos.x-e.x,i.pos.y),c=Math.max(Math.tan(Us.fov*Math.PI/360),Us.width/(2*s*r));i.fov=Math.atan(c*(1+.06*e.fast)/n.zoom)*360/Math.PI,i.yaw=Math.PI/2,Ps(i,e.x,e.z,Us.at)}},Ks={x:23.2,y:9.6,rail:.62,dolly:.22,size:.158,keep:.94,at:-.1,low:-.42,width:20,tablet:{width:15.4,height:1.2},fast:.08,close:.04,gate:{back:16.9,edge:.8,ball:.5,most:11.5}},qs={maxTurn:.55,widen:1.3,floor:.14,goals:!0,pose(e,t,n,r,i){let a=Ms(r);i.pos.set(Math.min(Ks.x,Ks.x+Ks.dolly*e.x),Ks.y+Ks.tablet.height*a+n.height*2.6,e.z*Ks.rail);let o=_.lerp(Ks.width,Ks.tablet.width,a)/2,s=Math.abs(e.z),c=Math.min(Math.max(s,Ks.gate.back-o*Ks.gate.edge),s+o*Ks.gate.ball,Ks.gate.most),l=_.lerp(e.z,Math.sign(e.box)*c,Math.abs(e.box)),u=X(i.pos.x-e.x,i.pos.y-1,i.pos.z-l);i.fov=Math.atan(Math.tan(Ns(ks(As(u,js(i.pos.x-e.mx,i.pos.y-1,i.pos.z-e.mz),Ks.keep),Ks.size,12,40),u,_.lerp(Ks.width,Ks.tablet.width,a),r)*Math.PI/360)*(1+Ks.fast*e.fast)*(1-Ks.close*e.close)/n.zoom)*360/Math.PI,i.yaw=Math.atan2(i.pos.x-e.x*.6,i.pos.z-l),Ps(i,e.x,l,_.lerp(Ks.at,Ks.low,_.smoothstep(e.x,0,8.5)))}},Js={ahead:.22,topSpeed:22,settle:.24,hurry:1.7,touch:18,open:.3,close:1.3,tight:1,calm:.035,spare:1.08,fit:.86,margin:38,mine:.75,core:.8,most:1.4,slide:.7,hard:{l:-.93,r:.93,b:-.88,t:.84}};function Ys(e,t,n,r,i){let a=t-e.pos.x,o=n-e.pos.y,s=r-e.pos.z,c=Math.sin(e.yaw),l=Math.cos(e.yaw),u=Math.sin(e.pitch),d=Math.cos(e.pitch),f=-c*a-l*s,p=f*d+o*u;return i.d=Math.max(.3,p),i.x=(l*a-c*s)/i.d,i.y=(o*d-f*u)/i.d,i}var Xs=e=>Math.max(.3,Math.cos(e));function Zs(e,t,n,r,i){let a=t-r,o=e-n;return a>o?(a+o)/2:_.clamp(i,a,o)}function Qs(e,t,n,r){let i=-Math.tan(t)*Xs(e.pitch)*r,a=Math.tan(n)*r/Math.max(.3,Math.sin(-e.pitch)),o=Math.sin(e.yaw),s=Math.cos(e.yaw);e.pos.x+=s*i-o*a,e.pos.z+=-o*i-s*a}var $s=class{yaw={x:0,v:0};pitch={x:0,v:0};open={x:1,v:0};cap={x:1,v:0};span=0;fresh=!0;slide=!1;p={x:0,y:0,d:1};ball={x:0,y:0,d:1};next={x:0,y:0,d:1};foot={x:0,y:0,d:1};body={x:0,y:0,d:1};to={yaw:0,pitch:0,open:1,hurry:1};keys=[this.foot,this.body,this.next,this.ball];x0=0;x1=0;y0=0;y1=0;snap(){this.fresh=!0}solve(e,t,n,r,i,a,o=1){let s=t.ball;if(!Number.isFinite(s.x+s.y+s.z))return;this.slide=!!r.slide;let{to:c}=this;if(this.fresh){this.yaw.x=this.pitch.x=this.yaw.v=this.pitch.v=this.open.v=0;for(let s=0;s<3;s++)this.want(e,t,n,r,i,a,o),this.yaw.x=c.yaw,this.pitch.x=c.pitch;this.fresh=!1}else this.want(e,t,n,r,i,a,o),Ds(this.yaw,c.yaw,Js.settle/c.hurry,a,r.maxTurn*c.hurry),Ds(this.pitch,c.pitch,Js.settle/c.hurry,a,r.maxTurn*c.hurry);r.slide?Qs(e,this.yaw.x,this.pitch.x,this.ball.d):(e.yaw+=this.yaw.x,e.pitch+=this.pitch.x),e.fov=Math.atan(c.open)*360/Math.PI,this.hold(e,s,i.w/Math.max(1,i.h))}want(e,t,n,r,i,a,o){let s=t.ball,{ball:c,next:l,foot:u,body:d,p:f,to:p}=this,m=e.yaw,h=e.pitch,g=r.slide?0:this.yaw.x,v=r.slide?0:this.pitch.x;e.yaw+=g,e.pitch+=v;let y=i.w/Math.max(1,i.h),b=Math.tan(e.fov*Math.PI/360),x=b*y;Ys(e,s.x,s.y,s.z,c);let S=Math.sqrt(t.vel.x*t.vel.x+t.vel.z*t.vel.z),C=Js.ahead*Math.min(1,Js.topSpeed/Math.max(1,S)),w=_.clamp(s.x+t.vel.x*C,-Y.halfWidth,Y.halfWidth),T=_.clamp(s.z+t.vel.z*C,-Y.halfLength,Y.halfLength);Ys(e,Number.isFinite(w)?w:s.x,Math.max(.14,s.y),Number.isFinite(T)?T:s.z,l),this.x0=Math.min(c.x,l.x),this.x1=Math.max(c.x,l.x),this.y0=Math.min(c.y,l.y),this.y1=Math.max(c.y,l.y);let E=(i.r-i.l)*x,D=(i.t-i.b)*b,O=1/0;if(t.hasMe&&Number.isFinite(t.me.x+t.me.z)){if(this.add(Ys(e,t.me.x,0,t.me.z,u),1,E*r.widen,D*r.widen),this.add(Ys(e,t.me.x,1.85,t.me.z,f),1,E*r.widen,D*r.widen),r.floor>0){let e=(f.y-u.y)*Os/1.85/(2*b*r.floor*Js.spare*o),t=(Math.max(c.x,u.x)-Math.min(c.x,u.x))/(2*Js.fit*x),n=(Math.max(c.y,f.y)-Math.min(c.y,u.y))/(2*Js.fit*b);O=Math.max(e,t,n,1/r.widen)}Ys(e,t.me.x,.9,t.me.z,d)}else u.d=d.d=0;if(r.goals){let t=Math.abs(n.box);if(t>.01){let r=Math.sign(n.box)*Y.goal.line;for(let n=-1;n<=1;n+=2)this.add(Ys(e,n*Y.goal.halfWidth,Y.goal.height*.5,r,f),t,E,D)}}t.hasMate&&this.add(Ys(e,t.mate.x,.9,t.mate.z,f),.8,E,D);let k=_.clamp(Math.max((this.x1-this.x0)/E,(this.y1-this.y0)/D),1,r.widen);O=Math.min(O,r.widen),this.fresh&&(this.open.x=k,this.cap.x=O,this.cap.v=0),k=Ds(this.open,k,k>this.open.x?Js.open:Js.close,a),k=_.clamp(Math.min(k,Ds(this.cap,O,Js.tight,a)),1/r.widen,r.widen);let A=r.behind?1:Math.max(2,Ys(e,n.x,1,n.z,f).d),j=Math.log(b*k*A);this.span=this.fresh?j:_.clamp(this.span,j-Js.calm,j+Js.calm);let M=Math.exp(this.span)/A,N=M*y,ee=Zs(this.x0,this.x1,i.l*N,i.r*N,Math.tan(g)*Xs(e.pitch)),P=Zs(this.y0,this.y1,i.b*M,i.t*M,-Math.tan(v));for(let e=0;e<4;e++){let e=ee,t=P;for(let e of this.keys){if(e.d===0)continue;let t=(e.x-ee)/N*.5*i.w,n=-((e.y-P)/M)*.5*i.h;for(let r of i.holes){let a=t+i.w/2-r.x,o=n+i.h/2-r.y,s=Math.sqrt(a*a+o*o),c=e===u||e===d,l=r.r+Js.margin*(c?Js.mine:1);if(s>=l)continue;let f=s>1?a/s:0,p=s>1?o/s:0,m=i.w/2-r.x,h=i.h/2-r.y,g=Math.sqrt(m*m+h*h)||1;f+=m/g*.9,p+=h/g*.9;let _=Math.sqrt(f*f+p*p)||1,v=(l-s)*(c?.8:1);ee-=f/_*v*2*N/i.w,P+=p/_*v*2*M/i.h}}if(e===ee&&t===P)break}ee=_.clamp(ee,c.x-i.r*Js.core*N,c.x-i.l*Js.core*N),P=_.clamp(P,c.y-i.t*M,c.y-i.b*M),p.yaw=g-Math.atan(ee/Xs(e.pitch)),p.pitch=v+Math.atan(P),p.open=M,p.hurry=this.under(c,i,N,M,e.pitch)||d.d>0&&this.under(d,i,N,M,e.pitch)?Js.hurry:1,e.yaw=m,e.pitch=h}hold(e,t,n){if(!Number.isFinite(t.x+t.y+t.z))return;let{hard:r}=Js,{slide:i}=this,a=Math.tan(e.fov*Math.PI/360),o=a*n;for(let n=0;n<2;n++){let n=t.x-e.pos.x,s=t.z-e.pos.z,c=-Math.sin(e.yaw)*n-Math.cos(e.yaw)*s;if(i?c*Math.cos(e.pitch)+(t.y-e.pos.y)*Math.sin(e.pitch)<1:c<.3*X(n,s)){let r=xs(e.yaw,Math.atan2(-n,-s));e.yaw+=r,this.yaw.x+=r;let a=_.clamp(Math.atan2(t.y-e.pos.y,X(n,s)),-1.35,.6)-e.pitch;e.pitch+=a,this.pitch.x+=a,i&&(this.yaw.x=this.pitch.x=0);break}let l=Ys(e,t.x,t.y,t.z,this.p),u=l.x>r.r*o?Math.atan(l.x)-Math.atan(r.r*o):l.x<r.l*o?Math.atan(l.x)-Math.atan(r.l*o):0,d=l.y>r.t*a?Math.atan(l.y)-Math.atan(r.t*a):l.y<r.b*a?Math.atan(l.y)-Math.atan(r.b*a):0;if(!u&&!d)break;let f=u/Xs(e.pitch);this.yaw.x-=f,this.pitch.x+=d,i?Qs(e,-f,d,l.d):(e.yaw-=f,e.pitch+=d)}let s=i?Js.slide:Js.most;this.yaw.x=_.clamp(xs(0,this.yaw.x),-s,s),this.pitch.x=_.clamp(this.pitch.x,-s,s)}under(e,t,n,r,i){let a=this.slide?Math.tan(this.yaw.x)*Xs(i):0,o=this.slide?Math.tan(this.pitch.x):0,s=((e.x+a)/n*.5+.5)*t.w,c=(.5-(e.y-o)/r*.5)*t.h;for(let e of t.holes)if(X(s-e.x,c-e.y)<e.r+Js.touch)return!0;return!1}add(e,t,n,r){t*=_.smoothstep(e.d,1,5);let i=this.ball.x+(e.x-this.ball.x)*t,a=this.ball.y+(e.y-this.ball.y)*t;i<this.x0?this.x0=Math.min(this.x0,Math.max(i,this.x1-n)):i>this.x1&&(this.x1=Math.max(this.x1,Math.min(i,this.x0+n))),a<this.y0?this.y0=Math.min(this.y0,Math.max(a,this.y1-r)):a>this.y1&&(this.y1=Math.max(this.y1,Math.min(a,this.y0+r)))}},ec=[`side`,`tv`,`top`,`goal`,`follow`,`free`],tc={side:{ru:`Сбоку`,hint:`Едет за мячом и подъезжает к дальнему борту`},tv:{ru:`ТВ`,hint:`С вышки, как трансляция: видно шире`},top:{ru:`Сверху`,hint:`Видно, кто где стоит`},goal:{ru:`За воротами`,hint:`Из-за своих ворот на чужие`},follow:{ru:`За игроком`,hint:`Низко за спиной твоего игрока`},free:{ru:`Свободная 360°`,hint:`Пустое место справа: один палец крутит, два — ближе и дальше`}},nc={zoom:{min:.8,max:1.3,step:.05},height:{min:-1,max:1,step:.1}},rc=`sf.camera.v3`,ic=`sf.cam.v1`,ac=(e,t,n)=>typeof e==`number`&&Number.isFinite(e)?_.clamp(e,t.min,t.max):n,oc=e=>ec.includes(e);function sc(e){let t=e&&typeof e==`object`?e:{},n={},r=t.views&&typeof t.views==`object`?t.views:{};for(let e of ec){let t=r[e];n[e]={zoom:ac(t?.zoom,nc.zoom,1),height:ac(t?.height,nc.height,0)}}return{mode:oc(t.mode)?t.mode:`side`,views:n}}var cc=()=>ao(rc,e=>sc(e===void 0?{mode:ao(ic,e=>e===`behind`?`goal`:`side`)}:e)),lc=e=>oo(rc,e),uc=e=>Yo.match/e.zoom**3,dc=e=>.42+e.height*.34,fc=(e,t)=>({zoom:ac(Math.cbrt(Yo.match/Math.max(.1,e)),nc.zoom,1),height:ac((t-.42)/.34,nc.height,0)}),pc={side:Hs,tv:qs,top:Gs,goal:zs,follow:Ls},mc={maxTurn:.9,widen:1.2,floor:.14,behind:!0,goals:!1},hc={ball:.65,time:.55,lead:.3,attack:2.4,leadTime:.9,me:.5,meSpeed:15,open:.8,shut:2.6,near:2,jump:5,from:0,to:6.5,danger:0,shelter:13,gap:4.5,back:5},gc=.9,_c=()=>({x:0,v:0}),vc=(e,t=0)=>Number.isFinite(e)?e:t,yc=class{camera=new le(30,2,.5,400);free;settings=sc(null);solver=new $s;area={l:-.84,r:.84,b:-.74,t:.6,holes:[],w:912,h:420};f={x:0,z:0,fast:0,close:0,box:0,mx:0,mz:0,back:0,way:0};s={x:_c(),z:_c(),lead:_c(),side:_c(),fast:_c(),close:_c(),box:_c(),mx:_c(),mz:_c(),back:_c(),way:_c(),zoom:_c(),height:_c()};view={zoom:1,height:0};pose=vs();from=vs();blend=0;fresh=!0;at={x:0,z:0};last={x:0,z:0};constructor(e){this.free=new ss(Ko(e))}get mode(){return this.settings.mode}setMode(e,t=!0){e!==this.settings.mode&&(this.settings.mode===`free`&&this.leave(),this.settings.mode=e,t&&!this.fresh&&(ys(this.from,this.pose),this.blend=1),this.solver.snap(),this.entered=!1)}setYard(e){this.free.setYard(Ko(e))}setView(e,t=this.mode){Object.assign(this.settings.views[t],e),this.settings=sc(this.settings),t===`free`&&this.entered&&this.free.set(uc(this.settings.views.free),dc(this.settings.views.free))}leave(){this.entered&&(this.settings.views.free=fc(this.free.distance,this.free.tilt)),this.free.exit(),this.entered=!1}entered=!1;remember(){return this.entered&&(this.settings.views.free=fc(this.free.distance,this.free.tilt)),this.settings}resize(e,t){this.area.w=Math.max(1,e),this.area.h=Math.max(1,t),this.camera.aspect=this.area.w/this.area.h,this.camera.updateProjectionMatrix()}setButtons(e){this.area.holes.length=0;for(let t of e)Number.isFinite(t.x+t.y+t.r)&&this.area.holes.push({...t})}snap(){this.fresh=!0,this.blend=0}update(e,t){let n=Number.isFinite(e)?_.clamp(e,0,.1):0;this.watch(n,t);let{mode:r}=this.settings,{pose:i,area:a}=this;if(r===`free`)this.orbit(n,t);else{let e=pc[r];e.pose(this.f,t,this.view,a.w/a.h,i),this.solver.solve(i,t,this.f,e,a,n,Math.min(1,this.view.zoom))}if(this.blend>0){let e=this.blend*this.blend*this.blend*(this.blend*(6*this.blend-15)+10),{from:r}=this;i.pos.lerp(r.pos,e),i.yaw+=xs(i.yaw,r.yaw)*e,i.pitch+=(r.pitch-i.pitch)*e,i.fov+=(r.fov-i.fov)*e,this.blend=Math.max(0,this.blend-n/gc),this.solver.hold(i,t.ball,a.w/a.h)}this.fresh=!1,ws(i,this.camera)}orbit(e,t){let{free:n,pose:r,area:i,camera:a}=this;if(!this.entered){this.entered=!0,this.at.x=this.f.x,this.at.z=this.f.z,this.fresh&&a.position.set(this.f.x+8,5,this.f.z+4);let e=this.settings.views.free;n.enter(a,this.at,[],!1),n.set(uc(e),dc(e)),n.floor=2.3}this.at.x=this.f.x,this.at.z=this.f.z,this.fresh?n.jump(this.at):n.aimAt(this.at);let{ball:o,vel:s}=t,c=Math.max(n.toward(o.x,o.z),n.toward(o.x+s.x*hc.lead,o.z+s.z*hc.lead)),l=Number.isFinite(c)&&c>0?c/Math.cos(n.tilt)+hc.gap:0;n.least=Math.max(l,n.least-hc.back*e),n.update(e,a),Cs(a,r),this.solver.solve(r,t,this.f,mc,i,e,Math.min(1,Yo.match/Math.max(.1,n.distance)))}watch(e,t){let{f:n}=this,r=this.s,i=t.ball,a=vc(i.x,n.x),o=vc(i.z,n.z);X(a-this.last.x,o-this.last.z)>hc.jump&&(this.fresh=!0),this.last.x=a,this.last.z=o;let s=t.hasMe&&Number.isFinite(t.me.x+t.me.z),c=s?t.me.x:a,l=s?t.me.z:o,u=hc.ball,d=_.clamp(vc(t.vel.z),-14,14),f=_.clamp(vc(t.vel.x),-14,14),p=d*hc.lead+t.attack*hc.attack,m=o*u+l*(1-u),h=a*u+c*(1-u),g=m<0?-1:1,v=g*(t.attack===-g?.35:1)*_.smoothstep(g*m,hc.from,hc.to),y=this.settings.views[this.mode];if(this.fresh){let e=(e,t)=>{e.x=t,e.v=0};e(r.lead,t.attack*hc.attack),e(r.side,0),e(r.fast,0),e(r.close,0),e(r.box,v),e(r.x,_.clamp(h,-9,9)),e(r.z,m+r.lead.x*(1-Math.abs(v))),e(r.mx,c),e(r.mz,l),e(r.back,Math.max(o,l)),e(r.way,Is(c,l,a)),e(r.zoom,y.zoom),e(r.height,y.height),this.solver.snap()}Ds(r.lead,p,hc.leadTime,e),Ds(r.side,f*.14,hc.leadTime,e);let b=vc(t.long);n.fast=_.clamp(Ds(r.fast,b,b>r.fast.x?hc.open:hc.shut,e),0,1),n.close=_.clamp(Ds(r.close,vc(t.duel)*(1-b),hc.near,e),0,1),n.box=_.clamp(Ds(r.box,v,.85,e),-1,1),n.x=Ds(r.x,_.clamp(h+r.side.x,-9,9),hc.time,e),n.z=Ds(r.z,_.clamp(m+r.lead.x*(1-Math.abs(n.box)),-Y.halfLength,Y.halfLength),hc.time,e),n.mx=Ds(r.mx,c,hc.me,e,hc.meSpeed),n.mz=Ds(r.mz,l,hc.me,e,hc.meSpeed);let x=t.attack<0?0:_.smoothstep(o,hc.danger,hc.danger+6),S=Math.max(Math.min(Y.halfLength,o+Math.max(0,d)*.35),l);n.back=Ds(r.back,_.lerp(S,Math.max(S,hc.shelter),x),.35,e),n.way=Ds(r.way,Is(n.mx,n.mz,n.x),1,e,.45),this.view.zoom=Ds(r.zoom,y.zoom,.3,e),this.view.height=Ds(r.height,y.height,.3,e)}get yaw(){return this.pose.yaw}get moving(){return this.blend>0}get focus(){return this.f}},bc=[`[data-joy]`,`[data-main]`,`[data-second]`,`[data-sprint]`,`.gh-menu-btn`];function xc(e){let t=e.getBoundingClientRect(),n=[];for(let r of bc){let i=e.querySelector(r);if(!i)continue;let a=i.getBoundingClientRect();if(!(a.width>0))return null;n.push({x:a.left-t.left+a.width/2,y:a.top-t.top+a.height/2,r:a.width/2})}return n.length?n:null}var Sc={near:.27,hole:.07,time:.25,strip:{on:.6,off:.35},reach:{on:.45,off:.8},ahead:.3,soft:.7,softPipe:1.1,jump:{step:1.2,speed:34}},Cc=e=>e*e*(3-2*e),wc=class{height;side;face;holes=[];count=0;from=0;span=0;runs;things=[];through;fresh=!0;ex=NaN;ey=0;ez=0;constructor(e=_n(),t=Y.boardHeight){this.height=t;let n=e.length,r=Math.max(...e.map(([t,r],i)=>X(e[(i+1)%n][0]-t,e[(i+1)%n][1]-r)));this.runs=e.map(([t,i],a)=>{let[o,s]=e[(a+1)%n],c=X(o-t,s-i),l=(o-t)/c,u=(s-i)/c;return{x:t,z:i,dx:l,dz:u,ox:u,oz:-l,len:c,corner:c<r*.25,near:!1,t:0}}),this.through=this.runs.map(()=>!1),this.side=new Float32Array(n*2).fill(1),this.face=new Float32Array(n);for(let e=0;e<9;e++)this.holes.push({dx:0,dz:1,far:1,lo:0,hi:0,half:0,open:0}),this.things.push({x:0,y:0,z:0,half:0,tall:0,vx:0,vy:0,vz:0,wanted:!1,t:0,seen:!1,px:NaN,py:0,pz:0})}snap(){this.fresh=!0}put(e,t,n,r,i,a){let o=this.things[e];o&&Number.isFinite(t+n+r+i+a)&&(o.x=t,o.y=n,o.z=r,o.tall=i,o.half=a,o.seen=!0)}update(e,t,n=!1){let r=Number.isFinite(e)?_.clamp(e,0,.1):0;if(!Number.isFinite(t.x+t.y+t.z))return;X(t.x-this.ex,t.y-this.ey,t.z-this.ez)<=Sc.jump.step+Sc.jump.speed*r||(this.fresh=!0),this.ex=t.x,this.ey=t.y,this.ez=t.z;let i=this.fresh;this.fresh=!1,this.roles(r,t,n,i),this.open(r,t,i),this.gather()}roles(e,t,n,r){let{runs:i,side:a}=this,o=e/Sc.time;for(let e=0;e<i.length;e++){let a=i[e],s=(t.x-a.x)*a.ox+(t.z-a.z)*a.oz;if(this.face[e]=_.smoothstep(s,0,.6),a.corner)continue;let c=t.y-this.height,l=s<=0?0:c<.02?1/0:this.height*s/c,u=a.near&&!r?Sc.strip.off:Sc.strip.on;a.near=!n&&l>u,a.t=r?+!!a.near:_.clamp(a.t+(a.near?o:-o),0,1)}let s=i.length;for(let e=0;e<s;e++){let t=i[e],n=t.corner?i[(e+s-1)%s]:t,r=t.corner?i[(e+1)%s]:t;a[e*2]=1-(1-Sc.near)*Cc(n.t),a[e*2+1]=1-(1-Sc.near)*Cc(r.t)}}open(e,t,n){let{runs:r,through:i}=this,a=e/Sc.time;i.fill(!1),this.count=0;let o=!1;for(let e of r)(t.x-e.x)*e.ox+(t.z-e.z)*e.oz>0&&(o=!0);for(let s of this.things){if(!s.seen){s.t=0,s.px=NaN;continue}s.seen=!1;let c=!(X(s.x-s.px,s.y-s.py,s.z-s.pz)<=Sc.jump.step+Sc.jump.speed*e);if(c)s.vx=s.vy=s.vz=0;else if(e>1e-5){let t=1-Math.exp(-e*30);s.vx+=((s.x-s.px)/e-s.vx)*t,s.vy+=((s.y-s.py)/e-s.vy)*t,s.vz+=((s.z-s.pz)/e-s.vz)*t}s.px=s.x,s.py=s.y,s.pz=s.z;let l=s.x-t.x,u=s.z-t.z,d=X(l,u),f=o&&d>.4?this.cross(t.x,t.z,l,u):-1,p=f<0?1/0:this.clear(t.y,s.y,this.k),m=f<0?1/0:this.clear(t.y,s.y+s.vy*Sc.ahead,this.step(f,t,s.x+s.vx*Sc.ahead,s.z+s.vz*Sc.ahead));if(s.wanted=Math.min(p,m)<(s.wanted&&!n&&!c?Sc.reach.off:Sc.reach.on),s.t=n||c?+!!s.wanted:_.clamp(s.t+(s.wanted?a:-a),0,1),f<0)continue;let h=this.holes[this.count++];h.dx=l/d,h.dz=u/d,h.far=d,h.lo=s.y-t.y,h.hi=s.y+s.tall-t.y,h.half=s.half,h.open=Cc(s.t);let g=r.length;i[f]=!0;let v=(f+g-1)%g,y=(f+1)%g;this.along<1.6&&this.face[v]>0&&(i[v]=!0),r[f].len-this.along<1.6&&this.face[y]>0&&(i[y]=!0)}}k=1;along=0;cross(e,t,n,r){for(let i=0;i<this.runs.length;i++){let a=this.runs[i],o=(e-a.x)*a.ox+(t-a.z)*a.oz,s=n*a.ox+r*a.oz;if(o<=0||s>=-1e-6)continue;let c=o/-s;if(c>1)continue;let l=(e+n*c-a.x)*a.dx+(t+r*c-a.z)*a.dz;if(!(l<0||l>a.len))return this.k=c,this.along=l,i}return-1}step(e,t,n,r){let i=this.runs[e],a=(t.x-i.x)*i.ox+(t.z-i.z)*i.oz;return a/(a-Math.min(-.05,(n-i.x)*i.ox+(r-i.z)*i.oz))}clear(e,t,n){return(e+(Math.max(0,t)-e)*n-this.height)/Math.max(.02,n)}gather(){let{side:e,through:t}=this,n=this.runs.length,r=!1;for(let i=0;i<n;i++)(e[i*2]<.999||e[i*2+1]<.999)&&(t[i]=!0),r||=t[i];if(this.from=0,this.span=0,!r)return;let i=0,a=0;for(let e=0;e<n;e++){if(!t[(e+n-1)%n])continue;let r=0;for(;r<n&&!t[(e+r)%n];)r++;r>i&&(i=r,a=(e+r)%n)}this.from=a,this.span=n-i}hole(e,t,n,r,i=!1){let a=i?Sc.softPipe:Sc.soft,o=t-this.ex,s=n-this.ey,c=r-this.ez,l=1;for(let e=0;e<this.count;e++){let t=this.holes[e],n=(o*t.dx+c*t.dz)/t.far;if(n<=.001)continue;let r=Math.max(0,Math.abs(o*t.dz-c*t.dx)/n-t.half),u=Math.max(0,t.lo-s/n,s/n-t.hi),d=Math.max(0,n-1)*t.far*2,f=Math.sqrt(r*r+u*u+d*d);l*=1-(i?1:t.open)*(1-_.smoothstep(f,0,a))}return(1-l)*this.face[e]}board(e,t,n){let r=this.runs[e],i=_.lerp(this.side[e*2],this.side[e*2+1],t);return _.lerp(i,Sc.hole,this.hole(e,r.x+r.dx*r.len*t,n,r.z+r.dz*r.len*t))}before(e,t,n){let r=this.cross(this.ex,this.ez,e-this.ex,n-this.ez);if(r<0)return 0;let i=this.ey+(t-this.ey)*this.k;return i>this.height||i<0?0:this.board(r,this.along/this.runs[r].len,i)}},Tc={slack:14*bs,rate:2.2,most:100*bs},Ec=class{yaw=0;held=!1;get holding(){return this.held}update(e,t,n){if(!Number.isFinite(t))return this.yaw;if(!n||!this.held)this.yaw=t;else{let n=xs(this.yaw,t),r=Math.sign(n)*Math.max(0,Math.abs(n)-Tc.slack),i=e>0?e:0;this.yaw+=_.clamp(r*(1-Math.exp(-i*Tc.rate)),-Tc.most*i,Tc.most*i)}return this.held=n,this.yaw}},Dc=8,Oc={uSide:{value:Array.from({length:Dc},()=>new J(1,1,0))},uHoleAt:{value:Array.from({length:9},()=>new r(0,1,1,0))},uHoleBox:{value:Array.from({length:9},()=>new r)},uHoles:{value:0},uWire:{value:1}};function kc(e,t){let{uSide:n,uHoleAt:r,uHoleBox:i,uHoles:a,uWire:o}=Oc;for(let t=0;t<Dc;t++)n.value[t].set(e.side[t*2],e.side[t*2+1],e.face[t]);a.value=e.count;for(let t=0;t<e.count;t++){let n=e.holes[t];r.value[t].set(n.dx,n.dz,n.far,n.open),i.value[t].set(n.lo,n.hi,n.half,0)}o.value=t}var Ac=`
  attribute float aRing;
  uniform vec3 uSide[${Dc}];
  varying float vSide;
  varying float vFace;
  varying vec3 vFadeAt;
`,jc=`
  {
    int sfRun = int(aRing);
    vSide = mix(uSide[sfRun].x, uSide[sfRun].y, aRing - float(sfRun));
    vFace = uSide[sfRun].z;
    vFadeAt = (modelMatrix * vec4(transformed, 1.0)).xyz;
  }
`,Mc=`
  uniform vec4 uHoleAt[9];
  uniform vec4 uHoleBox[9];
  uniform int uHoles;
  varying float vSide;
  varying float vFace;
  varying vec3 vFadeAt;
  /** Просвет в этой точке: always 1 — тает и тогда, когда борт этого человека не закрывает. */
  float sfHole(float soft, float always) {
    vec3 q = vFadeAt - cameraPosition;
    float left = 1.0;
    for (int i = 0; i < 9; i++) {
      if (i >= uHoles) break;
      vec4 a = uHoleAt[i];
      vec4 b = uHoleBox[i];
      float k = dot(q.xz, a.xy) / a.z;
      float to = 1.0 / max(k, 0.001);
      vec3 d = max(vec3(abs(q.x * a.y - q.z * a.x) * to - b.z, max(b.x - q.y * to, q.y * to - b.y), (k - 1.0) * a.z * ${2 .toFixed(1)}), 0.0);
      left *= 1.0 - max(a.w, always) * (1.0 - smoothstep(0.0, soft, length(d)));
    }
    return (1.0 - left) * vFace;
  }
  /** lift — насколько плотнее полотна борта: верхняя кромка и столбы держат форму коробки. */
  float sfShow(float lift, float hole) {
    return mix(vSide + (1.0 - vSide) * lift, ${Sc.hole.toFixed(2)} + 0.05 * lift, hole);
  }
`,Nc={board:Sc.soft.toFixed(2),pipe:Sc.softPipe.toFixed(2)};function Pc(e){for(let t of[`uSide`,`uHoleAt`,`uHoleBox`,`uHoles`,`uWire`])e[t]=Oc[t]}var Fc={exposure:1,near:0,far:0,mirrorEvery:1,mirrorPeople:!0,people:1};function Ic(){Fc.exposure=1,Fc.near=Fc.far=0,Fc.mirrorEvery=1,Fc.mirrorPeople=!0,Fc.people=1}var Lc={uSeeBall:{value:new r(0,-50,0,0)}},Rc={radius:.7,core:.32,left:.15},zc=`varying vec3 vSeeAt;`,Bc=`vSeeAt = (modelMatrix * vec4(transformed, 1.0)).xyz;`,Vc=`
  uniform vec4 uSeeBall;
  varying vec3 vSeeAt;
  /** Сколько оставить от непрозрачности нити. */
  float sfSee() {
    vec3 ray = uSeeBall.xyz - cameraPosition;
    float far = max(length(ray), 0.001);
    vec3 dir = ray / far;
    vec3 q = vSeeAt - cameraPosition;
    float along = dot(q, dir);
    float off = length(q - dir * along);
    float before = 1.0 - smoothstep(far - 0.1, far + 0.12, along);
    float hole = (1.0 - smoothstep(${Rc.core.toFixed(2)}, ${Rc.radius.toFixed(2)}, off)) * before * uSeeBall.w * ${(1-Rc.left).toFixed(2)};
    float lens = smoothstep(0.35, 1.5, length(q));
    return (1.0 - hole) * mix(1.0, lens, uSeeBall.w);
  }
`,Hc=new F().makeScale(-1,1,1),Uc=new F().makeScale(1,-1,1);function Wc(e,t){return t.copy(Uc).multiply(e).multiply(Hc)}var Gc=new r,Kc=new r;function qc(e,t,n,r=0){let i=t.elements,[a,o,s]=[i[4],i[5],i[6]],c=i[4]*r+i[12],l=i[5]*r+i[13],u=i[6]*r+i[14];Gc.set(a,o,s,-(a*c+o*l+s*u));let d=e.elements;Kc.set((Math.sign(Gc.x)+d[8])/d[0],(Math.sign(Gc.y)+d[9])/d[5],-1,(1+d[10])/d[14]);let f=2/Gc.dot(Kc),p=Gc.x*f,m=Gc.y*f,h=Gc.z*f+1,g=Gc.w*f;d[2]=p,d[6]=m,d[10]=h,d[14]=g,n.set(-p/d[0]/g,-m/d[5]/g,1/g,h/g)}function Jc(e,t,n){let r=[],i=0;for(let a=1;a<=n;a++){let n=Math.max(4,Math.round(e/2**a)),o=Math.max(4,Math.round(t/2**a));r.push({x:0,y:i,w:n,h:o}),i+=o+2}return{width:r[0].w,height:i-2,rects:r}}function Yc(e,t,n,r){let i=e.elements,a=t.elements,o=X(i[12]-a[12],i[13]-a[13],i[14]-a[14]),s=i[8]*a[8]+i[9]*a[9]+i[10]*a[10],c=Math.abs(n.elements[5]-r.elements[5])/Math.max(1e-6,Math.abs(r.elements[5]));return!(o<.6&&s>.999&&c<.02)}var Xc={tReflect:{value:null},tReflectBlur:{value:null},uReflectMatrix:{value:new F},uReflectTexel:{value:new z(1,1)},uReflectRects:{value:[new r,new r,new r]},uReflect:{value:0},uReflectLamps:{value:1}},Zc=1,Qc=9,$c=3,el=`
  uniform float uReflectLamps;
  vec3 sfLamps(vec3 c) {
    float peak = max(c.r, max(c.g, c.b));
    c *= 1.0 + 8.0 * uReflectLamps * smoothstep(0.5, 1.6, peak);
    return c * (${Qc.toFixed(1)} / max(peak * 9.0, ${Qc.toFixed(1)}));
  }
`,tl=`
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,nl=`
  precision highp float;
  uniform sampler2D tSrc;
  uniform sampler2D tDepth;
  uniform vec4 uRect;   // откуда читаем: угол и размер
  uniform vec2 uHalf;   // полпикселя источника — чтобы не залезть к соседней ступени
  uniform vec2 uStep;   // шаг размытия (в долях источника)
  uniform float uFirst; // 1 — первый проход: взять глубину, срезать пересвет
  uniform vec4 uDepthRow; // строка матрицы: 1/расстояние = uDepthRow · (x, y, z, 1)
  varying vec2 vUv;
  ${el}

  vec4 tap(float k) {
    vec2 uv = clamp(uRect.xy + vUv * uRect.zw + uStep * k, uRect.xy + uHalf, uRect.xy + uRect.zw - uHalf);
    vec4 c = texture2D(tSrc, uv);
    if (uFirst > 0.5) {
      float z = texture2D(tDepth, uv).x;
      c.a = max(dot(uDepthRow, vec4(uv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0)), 0.0);
      c.rgb = sfLamps(c.rgb);
    }
    return max(c, vec4(0.0));
  }

  void main() {
    // девять выборок гауссова ядра (σ = 2 шага)
    vec4 s = tap(0.0) * 0.2042;
    s += (tap(1.0) + tap(-1.0)) * 0.1802;
    s += (tap(2.0) + tap(-2.0)) * 0.1238;
    s += (tap(3.0) + tap(-3.0)) * 0.0663;
    s += (tap(4.0) + tap(-4.0)) * 0.0276;
    gl_FragColor = s;
  }
`,rl=class{height=420;on=!1;hdr=!0;mirror=null;atlas=null;scratch=null;rects=[];camera=new le;blurScene=new Nt;blurCamera=new R;material;size=new z;every=1;skipped=0;hidden=[];lastView=new F;lastProjection=new F;constructor(){let e=new f;e.setAttribute(`position`,new U(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.material=new at({vertexShader:tl,fragmentShader:nl,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},tDepth:{value:null},uRect:{value:new r(0,0,1,1)},uHalf:{value:new z},uStep:{value:new z},uFirst:{value:0},uDepthRow:{value:new r},uReflectLamps:Xc.uReflectLamps}});let t=new V(e,this.material);t.frustumCulled=!1,this.blurScene.add(t),this.camera.matrixAutoUpdate=!1,this.camera.userData.mirror=!0}get enabled(){return this.on}set enabled(e){e!==this.on&&(this.on=e,e||this.release())}setQuality(e,t=1){this.every=Math.max(1,Math.round(t)),this.height=e>0?Math.min(720,Math.max(128,Math.round(e))):0,this.height||this.release()}release(){this.skipped=0,this.mirror?.depthTexture?.dispose(),this.mirror?.dispose(),this.atlas?.dispose(),this.scratch?.dispose(),this.mirror=this.atlas=this.scratch=null,Xc.uReflect.value=0,Xc.tReflect.value=Xc.tReflectBlur.value=null}resize(e,t){let n=this.height,r=Math.max(64,Math.min(1100,Math.round(n*t/8)*8));if(this.mirror&&this.mirror.width===r&&this.mirror.height===n)return;if(Xc.uReflect.value=0,!this.mirror){let t=e.extensions;this.hdr=t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`);let i={type:this.hdr?Lt:Ie,minFilter:d,magFilter:d,generateMipmaps:!1};this.mirror=new re(r,n,{...i,depthBuffer:!0}),this.mirror.depthTexture=new Ot(r,n,Jt),this.atlas=new re(1,1,{...i,depthBuffer:!1}),this.scratch=new re(1,1,{...i,depthBuffer:!1})}let i=Jc(r,n,$c);this.rects=i.rects,this.mirror.setSize(r,n),this.atlas.setSize(i.width,i.height),this.scratch.setSize(i.rects[0].w,i.rects[0].h),Xc.tReflect.value=this.mirror.texture,Xc.tReflectBlur.value=this.atlas.texture,Xc.uReflectTexel.value.set(1/r,1/n),i.rects.forEach((e,t)=>Xc.uReflectRects.value[t].set(e.x/i.width,e.y/i.height,e.w/i.width,e.h/i.height))}render(e,t,n){n.updateMatrixWorld(),e.getDrawingBufferSize(this.size);let r=n.matrixWorld.elements[13],i=-n.matrixWorld.elements[9];if(!this.on||!this.height||r<.02||i<-.97||!(n.aspect>0)||this.size.x<2||this.size.y<2){Xc.uReflect.value=0;return}if(this.resize(e,n.aspect),Xc.uReflect.value>0&&this.skipped+1<Math.max(this.every,Fc.mirrorEvery)&&!Yc(this.lastView,n.matrixWorld,this.lastProjection,n.projectionMatrix)){this.skipped++;return}this.skipped=0,this.lastView.copy(n.matrixWorld),this.lastProjection.copy(n.projectionMatrix);let a=this.mirror,o=this.camera;Wc(n.matrixWorld,o.matrixWorld),o.matrix.copy(o.matrixWorld),o.matrixWorldInverse.copy(o.matrixWorld).invert(),o.matrixWorldAutoUpdate=!1,o.near=n.near,o.far=n.far,o.projectionMatrix.copy(n.projectionMatrix),o.projectionMatrixInverse.copy(n.projectionMatrixInverse),o.layers.mask=n.layers.mask&-9,Xc.uReflectMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse);let s=this.material.uniforms.uDepthRow.value;qc(o.projectionMatrix,o.matrixWorldInverse,s);let c=e.getRenderTarget(),l=e.shadowMap.autoUpdate,u=e.autoClear,d=Xc.uReflect.value;e.shadowMap.autoUpdate=!1,e.autoClear=!0,Xc.uReflect.value=0,Fc.mirrorPeople||this.hidePeople(t),e.setRenderTarget(a),e.render(t,o);for(let e of this.hidden)e.visible=!0;this.hidden.length=0,this.blur(e),e.setRenderTarget(c),e.shadowMap.autoUpdate=l,e.autoClear=u,Xc.uReflect.value=d||1}hidePeople(e){e.traverseVisible(e=>{e.layers.isEnabled(Zc)&&this.hidden.push(e)});for(let e of this.hidden)e.visible=!1}blur(e){let t=this.mirror,n=this.atlas,r=this.scratch,i=this.material.uniforms;e.autoClear=!1;for(let a=0;a<this.rects.length;a++){let o=this.rects[a],s=a?this.rects[a-1]:{x:0,y:0,w:t.width,h:t.height},c=a?n.width:t.width,l=a?n.height:t.height;i.tSrc.value=a?n.texture:t.texture,i.tDepth.value=a?null:t.depthTexture,i.uFirst.value=+!a,i.uRect.value.set(s.x/c,s.y/l,s.w/c,s.h/l),i.uHalf.value.set(.5/c,.5/l),i.uStep.value.set(1.1/c,0),r.viewport.set(0,0,o.w,o.h),e.setRenderTarget(r),e.render(this.blurScene,this.blurCamera),i.tSrc.value=r.texture,i.tDepth.value=null,i.uFirst.value=0,i.uRect.value.set(0,0,o.w/r.width,o.h/r.height),i.uHalf.value.set(.5/r.width,.5/r.height),i.uStep.value.set(0,(a?1.7:1.3)/r.height),n.viewport.set(o.x,o.y,o.w,o.h),e.setRenderTarget(n),e.render(this.blurScene,this.blurCamera)}i.tSrc.value=i.tDepth.value=null}dispose(){this.release()}},il=7;function al(e,t,n,r,i){let a=n.length-1,o=n[a],s=t.getIndex();if(!s||s.count!==o)throw Error(`${e}: участки не сходятся с индексом`);let c=new(t.getAttribute(`position`).count>65535?Uint32Array:Uint16Array)(o*2);for(let e=0;e<o;e++)c[e]=c[e+o]=s.getX(e);t.setIndex(new U(c,1));let l=new f;for(let[e,n]of Object.entries(t.attributes))l.setAttribute(e,n);l.setIndex(t.getIndex());let u=new Ct;u.name=e;let d=(t,n)=>{let r=new V(t,n);return r.name=e,r.receiveShadow=!0,r.frustumCulled=!1,u.add(r),r},p=d(t,r),m=d(l,i);i.transparent=!0,i.depthWrite=!1,m.renderOrder=il,m.layers.set(3);let h={group:u,show(e,t){let r=(e,t,r)=>{if(e.visible=r>0,!e.visible)return;let i=n[t%a],s=t%a+r;e.geometry.setDrawRange(i,(s>a?o+n[s-a]:n[s])-i)};r(m,e,t),r(p,e+t,a-t)}};return h.show(0,0),u.userData.ring=h,h}function ol(e){let t=[];return e.traverse(e=>e.userData.ring&&t.push(e.userData.ring)),t}function sl(e){let t=[0];for(let n of e)t.push(t[t.length-1]+n);return t}var{halfWidth:cl,halfLength:ll}=Y,ul=Y.goal.line,dl=rn.radius*2,fl=e=>_.clamp(e,-cl+.6,cl-.6),pl=e=>_.clamp(e,-ll+.7,ll-.7),ml=(e,t,n)=>{let r=_.clamp((e-t)/Math.max(.01,n-t),0,1);return r*r*(3-2*r)-.5},hl=new J;function gl(e,t,n,r,i,a){a.set(0,0,0);for(let o=-3;o<=3;o++)a.add(e.buf.pointAt(t,_.clamp(n+o/3*i,e.buf.start,e.buf.end),r,hl));return a.multiplyScalar(1/7)}var _l=new J,vl=(e,t,n,r,i={})=>({name:e,k:t,who:`ball`,size:n,eye:r,...i}),yl=[1,-1].flatMap(e=>[vl(`shoulder`,e,.066,(t,n,r,i,a)=>{gl(t,t.scorer,Math.min(n,t.kickT),0,.5,a),a.set(fl(a.x-t.dx*3+t.dz*1.2*e),1.85,pl(a.z-t.dz*3-t.dx*1.2*e))}),vl(`ground`,e,.075,(t,n,r,i,a)=>{let o=ml(n,r,i)*.5;a.set(fl(t.kick.x+t.dz*2.7*e-t.dx*(.9+o)),.34,pl(t.kick.z-t.dx*2.7*e-t.dz*(.9+o)))}),vl(`ground-front`,e,.07,(t,n,r,i,a)=>{let o=ml(n,r,i)*.4;a.set(fl(t.kick.x+t.dx*(2.6+o)+t.dz*2.1*e),.4,pl(t.kick.z+t.dz*(2.6+o)-t.dx*2.1*e))}),vl(`side`,e,.064,(t,n,r,i,a)=>{let o=ml(n,r,i)*.8,s=t.kick.x+t.dx*2,c=t.kick.z+t.dz*2;a.set(fl(s+t.dz*6*e+t.dx*o),1.25,pl(c-t.dx*6*e+t.dz*o))}),vl(`side-high`,e,.064,(t,n,r,i,a)=>{let o=ml(n,r,i)*.8,s=t.kick.x+t.dx*1.2,c=t.kick.z+t.dz*1.2;a.set(fl(s+t.dz*4.6*e+t.dx*o),3.3,pl(c-t.dx*4.6*e+t.dz*o))}),vl(`corner`,e,.064,(t,n,r,i,a)=>a.set((2.85-ml(n,r,i)*.3)*e,2.25,(ul+.15)*t.side)),vl(`above`,e,.064,(t,n,r,i,a)=>a.set((1.15-ml(n,r,i)*.4)*e,2.75,(ul+.55)*t.side)),vl(`post`,e,.064,(t,n,r,i,a)=>a.set((3.9-ml(n,r,i)*.4)*e,.95,(ul-2.7)*t.side)),vl(`crane`,e,.064,(t,n,r,i,a)=>a.set((6-ml(n,r,i)*.7)*e,4.3,(ul-6.2)*t.side),{wide:!0}),vl(`over`,e,.064,(t,n,r,i,a)=>{let o=ml(n,r,i)*.8;a.set(fl(t.kick.x-t.dx*(5-o)+t.dz*1.8*e),3.7,pl(t.kick.z-t.dz*(5-o)-t.dx*1.8*e))}),vl(`low-net`,e,.075,(t,n,r,i,a)=>a.set((2.3-ml(n,r,i)*.35)*e,.42,(ul-1.9)*t.side)),vl(`net-high`,e,.065,(t,n,r,i,a)=>a.set((2.6-ml(n,r,i)*.4)*e,2.9,(ul-2.6)*t.side)),vl(`face`,e,.56,(t,n,r,i,a)=>bl(t,r,i,3.3-ml(n,r,i)*.4,.75*e,1.45,a),{who:`scorer`}),vl(`face-wide`,e,.52,(t,n,r,i,a)=>bl(t,r,i,4.6-ml(n,r,i)*.5,2*e,1.7,a),{who:`scorer`}),vl(`face-low`,e,.5,(t,n,r,i,a)=>bl(t,r,i,3.5,(1.6-ml(n,r,i)*.5)*e,.6,a),{who:`scorer`})]);function bl(e,t,n,r,i,a,o){let s=(t+n)/2,c=e.buf.headingAt(e.scorer,s),l=Math.sin(c),u=Math.cos(c);gl(e,e.scorer,s,0,.4,o),o.set(fl(o.x+l*r+u*i),a,pl(o.z+u*r-l*i))}var xl=.17,Sl=[.07,.24,.38,.24,.07];function Cl(e,t,n,r){return t.who===`scorer`?(gl(e,e.scorer,n,1,.25,r),r.y-=.35,r):e.buf.ballAt(n,r)}var wl=new J,Tl=new J,El=new J;function Dl(e,t,n,r,i,a){if(t.eye(e,n,r,i,wl),a.pos.copy(wl),t.who===`scorer`){Cl(e,t,n,Tl);let r=Math.max(1,Tl.distanceTo(wl));return a.fov=_.clamp(2*Math.atan(1.95/(2*t.size*r))/bs,20,62),Ts(a,Tl.x,Math.max(.95,Tl.y-.1),Tl.z),r}Tl.set(0,0,0);let o=0;for(let t=-2;t<=2;t++)e.buf.ballAt(_.clamp(n+t/2*xl,e.buf.start,e.buf.end),_l),Tl.addScaledVector(_l,Sl[t+2]),o+=_l.y*Sl[t+2];e.buf.ballAt(_.clamp(n,e.buf.start,e.buf.end),El);let s=Math.max(.8,Tl.distanceTo(wl),El.distanceTo(wl)),c=dl/t.size;a.fov=_.clamp(2*Math.atan(c/(2*s))/bs,10,54);let l=2*s*Math.tan(a.fov*bs/2),u=_.smoothstep(n,e.kickT,e.kickT+.25)*.14,d=_.clamp(-Tl.x,-l,l),f=_.clamp(e.side*ul-Tl.z,-l,l);return Ts(a,Tl.x+d*u,o+l*(.17-.44*_.smoothstep(o,.9,2.6)),Tl.z+f*u),Math.max(.5,El.distanceTo(wl))}var Ol=1.4,kl=class{pose=vs();from=vs();solver=new $s;cut=null;glide=0;frame={focus:8,dof:0,wide:!1,mesh:!0};filming=!1;get active(){return this.filming}update(e,t,n,r){let i=t.active?t.current:null;if(!i?.view||!i.story)return this.stop(),null;i!==this.cut&&(this.cut&&i.glide?(ys(this.from,this.pose),this.glide=1):this.glide=0,this.cut=i);let a=i.story,{pose:o}=this,s=Dl(a,i.view,a.goalT+t.now,a.goalT+i.from,a.goalT+i.to,o);if(this.glide>0){let t=this.glide,n=t*t*(3-2*t);o.pos.lerp(this.from.pos,n),o.yaw+=xs(o.yaw,this.from.yaw)*n,o.pitch+=(this.from.pitch-o.pitch)*n,o.fov+=(this.from.fov-o.fov)*n,this.glide=Math.max(0,t-e/(i.glide||.6))}if(i.view.who===`ball`&&this.glide>0){let e=Math.max(.5,o.pos.distanceTo(r));o.fov=Math.min(o.fov,Math.atan(rn.radius/(.06*e))*360/Math.PI)}i.view.who===`ball`&&this.solver.hold(o,r,n.aspect),n.near=.12,n.fov=0,ws(o,n),n.updateMatrixWorld(),this.filming=!0;let{frame:c}=this;return c.focus=s,c.dof=.2,c.wide=!1,Fc.exposure=1,Fc.near=Math.max(.6,s-2.6),Fc.far=s+9,Fc.mirrorEvery=i.view.wide?2:1,Fc.people=.6,Fc.mirrorPeople=!i.view.wide&&o.pos.y<Ol,c}stop(){this.cut=null,this.glide=0,this.filming&&Ic(),this.filming=!1}},Al=new J;function jl(e){return e.getWorldDirection(Al),X(Al.x,Al.z)>1e-4?Math.atan2(-Al.x,-Al.z):Math.PI/2}function Ml(e,t){let n=-Math.sin(e),r=-Math.cos(e);return{x:-r*t.x+n*t.y,z:n*t.x+r*t.y}}function Nl(e,t,n){let r=-Math.sin(e),i=-Math.cos(e);return{x:-i*t+r*n,y:r*t+i*n}}function Pl(e,t,n){let r=Ml(e,t);n.active=t.active,n.sprint=t.sprint,n.press=t.press,n.x=r.x,n.z=r.z}function Fl(e,t,n){let r=Ml(e,t),i=-r.x*Math.cos(n)+r.z*Math.sin(n);return Math.abs(i)<.25?0:i>0?1:-1}function Il(e,t,n){return t===0?0:(Fl(e,{x:Math.sign(t),y:0},n)||Math.sign(t))*Math.abs(t)}var Ll={from:9,to:17},Rl={ball:2.4,near:1.6,far:3};function zl(e,t,n=null){let{vel:r}=t.ball,i=n?n.ball:t.ball.pos;e.ball.x=i.x,e.ball.y=i.y,e.ball.z=i.z,e.vel.x=r.x,e.vel.y=r.y,e.vel.z=r.z;let{pilot:a,owner:o}=t,s=a?a.player:null;if(e.hasMe=!!s,s){let t=n?n.people[s.id].at:s.ath;e.me.x=t.x,e.me.z=t.z}let c=a?.aimAt;if(e.hasMate=!!c,c){let t=n?n.people[c.id].at:c.ath;e.mate.x=t.x,e.mate.z=t.z}let l=o?o.team:t.receiver?t.receiver.team:-1;if(e.attack=l===0?-1:+(l===1),e.long=o||t.keeperHolds?0:_.smoothstep(X(r.x,r.z),Ll.from,Ll.to),e.duel=0,s&&!t.keeperHolds&&X(i.x-e.me.x,i.z-e.me.z)<Rl.ball){let r=1/0;for(let i of t.players){if(i.team===s.team||i.role===`keeper`)continue;let t=n?n.people[i.id].at:i.ath;r=Math.min(r,X(t.x-e.me.x,t.z-e.me.z))}e.duel=1-_.smoothstep(r,Rl.near,Rl.far)}}var Bl=/^(bark|birch|leaves|twigs)_s$/,Vl={tall:1.8,half:.4},Hl=class{root;smooth;match;operator=new kl;look;stick=new Ec;last=`side`;pad=null;state=Es();seen=null;measured=!1;wait=0;near={rings:[],side:[],end:[],wires:null};sight=new wc;glass=null;onChange;constructor(e,t,n,r){this.root=e,this.smooth=n;let i=Wo(t);this.match=new yc(i),this.look=new ss(i);let a=cc();this.match.settings=a,r===`behind`?this.match.setMode(`goal`,!1):oc(r)&&this.match.setMode(r,!1),a.mode!==`free`&&(this.last=a.mode)}get mode(){return this.match.mode}get view(){return this.match.settings.views[this.mode]}setMode(e){oc(e)&&(this.match.setMode(e,this.smooth),e!==`free`&&(this.last=e),this.save())}setView(e){this.match.setView(e),this.save()}resetView(){this.setView(this.mode===`free`?fc(NaN,NaN):{zoom:1,height:0})}save(){lc(this.match.remember()),this.onChange?.()}setYard(e,t){let n=Wo(e);this.match.setYard(n),this.look.setYard(n);let r=[],i=[];t.traverse(e=>{e.name.startsWith(`nearSide`)&&r.push(e),Bl.test(e.name)&&i.push(e)}),this.near={rings:ol(t),side:r,end:i,wires:t.getObjectByName(`crossWires`)??null}}resize(e,t){this.match.resize(e,t),this.remeasure()}remeasure(){this.measured=!1,this.wait=0}heading(e){return this.stick.holding?this.stick.yaw:jl(e)}play(e,t,n,r){if(!this.measured&&!r&&(this.wait-=e)<=0){this.wait=.5;let e=n?xc(this.root):null;e&&(this.match.setButtons(e),this.measured=!0)}n&&this.mode===`free`&&(this.pad??=_s(this.root,()=>this.match.free,this.glass,{back:()=>this.setMode(this.last),moved:()=>this.save()})),this.pad?.show(n&&this.mode===`free`),zl(this.state,t.sim,t.replay.active?null:this.seen??={ball:t.ballMesh.position,people:t.views}),this.match.update(e,this.state)}film(e,t,n){return this.look.active?(this.operator.stop(),null):this.operator.update(e,n.replay,t,n.ballMesh.position)}sync(e){let t=this.match.camera;return e.position.copy(t.position),e.quaternion.copy(t.quaternion),e.fov===t.fov&&e.aspect===t.aspect&&e.near===t.near?!1:(e.fov=t.fov,e.near=t.near,e.aspect=t.aspect,e.updateProjectionMatrix(),!0)}clear(e,t,n,r,i,a,o=!0){let{rings:s,side:c,end:l,wires:u}=this.near,{sight:d}=this,f=n.ballMesh.position;d.put(0,f.x,f.y-rn.radius,f.z,rn.radius*2,rn.radius);for(let e=0;e<n.humanRoots.length;e++){let t=n.humanRoots[e].position;d.put(e+1,t.x,t.y,t.z,Vl.tall,Vl.half)}d.update(e,t.position,i&&r),kc(d,+!!o);for(let e of s)e.show(d.from,d.span);let{x:p,z:m}=t.position,{moving:h}=this.match,g=!r&&!i&&m>16.6&&(h||this.mode===`goal`||this.mode===`follow`);for(let e of l)e.visible=!g;let _=i||p<10.4;for(let e of c)e.visible=_;if(u&&(u.visible=!r&&(i||this.mode===`goal`||this.mode===`follow`)),!r){let e=i||this.mode===`side`&&!h;Fc.mirrorPeople=e,Fc.people=e?1:h?.5:.75}Lc.uSeeBall.value.set(f.x,f.y,f.z,a)}};function Ul(e,t){e.setRadio(t.radio),t.follow(e.songAt);let{rover:n}=t;for(let r=t.takeCue();r;r=t.takeCue())e.car(r,{x:n.x,y:.8,z:n.z})}function Wl({match:e,hud:t,camera:n,heading:r,renderer:i,frame:a,debug:o}){let s=0,c={debug:{...o,camera:n},match:e,hud:t,step(e=1,t=1/30){for(let n=0;n<e;n++)s+=t,a(t,s,t)},ball(t,n){let r=e.sim;(r.keeperHolds||r.owner&&X(t-r.owner.ath.x,n-r.owner.ath.z)>1.7)&&r.clearPossession(),e.ball.place(t,n,.12)},state(){let t=e.sim;return{me:e.controlledPos,ball:{...e.ball.pos},haveBall:e.youHaveBall,score:e.score,clock:e.clock,phase:e.replay.active?`replay`:t.phase,stamina:e.stamina.value,players:t.players.map(e=>({id:e.id,team:e.team,role:e.role,number:e.number,x:e.ath.x,z:e.ath.z,action:e.action?.kind??null})),owner:t.owner?.id??null}},steer(n,i,a=!1){let o=e.controlledPos;if(!o)return;let s=X(n-o.x,i-o.z)||1,c=Nl(r(),(n-o.x)/s,(i-o.z)/s);t.stick.active=!0,t.stick.x=c.x,t.stick.y=c.y,t.stick.sprint=a,t.poseStick(c)},release(){t.stick.active=!1,t.stick.x=t.stick.y=0,t.stick.sprint=t.stick.press=!1,t.poseStick(null)},shoot:t=>e.shoot(t),pass:()=>e.pass(),through:()=>e.through(),chip:()=>e.chip(),feint:(t=0)=>e.feint(t),tackle:(t=!1)=>e.tackle(t),press:e=>t.stick.press=e,difficulty:t=>e.setDifficulty(t),log:()=>e.log,playLog:t=>e.playLog(t),replay:t=>e.playReplay(t),info:()=>({calls:i.info.render.calls,triangles:i.info.render.triangles,textures:i.info.memory.textures,geometries:i.info.memory.geometries})};window.__sf=c}var Gl=230,Kl=13,ql=1.1,Jl=.055,Yl=class{stiff;damp;air;most;offset=new J;qx=0;qy=0;qz=0;vx=0;vy=0;vz=0;on=!1;fresh=!1;constructor(e=Gl,t=Kl,n=ql,r=Jl){this.stiff=e,this.damp=t,this.air=n,this.most=r}update(e,t,n,r){if(!(e>0)||!Number.isFinite(t+n+r))return;if(!this.on||X(t-this.qx,n-this.qy,r-this.qz)>.6){this.on=this.fresh=!0,this.qx=this.px=t,this.qy=this.py=n,this.qz=this.pz=r,this.vx=this.vy=this.vz=0,this.offset.set(0,0,0);return}let i=(t-this.px)/e,a=(n-this.py)/e,o=(r-this.pz)/e;this.fresh&&(this.fresh=!1,this.vx=i,this.vy=a,this.vz=o);let{stiff:s,damp:c,air:l}=this,u=Math.max(1,Math.ceil(Math.min(e,.1)/.009)),d=Math.min(e,.1)/u;for(let e=1;e<=u;e++){let f=e/u,p=this.px+(t-this.px)*f,m=this.py+(n-this.py)*f,h=this.pz+(r-this.pz)*f;this.vx+=(s*(p-this.qx)+c*(i-this.vx)-l*this.vx)*d,this.vy+=(s*(m-this.qy)+c*(a-this.vy))*d,this.vz+=(s*(h-this.qz)+c*(o-this.vz)-l*this.vz)*d,this.qx+=this.vx*d,this.qy+=this.vy*d,this.qz+=this.vz*d}let f=this.qx-t,p=this.qy-n,m=this.qz-r,h=Math.min(1,this.most/Math.max(1e-6,X(f,p,m)));this.offset.set(f*h,p*h,m*h),this.px=t,this.py=n,this.pz=r}px=0;py=0;pz=0},Xl=new Map;function Zl(e,t){if(!t)return;let n=new Yl;Xl.set(e,{sway:n,chest:t}),e.addEventListener(`removed`,()=>Xl.delete(e));let r=e.onBeforeRender;e.onBeforeRender=function(...t){r.apply(e,t);let i=t[4].userData.sway;if(!i)return;let a=e.matrixWorld.elements,{x:o,y:s,z:c}=n.offset,l=1/Math.max(1e-6,a[0]*a[0]+a[1]*a[1]+a[2]*a[2]);i.value.set((a[0]*o+a[1]*s+a[2]*c)*l,(a[4]*o+a[5]*s+a[6]*c)*l,(a[8]*o+a[9]*s+a[10]*c)*l)}}function Ql(e){for(let{sway:t,chest:n}of Xl.values()){let r=n.matrixWorld.elements;t.update(e,r[12],r[13],r[14])}}var $l=(e,t)=>e.replace(`#include <common>`,`#include <common>
uniform vec3 uSway;`).replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
  {
    float hem = 0.0;
    if ( uv.y < 0.5 ) hem = uv.x < 0.875 ? 1.0 - smoothstep( 0.10, 0.52, position.y ) : 0.0;
    else if ( uv.y < 0.71875 ) hem = uv.x < 0.375 ? 0.75 * smoothstep( 0.54, 0.71, uv.y ) : 0.0;
    ${t?``:`else hem = uv.x < 0.4375 ? 0.8 * smoothstep( 0.76, 1.0, uv.y ) : 0.0;`}
    // складки: край идёт волной, а не доской; к телу ткань почти не прижать
    float fold = 1.0 + 0.45 * sin( position.x * 41.0 + position.z * 33.0 );
    float away = dot( normalize( objectNormal ), normalize( uSway + vec3( 0.0, 1e-5, 0.0 ) ) );
    transformed += uSway * hem * hem * fold * mix( 0.12, 1.0, smoothstep( -0.35, 0.35, away ) );
  }`),eu={calm:[.13,.19,.25,.32,.22,.29,.36,.42,.03,.02,.04,.22],run:[.3,.38,.47,.55,.55,.64,.72,.76,.01,.1,0,.36],open:[.08,.11,.16,.21,.2,.25,.29,.32,.08,-.08,.12,.2],spread:[-.1,-.07,-.03,.03,.12,.14,.17,.2,.2,-.2,.36,.05],fist:[1.55,1.56,1.55,1.52,2.08,2.1,2.08,1.98,-.1,.05,.78,1.1],point:[.05,1.56,1.55,1.52,.06,2.1,2.08,1.98,0,.05,.78,1.1],ball:[.2,.24,.28,.32,.4,.42,.44,.46,.17,.25,.08,.35],flat:[.04,.05,.07,.1,.12,.14,.16,.18,.04,0,.05,.2]},tu=[[/^(joyFists|joyJump|joyArms|celebrate|happy|cheer|savePunch)/,`fist`],[/^joyPoint/,`point`],[/^(joyClap|joyFive|applaud)/,`flat`],[/^(joyPlane|joyWave|joyHug|joyDance|tackle|slide|fall|stumble|kick|pass|block|saveLeg|feint)/,`spread`],[/^(save|pickUp|throw)/,`ball`],[/^(joyHeart|sadHips|sadKnees|fanRub)/,`calm`],[/^(sad|slump|fanPockets)/,`calm`]],nu=e=>tu.find(([t])=>t.test(e))?.[1]??null,ru=()=>({run:0,fast:0,brace:0,ready:0,clip:``,clipW:0,ball:0}),iu=[`Index`,`Middle`,`Ring`,`Pinky`],au=[1.25,.25,-.8,-1.7],ou=9,su=[1500,46,.5,.045],cu=.1,lu=30,uu=.45,du=.15,fu=.45,pu=new J(0,1,0),mu=new J(0,0,1),hu=new J,gu=new K,_u=new Float64Array(12),vu=(e,t,n)=>{if(n>.001)for(let r=0;r<12;r++)e[r]+=(t[r]-e[r])*Math.min(1,n)},yu=(e,t)=>e.matrixWorld.elements[13]>t.matrixWorld.elements[13],bu=class{cues=ru();hands=[];t=0;constructor(e,t){for(let n of[`Left`,`Right`]){let r=t=>[...iu,`Thumb`].map(r=>e[`${n}${r}${t}`]),[i,a]=[r(1),r(2)],o=i[1].quaternion;this.hands.push({side:n===`Left`?1:-1,bone:e[`${n}Hand`],palm:e[`${n}Palm`],elbow:e[`${n}ForeArm`],one:i,two:a,restOne:i.map(e=>e.quaternion.clone()),restTwo:a.map(e=>e.quaternion.clone()),along:new J(1,0,0).applyQuaternion(o),inner:new J(0,1,0).applyQuaternion(o),across:new J(0,0,1).applyQuaternion(o),now:Float64Array.from(eu.calm),lag:new Yl(...su),bend:0,yaw:0,phase:t*(n===`Left`?7.13:11.7)%6.28})}}snap(e){for(let t of this.hands)this.aim(t),t.now.set(e?eu[e]:_u),t.bend=t.yaw=0,this.write(t)}update(e){if(!(e>0))return;this.t+=e;let t=1-Math.exp(-e*ou*(1+this.cues.brace));for(let n of this.hands){this.aim(n);for(let e=0;e<12;e++)n.now[e]+=(_u[e]-n.now[e])*t;this.hang(n,e),this.write(n)}}aim(e){let t=this.cues;_u.set(eu.calm),vu(_u,eu.run,t.run*(.7+.3*t.fast)),vu(_u,eu.open,t.ready*(1-.6*t.run)),vu(_u,eu.spread,t.brace);let n=t.clip?nu(t.clip):null;n===`point`&&!yu(e.bone,e.elbow)&&(n=`run`),n&&vu(_u,eu[n],t.clipW),vu(_u,eu.ball,t.ball);let r=.05*(1-t.clipW)*(1-t.ball);for(let t=0;t<4;t++)_u[t]+=r*Math.sin(this.t*.9+e.phase+t*.7)}hang(e,t){let n=e.bone.matrixWorld.elements;hu.copy(e.along).multiplyScalar(cu).applyMatrix4(e.bone.matrixWorld),e.lag.update(t,hu.x,hu.y,hu.z);let{x:r,y:i,z:a}=e.lag.offset,o=Math.hypot(n[0],n[1],n[2])||1,s=e=>(hu.set(e.x*n[0]+e.y*n[4]+e.z*n[8],e.x*n[1]+e.y*n[5]+e.z*n[9],e.x*n[2]+e.y*n[6]+e.z*n[10]).multiplyScalar(1/o),(hu.x*r+hu.y*i+hu.z*a)/(cu*o)-hu.y*du),c=1-this.cues.ball,l=1-Math.exp(-t*lu);e.bend+=(s(e.inner)*c-e.bend)*l,e.yaw+=(s(e.across)*uu*c-e.yaw)*l}write(e){let{now:t,side:n}=e;e.palm.quaternion.setFromAxisAngle(e.across,e.bend).multiply(gu.setFromAxisAngle(e.inner,-e.yaw));let r=e.bend*fu;for(let i=0;i<4;i++)e.one[i].quaternion.copy(e.restOne[i]).multiply(gu.setFromAxisAngle(pu,n*t[8]*au[i])).multiply(gu.setFromAxisAngle(mu,t[i]+r)),e.two[i].quaternion.copy(e.restTwo[i]).multiply(gu.setFromAxisAngle(mu,t[4+i]+r));e.one[4].quaternion.copy(e.restOne[4]).multiply(gu.setFromAxisAngle(pu,n*t[10])).multiply(gu.setFromAxisAngle(mu,t[9])),e.two[4].quaternion.copy(e.restTwo[4]).multiply(gu.setFromAxisAngle(mu,t[11]))}},xu=.5,Su={deltoid:.22,biceps:.5,radius:.6},Cu=[2,3.1],wu=new K,[Tu,Eu,Du,Ou]=[new K,new K,new K,new K],ku=new J;function Au(e,t){let n=2*Math.atan2(e.x*t.x+e.y*t.y+e.z*t.z,e.w);return n>Math.PI?n-2*Math.PI:n<-Math.PI?n+2*Math.PI:n}function ju(e){let t=Math.min(1,Math.max(0,(Cu[1]-Math.abs(e))/(Cu[1]-Cu[0])));return e*t*t*(3-2*t)}var Mu=class{balls=[];hinges=[];wrists=[];constructor(e,t){let n=e=>new K().setFromRotationMatrix(new F().copy(t.get(e)).invert()),r=(e,t)=>n(e).invert().multiply(n(t));for(let t of[`Left`,`Right`]){let n=t===`Left`?1:-1,i=n=>e[t+n],a=(e,n,a,o,s,c)=>{let l=r(e,t+n),u=i(a).position.clone().normalize().clone().applyQuaternion(l);s.normalize();let d=new K().setFromUnitVectors(s,u);return{child:i(n),helper:i(o),unbind:l.invert(),rest:u,mid:s,back:d.clone().invert(),halfBack:new K().slerp(d,xu).invert(),twist:c}},o=i(`ForeArm`).position.clone().normalize();this.balls.push({...a(`${t}Shoulder`,`Arm`,`ForeArm`,`Deltoid`,new J(n,-.15,.3),Su.deltoid),roll:{bone:i(`Biceps`),axis:o}},a(`Hips`,`UpLeg`,`Leg`,`Groin`,new J(0,-1,.55),xu));for(let[e,n,a]of[[`Arm`,`ForeArm`,`Elbow`],[`UpLeg`,`Leg`,`Knee`]])this.hinges.push({child:i(n),helper:i(a),unbind:r(t+e,t+n).invert()});this.wrists.push({hand:i(`Hand`),bone:i(`Radius`),axis:i(`Hand`).position.clone().normalize()})}}update(){for(let e of this.balls){Tu.multiplyQuaternions(e.child.quaternion,e.unbind),Eu.setFromUnitVectors(e.mid,ku.copy(e.rest).applyQuaternion(Tu)),Du.multiplyQuaternions(Eu,e.back).invert().multiply(Tu);let t=ju(Au(Du,e.rest));e.helper.quaternion.copy(wu).slerp(Eu,xu).multiply(e.halfBack).multiply(Ou.setFromAxisAngle(e.rest,t*e.twist)),e.roll&&e.roll.bone.quaternion.setFromAxisAngle(e.roll.axis,-t*Su.biceps)}for(let e of this.hinges)e.helper.quaternion.copy(wu).slerp(Tu.multiplyQuaternions(e.child.quaternion,e.unbind),xu);for(let e of this.wrists)e.bone.quaternion.setFromAxisAngle(e.axis,ju(Au(e.hand.quaternion,e.axis))*Su.radius)}},Nu=class{hands;joints;constructor(e,t){this.joints=new Mu(e,t),this.hands=new bu(e,Fu.size+1)}get cues(){return this.hands.cues}update(e,t=!1){this.joints.update(),t||this.hands.update(e)}},Pu=/(Deltoid|Biceps|Elbow|Radius|Groin|Knee)$/,Fu=new Set;function Iu(e,t){Fu.add(t),e.addEventListener(`removed`,()=>Fu.delete(t))}function Lu(e,t=!1){for(let n of Fu)n.update(e,t)}var Ru=64,zu=20,Bu=`
  /** Место на полу, поворот, миг. */
  attribute vec4 aPrint;
  /** Какая нога (−1 левая, 1 правая), насколько смазан (м), насколько глубок. */
  attribute vec3 aLook;
  uniform float uTime;
  varying vec2 vUv;
  varying float vAlpha;
  void main() {
    float age = (uTime - aPrint.w) / ${zu.toFixed(1)};
    vAlpha = age < 0.0 || age > 1.0 ? 0.0 : (1.0 - age * age) * aLook.z;
    vUv = vec2(position.x * aLook.x, position.y) * 2.0;
    float s = sin(aPrint.z), c = cos(aPrint.z);
    vec2 p = vec2(position.x * 0.135, position.y * (0.33 + aLook.y));
    vec3 at = vec3(aPrint.x + p.x * c + p.y * s, 0.008, aPrint.y - p.x * s + p.y * c);
    gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.0);
  }
`,Vu=`
  precision mediump float;
  uniform float uNight;
  varying vec2 vUv;
  varying float vAlpha;
  float blob(vec2 p, vec2 at, vec2 r, float edge) { return 1.0 - smoothstep(edge, 1.0, length((p - at) / r)); }
  float sole(vec2 p, float edge) {
    // носок шире и чуть наружу, перемычка, пятка
    return max(max(blob(p, vec2(0.08, 0.36), vec2(0.7, 0.52), edge), blob(p, vec2(-0.04, -0.6), vec2(0.54, 0.34), edge)), 0.75 * blob(p, vec2(0.0, -0.15), vec2(0.42, 0.5), edge));
  }
  void main() {
    // продавлено — темнее, вокруг — светлый валик выжатого снега
    float a = sole(vUv, 0.82);
    float rim = max(0.0, sole(vUv / 1.22, 0.7) - a) * 0.2;
    vec3 dark = mix(vec3(0.30, 0.36, 0.46), vec3(0.045, 0.06, 0.1), uNight);
    vec3 light = mix(vec3(0.95, 0.97, 1.0), vec3(0.20, 0.24, 0.31), uNight);
    // грунтозацепы: след полосатый, а не сплошное пятно
    a *= 0.62 + 0.38 * smoothstep(-0.2, 0.5, sin(vUv.y * 19.0 + abs(vUv.x) * 3.0));
    float all = a + rim;
    if (all * vAlpha < 0.01) discard;
    gl_FragColor = vec4(mix(light, dark, a / all), all * vAlpha);
  }
`,Hu=class{mesh;print=new We(new Float32Array(256),4).setUsage(Ae);look=new We(new Float32Array(192),3).setUsage(Ae);material;next=0;time=0;last=-1e9;constructor(e){let t=new Xe;t.setAttribute(`position`,new U(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute(`aPrint`,this.print),t.setAttribute(`aLook`,this.look),t.instanceCount=Ru,t.boundingSphere=new Be(new J,40),this.material=new at({vertexShader:Bu,fragmentShader:Vu,uniforms:{uTime:{value:0},uNight:{value:0}},transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.mesh=new V(t,this.material),this.mesh.name=`footprints`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(3),this.reset(),e.add(this.mesh)}add(e,t,n,r,i,a=0){let o=this.next;this.next=(o+1)%Ru,this.print.setXYZW(o,e,t,n,this.time),this.look.setXYZ(o,r?-1:1,a,i),this.print.needsUpdate=this.look.needsUpdate=!0,this.last=this.time,this.mesh.visible=!0}setNight(e){this.material.uniforms.uNight.value=e}update(e){this.time+=e,this.material.uniforms.uTime.value=this.time,this.time-this.last>zu&&(this.mesh.visible=!1)}reset(){this.look.array.fill(0),this.look.needsUpdate=!0,this.mesh.visible=!1}},Uu=6,Wu=1.7,Gu={uRipples:{value:Array.from({length:Uu},()=>new r(0,0,0,0))},uRippling:{value:0}},Ku=class{next=0;add(e,t,n){let r=Gu.uRipples.value;for(let i of r)if(i.w>0&&i.z<.09&&Math.abs(i.x-e)+Math.abs(i.y-t)<.3){i.w=Math.max(i.w,Math.min(1,n));return}r[this.next].set(e,t,0,Math.min(1,n)),this.next=(this.next+1)%Uu,Gu.uRippling.value=1}update(e){let t=0;for(let n of Gu.uRipples.value)n.w<=0||(n.z+=e,n.z>Wu?n.w=0:t=1);Gu.uRippling.value=t}reset(){for(let e of Gu.uRipples.value)e.w=0;Gu.uRippling.value=0}},qu={pars:`uniform vec4 uRipples[${Uu}];\n  uniform float uRippling;`,wave:`
  float sfCrest = 0.0; // гребень волны ловит свет
  if (uRippling > 0.5 && sfPuddle > 0.02) {
    vec2 sfShake = vec2(0.0);
    for (int i = 0; i < ${Uu}; i++) {
      vec4 r = uRipples[i];
      if (r.w <= 0.0) continue;
      vec2 d = sfP - r.xy;
      float far = length(d);
      // фронт бежит 0,75 м/с, за ним — ещё две-три волны, дальше и позже — слабее
      float w = far - 0.05 - 0.75 * r.z;
      float env = r.w * smoothstep(-0.42, -0.02, w) * (1.0 - smoothstep(-0.02, 0.05, w)) * exp(-1.9 * r.z) / (1.0 + 1.6 * far);
      sfShake += d / max(far, 0.02) * sin(w * 46.0) * env;
      sfCrest += max(0.0, cos(w * 46.0)) * env;
    }
    // вдали волна мельче точки экрана — не рябить
    float sfSeen = sfPuddle * (1.0 - smoothstep(0.012, 0.05, sfFoot));
    sfNormal = normalize(sfNormal + vec3(sfShake.x, 0.0, sfShake.y) * 0.95 * sfSeen);
    sfCrest *= sfSeen;
  }`},Ju=new J,Yu=class{puffs;prints;splash;snowy=!0;wet=!1;cold=!0;feet=new Map;trail=0;wake=0;ripples=new Ku;constructor(e,t,n){this.puffs=e,this.prints=t,this.splash=n}reset(){this.feet.clear(),this.prints.reset(),this.ripples.reset()}water(e,t,n,r=0,i=0){!this.splash||n<.03||!cn(e,t)||(this.ripples.add(e,t,.25+.75*n),this.splash.burst(e,t,n,r,i))}kick(e,t){if(e.y>.35)return;let n=Math.min(26,8+Math.round(t));this.wet?this.water(e.x,e.z,Math.min(1,t/21)):this.snowy?this.puffs.emit(`snow`,e.x,.06,e.z,0,1.6+t*.06,0,n,1.3):this.puffs.emit(`dust`,e.x,.04,e.z,0,.5,0,Math.round(n/3),.6)}plant(e){let{x:t,z:n}=e,{vx:r,vz:i}=e.p.ath,a=Math.min(1,Math.max(0,(e.pace-2.2)/3.2)),o=Math.min(1,e.brake/14);if(this.wet)e.pace>.3&&this.water(t,n,.04+.05*Math.min(1,e.pace/2.2)+.38*a+.25*o,r*.25*o,i*.25*o);else if(this.snowy){let s=mn(t,n);s&&this.prints.add(t,n,e.yaw,e.foot,Math.min(.85,.5+e.pace*.07)),a>0&&this.puffs.emit(`snow`,t,.05,n,r*(o>.4?.3:-.25),.9+a*.8,i*(o>.4?.3:-.25),Math.round((2+a*4+o*5)*(s?1:.4)),.55)}else(o>.6||Math.random()<.25*a)&&this.puffs.emit(`dust`,t,.03,n,r*(o>.6?.15:-.15),.2,i*(o>.6?.15:-.15),o>.6?3:1,.25)}slip(e,t,n,r,i,a){this.skid(e,n,r,.35+.5*t),this.snowy&&this.prints.add(e.x+Math.sin(i)*.12,e.z+Math.cos(i)*.12,i,a,.7,.25+.3*t)}touch(e,t){if(!this.wet||!this.splash||!cn(e.x,e.z))return;this.ripples.add(e.x,e.z,.2+.4*t);let n=1+Math.round(t*3);for(let r=0;r<n;r++)this.splash.flick(e.x,e.z,0,.9+t*.5,0)}skid(e,t,n,r=.8){this.wet?this.water(e.x,e.z,r,t*.5,n*.5):this.snowy?this.puffs.emit(`snow`,e.x,.06,e.z,t*.3,1.4,n*.3,16,1):this.puffs.emit(`dust`,e.x,.04,e.z,t*.2,.4,n*.2,5,.5)}ball(e,t){e.type!==`bounce`||e.speed<(this.wet?.6:2.2)||(this.wet?this.water(t.x,t.z,Math.min(.9,e.speed/9)):this.snowy?this.puffs.emit(`snow`,t.x,.04,t.z,0,.6+e.speed*.15,0,Math.min(18,Math.round(e.speed*2)),.9):e.speed>4&&this.puffs.emit(`dust`,t.x,.03,t.z,0,.3,0,3,.4))}roll(e,t,n){if(!this.wet||!this.splash||t.y>.2)return;let r=X(n.x,n.z);if(!(r<.7||!cn(t.x,t.z))&&(this.wake-=e*(1+r*.5),this.wake<0&&(this.wake=.24,this.ripples.add(t.x,t.z,.15+Math.min(.7,r/14))),!(r<2)))for(this.trail+=e*(r-1)*7;this.trail>1;)--this.trail,this.splash.flick(t.x-n.x/r*.1,t.z-n.z/r*.1,n.x*.12,.8+r*.05,n.z*.12)}update(e,t){this.ripples.update(e);for(let n of t){let t=this.feet.get(n.human);if(t||(t={breath:Math.random()*3},this.feet.set(n.human,t)),this.cold&&(t.breath-=e*(1+Math.min(1.5,n.speed/3)),t.breath<=0)){t.breath=2.4+Math.random()*.9;let e=n.human.byName.Head;if(e){e.getWorldPosition(Ju);let t=n.human.root.rotation.y,r=Math.sin(t),i=Math.cos(t);this.puffs.emit(`breath`,Ju.x+r*.13,Ju.y-.02,Ju.z+i*.13,r*.45+n.vx*.6,.06,i*.45+n.vz*.6,4,.08)}}}}},Xu=`
  attribute vec3 aPos;
  attribute vec3 aVel;
  /** Размер (м), прозрачность, вид: 0 — капля, 1 — круг на полу. */
  attribute vec3 aLook;
  varying vec2 vUv;
  varying float vAlpha;
  varying float vRing;
  void main() {
    vUv = position.xy * 2.0;
    vAlpha = aLook.y;
    vRing = aLook.z;
    vec4 mv;
    if (aLook.z > 0.5) {
      mv = viewMatrix * vec4(aPos + vec3(position.x, 0.0, position.y) * aLook.x, 1.0);
    } else {
      mv = viewMatrix * vec4(aPos, 1.0);
      vec3 v = (viewMatrix * vec4(aVel, 0.0)).xyz;
      float sp = length(v.xy);
      vec2 dir = sp > 0.05 ? v.xy / sp : vec2(0.0, 1.0);
      vec2 side = vec2(-dir.y, dir.x);
      // чем быстрее, тем длиннее штрих
      float len = aLook.x * (1.0 + min(sp * 0.55, 3.5));
      mv.xy += dir * position.y * len + side * position.x * aLook.x;
    }
    gl_Position = projectionMatrix * mv;
  }
`,Zu=`
  precision mediump float;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying float vAlpha;
  varying float vRing;
  void main() {
    float r = length(vUv);
    float a;
    if (vRing > 0.5) a = smoothstep(0.62, 0.86, r) * (1.0 - smoothstep(0.88, 1.0, r));
    else a = 1.0 - smoothstep(0.15, 1.0, r);
    a *= vAlpha;
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor * a, a * 0.7);
  }
`,Qu=0,$u=1,ed=class{mesh;n;pos;vel;look;age;life;size;kind;material;next=0;live=0;constructor(e,t=220){this.n=t;let n=new Xe;n.setAttribute(`position`,new U(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),n.setIndex([0,1,2,0,2,3]),this.pos=new We(new Float32Array(t*3),3).setUsage(Ae),this.vel=new We(new Float32Array(t*3),3).setUsage(Ae),this.look=new We(new Float32Array(t*3),3).setUsage(Ae),n.setAttribute(`aPos`,this.pos),n.setAttribute(`aVel`,this.vel),n.setAttribute(`aLook`,this.look),n.instanceCount=t,n.boundingSphere=new Be(new J,40),this.age=new Float32Array(t).fill(1e9),this.life=new Float32Array(t).fill(1),this.size=new Float32Array(t),this.kind=new Uint8Array(t),this.material=new at({vertexShader:Xu,fragmentShader:Zu,uniforms:{uColor:{value:new L(.62,.68,.76)}},transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205}),this.mesh=new V(n,this.material),this.mesh.name=`splash`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.layers.set(3),this.mesh.visible=!1,e.add(this.mesh)}spawn(e,t,n,r,i,a,o,s,c){if(!cn(t,r))return;let l=this.next;this.next=(l+1)%this.n,this.pos.setXYZ(l,t,n,r),this.vel.setXYZ(l,i,a,o),this.age[l]=0,this.life[l]=c,this.size[l]=s,this.kind[l]=e,this.live=this.n}burst(e,t,n,r=0,i=0){let a=Math.round(4+n*22);for(let o=0;o<a;o++){let a=Math.random()*Math.PI*2,o=(.4+Math.random())*(.5+n*1.6);this.spawn(Qu,e+Math.cos(a)*.05,.03,t+Math.sin(a)*.05,Math.cos(a)*o+r*Math.random(),.7+Math.random()*(1+n*1.9),Math.sin(a)*o+i*Math.random(),.009+Math.random()*.014,.6)}n>.25&&this.ripple(e,t,.25+n*.45)}flick(e,t,n,r,i){this.spawn(Qu,e+(Math.random()-.5)*.08,.03,t+(Math.random()-.5)*.08,n+(Math.random()-.5)*.7,r*(.6+Math.random()*.8),i+(Math.random()-.5)*.7,.007+Math.random()*.01,.45)}ripple(e,t,n){this.spawn($u,e,.012,t,0,0,0,n,.5)}setNight(e){this.material.uniforms.uColor.value.setRGB(.95,1,1.08).multiplyScalar(1-e*.38)}update(e){if(this.mesh.visible=this.live>0,!this.live||!(e>0))return;let t=0;for(let n=0;n<this.n;n++){let r=this.life[n];if(this.age[n]>=r)continue;let i=(this.age[n]+=e)/r;if(i>=1){this.look.setXYZ(n,0,0,0);continue}if(t++,this.kind[n]===$u){this.look.setXYZ(n,this.size[n]*(.25+.75*Math.sqrt(i)),.2*(1-i)*(1-i),1);continue}let a=this.vel.getY(n)-9.8*e,o=this.pos.getY(n)+a*e;o<.01?(this.age[n]=r,this.look.setXYZ(n,0,0,0)):(this.vel.setY(n,a),this.pos.setXYZ(n,this.pos.getX(n)+this.vel.getX(n)*e,o,this.pos.getZ(n)+this.vel.getZ(n)*e),this.look.setXYZ(n,this.size[n],.7*(1-i*i),0))}this.live=t,this.pos.needsUpdate=this.vel.needsUpdate=this.look.needsUpdate=!0}},td=class{puffs;match;yard;events;fx;splash;prints;constructor(e,t,n,r){this.puffs=t,this.match=n,this.yard=r,this.prints=new Hu(e);let i=this.splash=new ed(e),a=this.fx=new Yu(t,this.prints,i);this.events={onKick:(e,t)=>a.kick(e,t),onPlant:e=>{a.plant(e),e.pace>1&&r().stir?.(e.x,e.z,e.p.ath.vx,e.p.ath.vz,Math.min(.8,.12+e.pace*.07+e.brake*.02))},onSlip:(e,t,n,r,i,o)=>a.slip(e,t,n,r,i,o),onTouch:(e,t)=>a.touch(e,t),onTrap:(e,t)=>a.touch(e,Math.min(1,t/12)),onTackle:(e,t,n)=>{n&&r().stir?.(e.x,e.z,0,0,1),n&&!t&&a.skid(e,0,0,.6),t&&a.touch(e,1)},onFeint:(e,t)=>{a.touch(e,1),t>0&&r().cheer(`skill`,n().sim.owner?.team??null)},onFall:(e,t)=>a.skid(e,0,0,t?.4:.7),onBlock:(e,t)=>a.touch(e,Math.min(1,t/12)),onNearMiss:()=>r().cheer(`near`,null),onBall:e=>void(e.type===`bounce`&&e.on===`ice`?0:a.ball(e,n().ball.pos)),onNet:(e,t,n)=>r().hitNet?.(e,t.x,t.y,n/16),onGoal:e=>r().cheer(`goal`,e),onSave:e=>r().cheer(`save`,e.z*an(0)<0?0:1),onEcho:e=>{e.kind===`kick`?a.kick(e,e.speed):e.kind===`bounce`&&!(a.snowy&&ln(e.x,e.z))&&a.ball({type:`bounce`,speed:e.speed},e)}}}exhale=(e,t,n,r,i,a)=>this.puffs.emit(`breath`,e,t,n,r,i,a,3,.07);scene(e,t){this.fx.snowy=e===`snow`,this.fx.wet=e===`wet`,this.fx.cold=t,this.fx.reset()}update(e,t){let n=this.match(),r=e*n.replay.speed;n.replay.active||this.fx.roll(e,n.ball.pos,n.ball.vel),this.fx.update(r,n.bodies),Ql(r),Lu(r,n.replay.active),this.fx.cold&&this.yard().breathe?.(r,this.exhale),this.prints.setNight(t),this.prints.update(r),this.splash.setNight(t),this.splash.update(r)}},nd={press:[10],tap:[12],full:[16],beat:[18],steal:[24],goal:[35,45,70]};function rd(e,t=1){return e===`shot`?[Math.round(12+22*Math.max(0,Math.min(1,Number.isFinite(t)?t:0)))]:[...nd[e]]}var id=e=>e.reduce((e,t)=>e+t,0),ad=new class{until=0;length=0;pass(e,t){return e<this.until&&t<this.length?!1:(this.until=e+t,this.length=t,!0)}},od=!0,sd=()=>typeof navigator<`u`&&typeof navigator.vibrate==`function`;function cd(e){if(od=e,!e&&sd()&&navigator.userActivation?.hasBeenActive!==!1)try{navigator.vibrate(0)}catch{}}function ld(e,t=1){if(!od||!sd()||navigator.userActivation?.hasBeenActive===!1)return;let n=rd(e,t);if(ad.pass(performance.now(),id(n)))try{navigator.vibrate(n)}catch{}}var ud=class{spots=Array.from({length:18},()=>({x:0,y:0}));count=0;v=new J;collect(e,t,n,r){this.count=0,t.updateMatrixWorld(),e.eachKey((e,i,a)=>{let o=this.spots[this.count];o&&(this.v.set(e,i,a).project(t),Math.abs(this.v.z)<=1&&(o.x=(this.v.x*.5+.5)*n,o.y=(.5-this.v.y*.5)*r,this.count++))})}},dd=class{hud;match;events;cover=new ud;constructor(e,t,n){this.hud=e,this.match=t;let r=()=>t().humanMode;this.events={onKickoff:()=>{n()||e().hideResult()},onKick:(e,n,i,a)=>{let{sim:o}=t();r()&&o.lastKicker===o.pilot?.player&&ld(`shot`,i===`shot`?a:0)},onTackle:(e,t,n,r)=>{t&&r&&ld(`steal`)},onFeint:(e,t,n)=>{t>0&&n&&ld(`beat`)},onGoal:(t,i)=>{r()&&t===0&&ld(`goal`),n()||e().setScore(i)},onHalf:t=>{!n()&&r()&&e().half(t)},onGolden:()=>{n()||e().toast(`Ничья! Играем до гола`)},onEnd:t=>{n()||e().result(t)}}}turn=new wn;update(){let e=this.match(),t=this.hud();t.setTime(e.clock,e.golden),t.setContext(e.inHands?`hands`:this.turn.update(e.sim)?`ball`:`none`),t.setLive(e.sim.phase===`play`||e.sim.phase===`ready`);let n=e.stamina;t.setStamina(n.value,n.tired)}clearView(e,t,n,r){this.cover.collect(this.match(),t,n,r),this.hud().setCover(e,this.cover.spots,this.cover.count)}},fd=2.3;function pd({steal:e,shot:t,goal:n}){let r=e+.55,i=Math.max(r+.8,t-.45),a=[[`boots`,0],[`low-side`,Math.min(1.5,e-.8)],[`behind-scorer`,r],...i-r>3.6?[[`low-side`,r+(i-r)*.5]]:[],[`net`,i],[`low-side`,n+.75]];return a.map(([e,t],r)=>({shot:e,at:t,seconds:(a[r+1]?.[1]??n+fd)-t}))}var md={dribble:`Ведение`,steal:`Отбор!`,shot:`Удар!`,save:`Сейв!`,goal:`Гол!`},hd=class{match;on;active=!1;rehearsal=null;found=null;cuts=[];next=0;replayed=!1;wait=0;said=null;saidAt=0;constructor(e,t){this.match=e,this.on=t}reset(){this.rehearsal=null,this.found=null}prepare(e){this.rehearsal??=this.match.rehearsal();let t=this.rehearsal.work(e);return this.found=this.rehearsal.found,t}start(){return this.found||this.prepare(1/0),this.found?(this.active=!0,this.replayed=!1,this.next=0,this.wait=0,this.said=null,this.cuts=pd(this.found.log),this.match.playEpisode(this.found.seed),this.direct(),!0):!1}stop(){this.active&&(this.active=!1,this.match.stopEpisode())}update(e){let t=this.match,n=t.episode;if(this.active&&n&&this.found&&e>0){if(this.replayed){if(t.replay.active)return;this.active=!1,t.stopEpisode(),this.on.done()}else this.direct(),this.say(n.beat,e),n.beat===`failed`?this.wait+=fd:n.beat===`goal`&&(this.wait+=e),this.wait<fd||(this.replayed=!0,this.on.caption(`Повтор`),n.beat===`goal`&&t.replayGoal())}}direct(){let e=this.match.episode.time+this.wait,t=null;for(;this.next<this.cuts.length&&this.cuts[this.next].at<=e+1e-6;)t=this.cuts[this.next++];t&&this.on.shot(t.shot,t.seconds)}say(e,t){e===`run`&&(e=`steal`),e!==this.said&&(this.said=e,this.saidAt=0,md[e]&&this.on.caption(md[e]));let n=this.saidAt;this.saidAt+=t,n<1.6&&this.saidAt>=1.6&&this.on.caption(``)}},gd=(e,t,n)=>e<t?t:e>n?n:e,_d=(e,t)=>e!==void 0&&Number.isFinite(e)?e:t,vd=class{last=new Map;rnd;constructor(e=Math.random){this.rnd=e}pick(e,t){if(t<=1)return 0;let n=this.last.get(e)??[],r=[];for(let e=0;e<t;e++)n.includes(e)||r.push(e);let i=r[Math.min(r.length-1,Math.floor(this.rnd()*r.length))]??0;for(n.push(i);n.length>(t>=4?2:1);)n.shift();return this.last.set(e,n),i}};function yd(e,t,n){return e>t?gd((e-t)/(n-t),0,1):0}function bd(e,t=.1){return t+(1-t)*gd(e,0,1)**1.25}function xd(e,t,n){let r=n.x-e.x,i=n.y-e.y,a=n.z-e.z,o=Math.sqrt(r*r+i*i+a*a);if(!Number.isFinite(o))return{gain:0,pan:0,cutoff:18e3};let s=Math.max(0,o-9),c=9/(9+.75*s),l=Math.max(1500,18e3*Math.exp(-s/42)),u=Math.abs(e.x)*1.7>Math.abs(e.z),d=t?t.x:u?-Math.sign(e.x):0,f=t?t.z:u?0:-Math.sign(e.z),p=Math.hypot(d,f),m=Math.hypot(r,a),h=0;return p>1e-4&&m>1e-4&&(h=(r*-f+a*d)/(p*m)*.85*Math.min(1,m/4)),{gain:c,pan:gd(h,-1,1),cutoff:l}}var Sd=class{at=new Map;pass(e,t,n){let r=this.at.get(e);return r!==void 0&&t>=r&&t-r<n?!1:(this.at.set(e,t),!0)}},Cd=class{list=[];max;limits;constructor(e,t){this.max=e,this.limits=t}get size(){return this.list.length}each(e){this.list.forEach(e)}admit(e,t,n){let r=this.list.filter(t=>t.bus===e),i=r.length>=(this.limits[e]??this.max)?r:this.list.length>=this.max?this.list:null;if(!i)return!0;let a=null;for(let e of i)(!a||e.prio<a.prio||e.prio===a.prio&&(e.gain<a.gain||e.gain===a.gain&&e.start<a.start))&&(a=e);return!a||a.prio>t||a.prio===t&&a.gain>n*1.5?!1:(this.remove(a),a.stop(),!0)}add(e){this.list.push(e)}remove(e){let t=this.list.indexOf(e);t>=0&&this.list.splice(t,1)}clear(){this.list.length=0}};function wd(e){let t=gd(Number.isFinite(e)?e:1,.1,1);return{rate:Math.max(.4,t**.55),cutoff:t>=.98?2e4:900+6500*t**1.3}}function Td(e,t){let n=Math.min(e.length,Math.floor(t*.09)),r=0;for(let t=0;t<e.length;t+=2){let n=Math.abs(e[t]);n>r&&(r=n)}if(r<1e-4)return 0;for(let i=0;i<n;i++)if(Math.abs(e[i])>r*.02)return Math.max(0,i/t-.001);return 0}function Ed(e){let t=Math.hypot(e.vx,e.vz);if(!Number.isFinite(e.x+e.z+t))return 0;let n=t>1&&Math.abs(e.vz)>.5?Math.sign(e.vz):Math.sign(e.z)||1,{line:r,halfWidth:i,height:a}=Y.goal,o=n*r-e.z,s=gd(1-(Math.hypot(e.x,o)-3)/12,0,1),c=0;return Math.abs(e.vz)>.5&&o*e.vz>0&&(c=gd(1-Math.max(0,Math.abs(e.x+e.vx*o/e.vz)-i)/2.2,0,1)*gd((t-4)/14,0,1)*(e.y>a+1.5?.3:1)),gd(.3*s+.9*c*(.25+.75*s),0,1)}var Dd=[{x:-11.4,y:1.5,z:-6.5},{x:11.4,y:1.5,z:-3},{x:-11.4,y:1.5,z:5},{x:11.4,y:1.5,z:8}],Od=.3,kd=3,Ad=class{times=new Float64Array(4).fill(-1e9);i=0;last=-1e9;seat=0;rnd;constructor(e=Math.random){this.rnd=e}recent(e){let t=0;for(let n of this.times)e-n<60&&t++;return t}react(e,t,n){let r=gd(t,0,1);if(n<this.last&&(this.times.fill(-1e9),this.last=-1e9),e!==`goal`&&(r<Od||n-this.last<kd||this.recent(n)>=3))return[];this.last=n,this.times[this.i]=n,this.i=(this.i+1)%4;let i=.25+.75*r*r,a=[],o=e===`goal`?`cheer`:e===`applause`?`claps`:`ooh`;return a.push({sound:o,seat:this.next(),gain:i,delay:.1+.2*this.rnd()}),r>.6&&a.push({sound:o===`cheer`?`claps`:o,seat:this.next(),gain:i*.6,delay:.35+.5*this.rnd()+(o===`cheer`?.6:0)}),a}next(){return this.seat=(this.seat+1+Math.floor(this.rnd()*(Dd.length-1)))%Dd.length,this.seat}};function jd(e){return e===`shot`||e===`clear`?`shot`:e===`chip`?`chip`:e===`throw`?`touch`:`pass`}var Md=e=>e<6?`touch`:e<14?`pass`:`shot`,Nd={touch:{gain:.95,floor:.45,full:9,spread:.08},sole:{gain:.8,floor:.6,full:8,spread:.06},pass:{gain:1,floor:.4,full:17,spread:.06},chip:{gain:1,floor:.6,full:15,spread:.04},shot:{gain:1.25,floor:.45,full:24,spread:.05}},Pd={kind:`touch`,gain:0,rate:1,spread:0,cutoff:2e4};function Fd(e,t){let n=t??Md(e),r=Nd[n],i=yd(e,0,r.full);return Pd.kind=n,Pd.gain=i>0?r.gain*bd(i,r.floor):0,Pd.rate=1.04-.07*gd(e/24,0,1),Pd.spread=r.spread,Pd.cutoff=5200+14e3*i,Pd}var Id=.9,Ld=1,Rd=.3,zd=.17,Bd=16,Vd=e=>10**(e/20),Hd=Vd(-9),Ud=Vd(-4),Wd=Vd(-16);function Gd(e){return e>.6?e<2?.12+.1*(e-.6):e<3.6?.26+.4*(e-2):Math.min(1.25,.9+.12*(e-3.6)):0}function Kd(e,t,n,r){let i=Math.hypot(t-r.ballX,n-r.ballZ);return i<=14?e===r.me?1:e===r.owner?Ud:i<3?Hd:Wd*(1-i/14*.5):0}var qd=class{t;i=0;constructor(e){this.t=new Float64Array(e).fill(-1e9)}free(e,t=1){return e-this.t[this.i]>=t||e<this.t[this.i]}add(e){this.t[this.i]=e,this.i=(this.i+1)%this.t.length}last(){return this.t[(this.i+this.t.length-1)%this.t.length]}},Jd=class{queue=[];score=new Float64Array(Bd);n=0;lead=-1;leads=new qd(3);others=new qd(2);all=new qd(5);pair=new qd(2);footAt=new Float64Array(64).fill(-1e9);bodyAt=new Float64Array(32).fill(-1e9);scuffAt=-1e9;constructor(){for(let e=0;e<Bd;e++)this.queue.push({id:0,foot:0,x:0,z:0,gain:0,ground:`dry`,scuff:!1})}push(e,t){if(this.n>=Bd||!Number.isFinite(e.x+e.z+e.pace))return;let n=(e.id&31)*2+e.foot,r=t.now-this.footAt[n];if(r>=0&&r<Rd)return;let i=t.now-this.bodyAt[e.id&31];if(i>=0&&i<zd)return;this.footAt[n]=t.now,this.bodyAt[e.id&31]=t.now;let a=Kd(e.id,e.x,e.z,t),o=e.pace>1.6&&(e.brake>7||e.turn>5&&e.pace>2.6),s=a*Math.max(Gd(e.pace),o?.6:0);if(s<=.02)return;this.lead=t.me>=0?t.me:t.owner;let c=this.queue[this.n];c.id=e.id,c.foot=e.foot,c.x=e.x,c.z=e.z,c.gain=s,c.ground=e.ground,c.scuff=o,this.score[this.n++]=a}drain(e,t){let n=0;for(;this.n>0;){let r=0;for(let e=1;e<this.n;e++)this.score[e]>this.score[r]&&(r=e);let i=this.queue[r],a=this.score[r];this.n--,this.queue[r]=this.queue[this.n],this.score[r]=this.score[this.n],this.queue[this.n]=i;let o=i.id===this.lead,s=o?this.leads:this.others;if(!this.all.free(e)||!this.pair.free(e,.19)||!s.free(e,o?Id:e-this.leads.last()<.5?2:Ld)||!o&&e-this.others.last()<.19||a<Hd&&e-Math.max(this.leads.last(),this.others.last())<.45)continue;i.scuff&&(e-this.scuffAt<.9&&e>=this.scuffAt?i.scuff=!1:this.scuffAt=e),s.add(e),this.all.add(e),this.pair.add(e);let c=t[n]??={...i};Object.assign(c,i),n++}return n}reset(){this.n=0}},Yd=[`moscow`,`moscow-winter`,`newyork`],Xd=.7,Zd=2.4,Qd=[`give`,`here`,`pass`],$d=[`unlucky`,`comeon`,`never`],ef=[`nice`],tf=class{sound;match;events;steps=new Jd;heard=[];plant={id:0,foot:0,x:0,z:0,pace:0,brake:0,turn:0,ground:`dry`};ctx={now:0,me:-1,owner:-1,ballX:0,ballZ:0};state={x:0,y:0,z:0,vx:0,vz:0};atWall=new Uint8Array(16);toWall=new Float64Array(16);spot={x:0,y:1,z:0};ground=`wet`;heat=0;wetAt=-1e9;time=0;constructor(e,t,n){this.sound=e,this.match=t;let r=e=>this.ground===`wet`&&cn(e.x,e.z);this.events={onKickoff:()=>void(n()||e.whistle(`start`)),onKick:(t,n,r)=>e.kick(t,n,jd(r)),onPlant:e=>this.foot(e),onSlip:(t,n)=>e.slip(t,n,r(t)),onTouch:(t,n)=>e.kick(t,1.5+5*n,`touch`),onTrap:(t,n)=>e.kick(t,2+Math.min(6,n/2),n<5?`sole`:`touch`),onTackle:(t,n,i,a)=>{i&&!n&&e.slide(t,r(t)),n&&e.kick(t,7,`pass`),n&&a&&e.call(1,0,ef,void 0,.5)},onFeint:(t,n,r)=>{e.kick(t,4,`sole`),n>0&&r&&e.crowd(`ooh`,.4+.3*this.heat)},onSave:(t,n,r,i)=>{i?e.glove(t,Math.min(1,r/16)):e.kick(t,r*.7,`pass`),r>9&&e.crowd(n?`applause`:`ooh`,Math.min(.85,.2+.7*this.heat))},onBump:(t,n)=>e.bump(t,n),onFall:(t,n)=>e.fall(t,n?.55:1,r(t)),onBlock:(t,n,r)=>{r===`glove`?e.glove(t,Math.min(1,n/16)):e.kick(t,n*(r===`torso`||r===`thigh`?.5:.7),n>7&&r!==`torso`?`pass`:`touch`)},onBreath:(t,n)=>e.breath(t,n),onCallout:(t,n,r)=>e.call(r??0,t,Qd,n),onNearMiss:()=>{e.crowd(`ooh`,.45+.5*this.heat);let{sim:n}=t(),r=n.lastKicker;r&&e.call(r.id+1,r.team,$d,void 0,.6)},onBall:n=>{if(n.type===`goal`)return;let r=t().ball.pos;e.ball(n.type,n.speed,r,n.on===`puddle`,n.on===`snow`)},onGoal:t=>{e.whistle(`goal`),e.goal(t===0)},onHalf:()=>void(n()||e.whistle(`goal`)),onGolden:()=>void(n()||e.whistle(`start`)),onEnd:()=>{n()||(e.whistle(`end`),e.crowd(`applause`,1))},onEcho:t=>{t.kind===`kick`?e.kick(t,t.speed*.8,Md(t.speed)):t.kind===`net`?e.ball(`net`,t.speed,t):e.ball(`bounce`,t.speed,t,r(t),this.ground===`snow`&&mn(t.x,t.z))}}}scene(e,t){this.ground=e,this.steps.reset();let n=Yd.find(e=>e===t)??(e===`snow`?`moscow-winter`:`moscow`);this.sound.setScene({place:n,ground:e,crowd:e===`snow`?.7:1})}update(e,t){let{sound:n}=this,r=this.match();if(n.setNight(t),!(e>0)||r.replay.active)return;this.time+=e;let{ball:i,sim:a}=r,o=this.state;o.x=i.pos.x,o.y=i.pos.y,o.z=i.pos.z,o.vx=i.vel.x,o.vz=i.vel.z,this.heat=Math.max(Ed(o),this.heat-e*.5);let s=this.ctx;s.now=this.time,s.me=r.humanMode?a.pilot?.player?.id??-1:-1,s.owner=a.owner?.id??-1,s.ballX=o.x,s.ballZ=o.z;let c=r.views;for(let e=0;e<c.length&&e<16;e++){let t=c[e];this.wall(e,t.p.ath)}let l=this.steps.drain(this.time,this.heard);for(let e=0;e<l;e++)n.step(this.heard[e]);this.roll(o)}foot(e){let t=this.plant;t.id=e.p.id,t.foot=e.foot,t.x=e.x,t.z=e.z,t.pace=e.pace,t.brake=e.brake,t.turn=e.turn,t.ground=this.ground===`wet`?cn(e.x,e.z)?`puddle`:`wet`:this.ground===`asphalt`?`dry`:this.ground,this.steps.push(t,this.ctx)}wall(e,t){let{halfWidth:n,halfLength:r,corner:i}=Y,a=Math.abs(t.x),o=Math.abs(t.z),s=Math.sign(t.x),c=Math.sign(t.z),l=n-a,u=r-o,d=(n+r-i-a-o)*Math.SQRT1_2,f=Math.min(l,u,d),p=f===l?t.vx*s:f===u?t.vz*c:(t.vx*s+t.vz*c)*Math.SQRT1_2,m=f<t.params.radius+.03;if(m&&!this.atWall[e]){let n=Math.max(p,this.toWall[e]);n>Zd&&(this.spot.x=t.x+s*.3,this.spot.z=t.z,this.sound.wall(this.spot,Math.min(1,(n-Zd+.6)/4)))}m?this.atWall[e]=1:f>t.params.radius+.35&&(this.atWall[e]=0),this.toWall[e]=p}roll(e){if(this.ground===`wet`&&e.y<.2&&cn(e.x,e.z)){if(this.time-this.wetAt>Xd){let t=X(e.vx,e.vz);t>2&&this.sound.splash(e,Math.min(1,t/14),!0)}this.wetAt=this.time}}},nf=(1+Math.sqrt(5))/2,rf=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},af=[[-1,nf,0],[1,nf,0],[-1,-nf,0],[1,-nf,0],[0,-1,nf],[0,1,nf],[0,-1,-nf],[0,1,-nf],[nf,0,-1],[nf,0,1],[-nf,0,-1],[-nf,0,1]].map(rf),of=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],sf=[];for(let e=0;e<12;e++)for(let t=e+1;t<12;t++)for(let n=t+1;n<12;n++){let[r,i,a]=[af[e],af[t],af[n]];of(r,i)>.4&&of(i,a)>.4&&of(r,a)>.4&&sf.push(rf([r[0]+i[0]+a[0],r[1]+i[1]+a[1],r[2]+i[2]+a[2]]))}function cf(e,t,n){let r=0,i=.5;for(let a=0;a<4;a++)r+=i*Math.sin(e*3.1+t*1.7+a)*Math.sin(t*3.7-n*2.3+a*2.1)*Math.sin(n*2.9+e*2.2+a*4.3),[e,t,n]=[e*1.9+n*.7,t*2.1-e*.5,n*1.8+t*.6],i*=.62;return r}function lf(e){let t=-1,n=-1,r=!1;for(let[i,a,o]of[[af,1/1.0269,!0],[sf,1,!1]])for(let s of i){let i=of(e,s)*a;i>t?(n=t,t=i,r=o):i>n&&(n=i)}let i=Math.min(1,(t-n)/.016),a=cf(e[0],e[1],e[2]),o=Math.max(0,Math.min(1,.22+a*1.5)),s=r?[26,27,30]:[238-58*o,235-66*o,226-78*o],c=.42+.58*i*i*(3-2*i);return[s[0]*c,s[1]*c,s[2]*c,i]}function uf(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);if(!t)return null;let n=t.createImageData(512,256);for(let e=0;e<256;e++){let t=(e+.5)/256*Math.PI;for(let r=0;r<512;r++){let i=(r+.5)/512*Math.PI*2,a=lf([-Math.cos(i)*Math.sin(t),Math.cos(t),Math.sin(i)*Math.sin(t)]),o=(e*512+r)*4;n.data[o]=a[0],n.data[o+1]=a[1],n.data[o+2]=a[2],n.data[o+3]=255}}t.putImageData(n,0,0);let r=new ut(e);return r.colorSpace=zt,r.anisotropy=4,r}function df(e=.2){let t=uf(),n=new Ee({map:t,emissiveMap:t,emissive:`#ffffff`,emissiveIntensity:.15,roughness:.42,metalness:0});n.userData.shared=!0;let r=new V(new pt(e,28,18),n);return r.castShadow=!0,r.receiveShadow=!0,r}var ff={kick:.42,kick2:.46,kick3:.62,kick4:.6,kick5:.6,pass:.34,pass2:.46,trap:.3,tackle:.45,header:.35,feintL:.6,feintR:.6};function pf(e){for(let t of Object.keys(e.clips)){let n=ff[t.replace(/L$/,``)]??ff[t];if(n===void 0)continue;let r=e.clips[t],i=`${t}~`;if(!r||e.clips[i])continue;let a=(r.contact??.2)+n;e.clips[i]=a<r.duration-.05?{...r,duration:a,rootEnd:r.rootAt(a)}:r}}var mf=(e,t)=>`${t}~`in e.clips?`${t}~`:t,hf=(e,t)=>{if(typeof document>`u`)return null;let n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`);if(!r)return null;t(r);let i=new ut(n);return i.colorSpace=zt,i},gf=class{group=new Ct;arrow;ring;aim;shadow;t=0;constructor(){let e=hf(64,e=>{e.lineJoin=`round`,e.lineWidth=7,e.beginPath(),e.moveTo(8,14),e.lineTo(56,14),e.lineTo(32,48),e.closePath(),e.strokeStyle=`rgba(30,22,0,0.55)`,e.stroke(),e.fillStyle=`#ffd21f`,e.fill()});this.arrow=new Ue(new Ye({map:e,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1})),this.arrow.scale.setScalar(.38),this.arrow.renderOrder=8,this.ring=new V(new Oe(.4,.45,40),new nn({color:`#ffe9a8`,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})),this.ring.rotation.x=-Math.PI/2,this.ring.renderOrder=5;let t=hf(64,e=>{e.strokeStyle=`#ffd21f`,e.lineWidth=5,e.beginPath(),e.arc(32,32,24,0,Math.PI*2),e.stroke(),e.fillStyle=`#ffd21f`,e.beginPath(),e.arc(32,32,6,0,Math.PI*2),e.fill()});this.aim=new Ue(new Ye({map:t,transparent:!0,opacity:.85,depthWrite:!1,depthTest:!1,fog:!1})),this.aim.scale.setScalar(.42),this.aim.renderOrder=8;let n=hf(64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(0,0,0,0.92)`),t.addColorStop(.42,`rgba(0,0,0,0.7)`),t.addColorStop(.72,`rgba(0,0,0,0.24)`),t.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)});this.shadow=new V(new Ge(.76,.76),new nn({map:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})),this.shadow.rotation.x=-Math.PI/2,this.shadow.renderOrder=4,this.group.add(this.arrow,this.ring,this.aim,this.shadow),this.group.traverse(e=>e.layers.set(3)),this.arrow.visible=this.ring.visible=this.aim.visible=!1}ball(e,t,n){this.shadow.position.set(e,.015,n),this.shadow.scale.setScalar(1+t*.4),this.shadow.material.opacity=Math.max(.12,.92-t*.32)}you(e,t,n=1.95){this.t+=e,this.arrow.visible=!!t,t&&this.arrow.position.set(t.x,n+.2+Math.sin(this.t*4)*.035,t.z)}receiver(e){this.ring.visible=!!e,e&&(this.ring.position.set(e.x,.02,e.z),this.ring.scale.setScalar(1+Math.sin(this.t*6)*.04))}aimAt(e,t=.6){this.aim.visible=e!==null,e!==null&&this.aim.position.set(e,Math.max(.25,t),-Y.goal.line+.05)}hide(){this.you(0,null),this.receiver(null),this.aimAt(null)}},_f=e=>({leg:e,ox:0,oz:0,oy:0,locked:!1,lx:0,lz:0,stepping:!1,stepT:0,sx:0,sz:0,tx:0,ty:0,tz:0,ball:0,ballWant:0,bx:0,by:0,bz:0,turn:0,rule:0,knee:NaN}),vf=.17,yf=.18,bf=.085,xf=.16,Sf=.85,Cf=12,wf=[0,0,0],Tf=new Float64Array(4),Ef=class{left;right;drop=0;constructor(e,t){this.left=_f(e),this.right=_f(t)}reset(){for(let e=0;e<2;e++){let t=e===0?this.left:this.right;t.ox=t.oz=t.oy=0,t.locked=t.stepping=!1}}setBall(e,t,n,r,i){let a=e===`L`?this.left:this.right;a.ballWant=Number.isFinite(t+n+r+i)?Math.max(0,Math.min(1,i)):0,a.ballWant>0&&(a.bx=t,a.by=n,a.bz=r)}get touching(){return this.left.ball>.01||this.right.ball>.01||this.left.ballWant>0||this.right.ballWant>0}apply(e,t,n,r,i,a){this.aim(this.left,this.right,e,t,n,r,a),this.aim(this.right,this.left,e,t,n,i,a);let o=Math.max(this.short(this.left,e),this.short(this.right,e)),s=Math.max(0,Math.min(.22,o));if(this.drop+=(s-this.drop)*(s>this.drop?1-Math.exp(-n*30):1-Math.exp(-n*7)),this.drop>5e-4){e.root[1]-=this.drop;for(let t=1;t<e.pos.length;t+=3)e.pos[t]-=this.drop}this.place(this.left,e),this.place(this.right,e),this.toes(e)}follow(e,t,n,r,i,a){let o=Math.atan2(t.sin,t.cos)-a;this.lead(this.left,r.left,e,t,n,r,i,o),this.lead(this.right,r.right,e,t,n,r,i,o);let s=Math.max(r.left.down||r.left.busy>.5?this.short(this.left,e,!0):0,r.right.down||r.right.busy>.5?this.short(this.right,e,!0):0)*(1-i),c=Math.max(0,Math.min(.24,s));if(this.drop+=(c-this.drop)*(c>this.drop?1-Math.exp(-n*45):1-Math.exp(-n*9)),this.drop>5e-4){e.root[1]-=this.drop;for(let t=1;t<e.pos.length;t+=3)e.pos[t]-=this.drop}this.place(this.left,e),this.place(this.right,e),!r.own&&i<.5?(this.left.knee=Df(e,this.left.leg,this.left.knee,n),this.right.knee=Df(e,this.right.leg,this.right.knee,n)):this.left.knee=this.right.knee=NaN,this.toes(e)}toes(e){for(let t=0;t<2;t++){let{leg:n}=t===0?this.left:this.right,{toe:r}=n;Wt(wf,0,e.rot,r*4,0,0,1);let[i,a,o]=wf,s=X(i,o),c=e.pos[r*3+1]-ft.toe,l=-Math.asin(Math.min(1,Math.max(0,c)/ft.tip)),u=Math.min(ft.bend,l-Math.atan2(a,s));!(u>.01)||s<.05||(qe(Tf,0,-o/s,0,i/s,u),e.turnWorld(r,Tf),e.solveLeg(n))}}lead(e,t,n,r,i,{own:a,vf:o,vr:s},c,l){let u=t.yaw-l;if(a&&t.busy>0){let r=e.leg.ankle*3,a=e.leg.toe*3,o=n.pos[a]-n.pos[r],s=n.pos[a+2]-n.pos[r+2],c=Math.min(1,X(o,s)/.07);u-=Math.atan2(o,s),u=(e.turn+Math.atan2(Math.sin(u-e.turn),Math.cos(u-e.turn)))*t.busy*c,e.turn+=(Math.max(-2.2,Math.min(2.2,u))-e.turn)*(1-Math.exp(-i*45))}else u=Math.atan2(Math.sin(u),Math.cos(u))*(a?0:1-c),u=Math.max(-.95,Math.min(.95,u)),e.turn+=(u-e.turn)*(1-Math.exp(-i*30));Math.abs(e.turn)>.004&&(qe(Tf,0,0,1,0,e.turn),n.turnWorld(e.leg.ankle,Tf),n.solveLeg(e.leg));let d=a?t.down&&t.busy>.5?1:0:(t.down?1:.5*(1-t.busy))*(1-c);if(e.rule+=(d-e.rule)*(1-Math.exp(-i*24)),e.rule>.01){let i=X(o,s),a=i>.05?(o*r.sin-s*r.cos)/i:0,c=i>.05?(o*r.cos+s*r.sin)/i:0,l=Pn(((r.x-t.x)*a+(r.z-t.z)*c)/r.scale,i,t.down,t.y/r.scale);Wt(wf,0,n.rot,e.leg.ankle*4,0,0,1);let u=X(wf[0],wf[2]);u>.2&&(qe(Tf,0,-wf[2]/u,0,wf[0]/u,(-Math.atan2(wf[1],u)-l)*e.rule),n.turnWorld(e.leg.ankle,Tf),n.solveLeg(e.leg))}let f=e.leg.toe*3,p=n.pos[f],m=n.pos[f+1],h=n.pos[f+2];e.ball+=((t.down?0:e.ballWant)-e.ball)*(1-Math.exp(-i*(t.down?60:22)));let g=(t.x-r.x)/r.scale,_=(t.z-r.z)/r.scale,v=Math.max(1-c,t.busy);e.locked=t.down&&c<.5,e.lx=t.x,e.lz=t.z,e.tx=p+(g*r.cos-_*r.sin-p)*v,e.tz=h+(g*r.sin+_*r.cos-h)*v;let y=He(n,e.leg),b=0;t.down||(b=a?Math.max(0,y):Math.max(t.y*.7,Math.min(Math.max(0,y),t.y*3.2))),b+=(t.y/r.scale-b)*t.busy,e.oy=b,e.ty=m+(b-y)*v+Math.max(0,-y)*c*(1-t.busy),e.ball>.01&&this.toBall(e,r)}aim(e,t,n,r,i,a,o){let s=e.leg.toe*3,c=n.pos[s],l=n.pos[s+1],u=n.pos[s+2],d=r.x+(c*r.cos+u*r.sin)*r.scale,f=r.z+(-c*r.sin+u*r.cos)*r.scale;e.ball+=(e.ballWant-e.ball)*(1-Math.exp(-i*22)),e.ball>.3&&(a=!1);let p=(t.stepping?1.9:1)*vf*r.scale;if(e.stepping&&(e.stepT+=i,(!a||e.stepT>=yf)&&(e.stepping=!1)),e.stepping){let t=e.stepT/yf,n=1-t*t*(3-2*t);e.ox=e.sx*n,e.oz=e.sz*n}else a&&!e.locked&&(e.locked=!0,e.lx=d+e.ox,e.lz=f+e.oz);if(e.locked&&(e.ox=e.lx-d,e.oz=e.lz-f,a?X(e.ox,e.oz)>p&&(e.locked=!1,e.stepping=!0,e.stepT=0,e.sx=e.ox,e.sz=e.oz):e.locked=!1),!e.locked&&!e.stepping){let t=Math.exp(-i*15);e.ox*=t,e.oz*=t}let m=He(n,e.leg);e.oy+=((a?-m:Math.max(0,o-m))-e.oy)*(1-Math.exp(-i*28));let h=e.stepping?Math.sin(e.stepT/yf*Math.PI)*bf*Math.min(1,X(e.sx,e.sz)/.15):0,g=Math.max(e.oy,-m)+h,_=(e.ox*r.cos-e.oz*r.sin)/r.scale,v=(e.ox*r.sin+e.oz*r.cos)/r.scale;e.tx=c+_,e.ty=l+g,e.tz=u+v,e.ball>.01&&this.toBall(e,r)}toBall(e,t){let n=(e.bx-t.x)/t.scale,r=(e.bz-t.z)/t.scale,i=n*t.cos-r*t.sin,a=n*t.sin+r*t.cos,o=i-e.tx,s=a-e.tz,c=X(o,s);c>1e-4?(o/=c,s/=c):(o=0,s=1);let l=i-o*xf/t.scale-e.tx,u=a-s*xf/t.scale-e.tz,d=X(l,u),f=.45;d>f&&(l*=f/d,u*=f/d),e.tx+=l*e.ball,e.tz+=u*e.ball,e.ty+=(Math.max(ft.toe+.015,e.by/t.scale-.02)-e.ty)*e.ball*.8}short(e,t,n=!1){if(!n&&!e.locked&&e.ball<.3)return 0;let{hip:r,knee:i,ankle:a,toe:o}=e.leg,s=(t.rig.length(i)+t.rig.length(a))*.992,c=e.tx+t.pos[a*3]-t.pos[o*3],l=e.ty+t.pos[a*3+1]-t.pos[o*3+1],u=e.tz+t.pos[a*3+2]-t.pos[o*3+2],d=X(c-t.pos[r*3],u-t.pos[r*3+2]);return d>=s?.22:t.pos[r*3+1]-l-Math.sqrt(s*s-d*d)}place(e,t){let{hip:n,knee:r,ankle:i,toe:a}=e.leg,o=e.tx+t.pos[i*3]-t.pos[a*3],s=e.tz+t.pos[i*3+2]-t.pos[a*3+2],c=e.ty+t.pos[i*3+1]-t.pos[a*3+1];if(X(o-t.pos[i*3],c-t.pos[i*3+1],s-t.pos[i*3+2])<4e-4)return;Vt(t,n,r,i,o,c,s),t.solveLeg(e.leg);let l=He(t,e.leg);l<-.004&&(Vt(t,n,r,i,t.pos[i*3],t.pos[i*3+1]-l,t.pos[i*3+2]),t.solveLeg(e.leg))}};function Df(e,t,n,r){let{pos:i}=e,a=t.hip*3,o=t.knee*3,s=t.ankle*3,c=i[s]-i[a],l=i[s+1]-i[a+1],u=i[s+2]-i[a+2],d=X(c,l,u);if(!(d>.05))return n;c/=d,l/=d,u/=d;let f=i[o]-i[a],p=i[o+1]-i[a+1],m=i[o+2]-i[a+2];wt(Tf,0,0,-1,0,c,l,u),Wt(wf,0,e.rot,0,0,0,1);let h=Math.atan2(wf[0],wf[2]);Wt(wf,0,Tf,0,Math.sin(h),0,Math.cos(h));let g=f*c+p*l+m*u,_=f-c*g,v=p-l*g,y=m-u*g;if(X(_,v,y)<.015)return n;let b=_*wf[0]+v*wf[1]+y*wf[2],x=(wf[1]*y-wf[2]*v)*c+(wf[2]*_-wf[0]*y)*l+(wf[0]*v-wf[1]*_)*u,S=Math.atan2(x,b),C=Math.max(-.85,Math.min(Sf,S));n===n&&(C=Math.max(n-Cf*r,Math.min(n+Cf*r,C)));let w=C-S;return Math.abs(w)<.002||(qe(Tf,0,c,l,u,w),e.turnWorld(t.hip,Tf),e.solveLeg(t),qe(Tf,0,c,l,u,-w),e.turnWorld(t.ankle,Tf),e.solveLeg(t)),C}function Of(e,t){kf[0]=e.x,kf[1]=e.y,kf[2]=e.z,kf[3]=e.w,Wt(wf,0,kf,0,0,0,1);let n=X(wf[0],wf[2])||1;t.sin=wf[0]/n,t.cos=wf[2]/n}var kf=[0,0,0,1],Af=class{count;a;b;off;vel;y0=0;y1=0;oy=0;vy=0;seen=0;last=1/60;live=!1;pending=!1;k=12;constructor(e){this.count=e,this.a=new Float64Array(e*4),this.b=new Float64Array(e*4),this.off=new Float64Array(e*3),this.vel=new Float64Array(e*3)}shift(e){this.seen<2||(this.pending=!0,this.k=5/Math.max(.05,e))}forget(){this.live=this.pending=!1,this.seen=0}apply(e,t){let{a:n,b:r,off:i,vel:a,count:o}=this,s=e.q;if(this.pending){this.pending=!1,this.live=!0;let t=Math.max(this.last,1/240);for(let e=0;e<o;e++){If(r,e*4,s,e*4,Pf),If(r,e*4,n,e*4,Ff);for(let n=0;n<3;n++)i[e*3+n]=Pf[n],a[e*3+n]=Math.max(-14,Math.min(14,Ff[n]/t))}this.oy=this.y1-e.root[1],this.vy=Math.max(-2,Math.min(2,(this.y1-this.y0)/t))}if(this.live){let n=this.k,r=Math.exp(-n*t),c=Math.abs(this.oy)*4;for(let e=0;e<i.length;e++){let o=i[e],s=a[e]+o*n;i[e]=(o+s*t)*r,a[e]=(a[e]-s*n*t)*r;let l=Math.abs(i[e]);l>c&&(c=l)}let l=this.vy+this.oy*n,u=(this.oy+l*t)*r;this.vy=(this.vy-l*n*t)*r,this.oy=u,c<.004&&(this.live=!1);for(let e=0;e<o;e++){let t=i[e*3],n=i[e*3+1],r=i[e*3+2],a=Math.sqrt(t*t+n*n+r*r);if(a<1e-4)continue;let o=Math.sin(a/2)/a;jf[0]=t*o,jf[1]=n*o,jf[2]=r*o,jf[3]=Math.cos(a/2);for(let t=0;t<4;t++)Mf[t]=s[e*4+t];Ze(s,e*4,Mf,0,jf,0),Pe(s,e*4)}e.root[1]+=u}t>0&&(n.set(r),this.y0=this.y1,this.last=t,this.seen++),r.set(s),this.y1=e.root[1]}},jf=new Float64Array(4),Mf=new Float64Array(4),Nf=new Float64Array(4),Pf=new Float64Array(3),Ff=new Float64Array(3);function If(e,t,n,r,i){if(et(Nf,0,n,r,e,t),Nf[3]<0)for(let e=0;e<4;e++)Nf[e]=-Nf[e];let a=Math.sqrt(Nf[0]*Nf[0]+Nf[1]*Nf[1]+Nf[2]*Nf[2]),o=a<1e-6?2:2*Math.atan2(a,Nf[3])/a;i[0]=Nf[0]*o,i[1]=Nf[1]*o,i[2]=Nf[2]*o}var Lf=new WeakMap;function Rf(e){let t=Lf.get(e);if(t)return t;t=[];for(let n of Object.values(e.clips)){let{cut:r}=n;r&&(t.push({info:n,cut:r,q:n.q}),t.push({info:n,cut:{...r,turn:-r.turn,foot:+(r.foot===0)},q:zf(n.q,e)}))}return Lf.set(e,t),t}function zf(e,t){let n=t.bones.map(e=>e.n===`ENDSITE`?`${t.bones[e.p].n}End`:e.n),r=n.map(e=>{let t=e.startsWith(`Left`)?`Right${e.slice(4)}`:e.startsWith(`Right`)?`Left${e.slice(5)}`:e.startsWith(`LHip`)?`RHip${e.slice(4)}`:e.startsWith(`RHip`)?`LHip${e.slice(4)}`:e,r=n.indexOf(t);return r<0?n.indexOf(e):r}),i=n.length,a=new Float32Array(e.length);for(let t=0;t<e.length/(i*4);t++)for(let n=0;n<i;n++){let o=(t*i+r[n])*4,s=(t*i+n)*4;a[s]=e[o],a[s+1]=-e[o+1],a[s+2]=-e[o+2],a[s+3]=e[o+3]}return a}function Bf(e,t,n,r,i){return(e.kind===t?0:e.kind===`lean`&&t===`plant`||e.kind===`plant`&&t!==`start`&&t!==`stop`?.6:9)+Math.abs(e.turn-n)*.9+Math.abs(e.from-r)*.12+(e.foot===i?0:.7)}var Vf=class{count;list;take=null;t=0;out=0;lastKind=`none`;lastT=0;weight=0;constructor(e,t){this.count=t,this.list=Rf(e)}get playing(){return this.take?.info.name??null}stop(){this.take=null,this.weight=0,this.lastKind=`none`}update(e,t,n){let r=t.kind!==`none`&&(t.kind!==this.lastKind||t.t<this.lastT);if(this.lastKind=t.kind,this.lastT=t.t,n){let e=this.weight>0;return this.take=null,this.weight=0,e}if(r){let e=t.kind===`start`||t.kind===`stop`?0:Math.atan2(Math.sin(t.to-t.from),Math.cos(t.to-t.from)),n=null,r=2.2;for(let i of this.list){let a=Bf(i.cut,t.kind,e,t.v0,t.foot);a<r&&(r=a,n=i)}if(n)return this.take=n,this.t=Math.max(0,n.cut.plant-.085+t.t),this.out=0,this.weight=.9,!0}let i=this.take;if(!i)return!1;let a=t.kind===`none`?0:t.planted?i.cut.plant+.02-this.t:i.cut.plant-.02-this.t,o=i.info.duration-i.cut.plant,s=(t.planted&&t.kind!==`none`?o/Math.max(.2,t.dur):1)+(this.t<i.cut.plant+.1?a*5:0);return s=Math.max(.8,Math.min(1.2,s)),this.t+=e*s,t.kind===`none`&&this.t>i.cut.plant+.12&&(this.out+=e),this.t>=i.info.duration-.02||this.out>.1?(this.take=null,this.weight=0,!0):!1}apply(e,t,n){let r=this.take;if(!r||this.weight<=0)return;let i=this.t*r.info.fps,a=Math.min(r.info.frames-1,Math.floor(i)),o=Math.min(r.info.frames-1,a+1),s=i-a,{q:c}=r,l=this.count*4;for(let r=0;r<t.length;r++){let i=t[r]*4,u=0;for(let e=0;e<4;e++)u+=c[a*l+i+e]*c[o*l+i+e];let d=u<0?-s:s,f=0;for(let e=0;e<4;e++){let t=c[a*l+i+e]*(1-s)+c[o*l+i+e]*d;n[e]=t,f+=t*t}f=1/Math.sqrt(f||1);for(let e=0;e<4;e++)n[e]*=f;ht(e.q,i,n,0,this.weight)}let{root:u}=r.info;e.root[1]+=(u[a*3+1]*(1-s)+u[o*3+1]*s-e.root[1])*this.weight}},Hf=new Set([`feintL`,`feintR`]),Uf=.7,Wf=new Set([`pass`,`trap`,`feintL`,`feintR`,`celebrate`,`slump`,`header`]),Gf=new Set([`cheer`,`happy`]),Kf=9.8,qf=.2,Jf=1.5,Yf=(e,t,n)=>e<t?t:e>n?n:e,Xf=(e,t,n)=>{let r=Yf((n-e)/(t-e),0,1);return r*r*(3-2*r)},Zf=e=>Number.isFinite(e)?e:0,Qf=(e,t)=>1-Math.exp(-e*t),$f=e=>e<.4?.5-.5*Math.cos(e/.4*Math.PI):.5+.5*Math.cos((e-.4)/.6*Math.PI),ep=new Float64Array(4),tp=new Float64Array(3),np=class{human;lib;rig;pose;over;inertial;moves;bones;live=[];top;arm;gait;gaitInfo;mix=In();weights=new Float64Array(Mn.length);rest=1;feet;ground={x:0,z:0,sin:0,cos:1,scale:1};b;phase=Math.random();vf=0;vr=0;warp=0;roll=0;pitch=0;brake=0;brakeT=Math.random();twist=0;crouch=0;running=0;guard=null;guardW=0;guardT=Math.random()*2;carry=0;carryT=0;idleName;now;old=null;fadeLeft=0;fadeTotal=1;shot=null;hasPose=!1;px=0;pz=0;cx=0;cz=0;settle=!1;rx=0;rz=0;look=!1;facePitch=0;lookX=0;lookY=0;lookZ=0;lookW=0;lookYaw=0;lookPitch=0;effort=0;breath=Math.random();leanYaw=0;leanWant=0;tall=0;tallWant=0;lean=0;pivotWant=0;pivotSide=1;pivot=0;push=0;habit={lean:(Math.random()-.5)*.07,arms:Math.random()*.1,tempo:.92+Math.random()*.16,bounce:1};steps=null;level;wobble=0;loose=0;calm=0;acc=Math.random()*.04;detail=`auto`;constructor(e,t,n=`idle`){this.human=e,this.lib=t;let r=t.bones.map(t=>e.byName[t.n]??null);this.rig=new Re(t.bones.map((e,t)=>({n:e.n,p:e.p,o:e.p>=0&&r[t]&&e.n!==`ENDSITE`?r[t].position.toArray():e.o}))),this.bones=r.map((e,n)=>t.bones[n].n===`ENDSITE`?null:e),this.pose=new Ft(this.rig),this.over=new Ft(this.rig),this.inertial=new Af(this.rig.count),this.moves=new Vf(t,this.rig.count),this.feet=new Ef(this.rig.left,this.rig.right);let i=e=>this.rig.index(e);this.b={back:i(`LowerBack`),spine:i(`Spine`),spine1:i(`Spine1`),neck:i(`Neck`),neck1:i(`Neck1`),head:i(`Head`),la:i(`LeftArm`),ra:i(`RightArm`),ls:i(`LeftShoulder`),rs:i(`RightShoulder`)},this.top=new Float64Array(this.rig.count),this.arm=Uint8Array.from(this.rig.names,e=>+!!/^(Left|Right)(Shoulder|Arm|ForeArm|Hand|Finger|Thumb)/.test(e)),this.rig.names.forEach((e,t)=>{e!==`ENDSITE`&&e!==`LHipJoint`&&e!==`RHipJoint`&&this.live.push(t),this.top[t]=e===`Hips`?.22:/Leg|Foot|Toe|HipJoint/.test(e)?0:e===`LowerBack`?.75:1});let a=t.clips.walk;this.gait=Mn.map(e=>t.clips[e]??(e===`sprint`?t.clips.run:null)??a),this.gaitInfo=this.gait.map(e=>({speed:Math.max(.5,X(e.speed,e.side)),stride:e.stride})),this.level=this.gait.map(e=>{let t=0;for(let n=0;n<e.frames;n++)t+=e.root[n*3+1];return t/e.frames}),this.idleName=n,this.now={info:this.clip(n),t:Math.random()*this.clip(n).duration}}clip(e){return this.lib.clips[e]??this.lib.clips.idle}follow(e,t){this.steps=e,this.habit.lean=t.lean,this.habit.arms=t.arms*.24,this.habit.bounce=t.bounce}setIdle(e,t=.4){e!==this.idleName&&(this.idleName=e,this.refreshRest(t))}windClip=null;windT=0;windW=0;stanceNow=`idle`;get stance(){return this.stanceNow}setStance(e){e!==this.stanceNow&&(this.stanceNow=e,this.refreshRest(.28))}refreshRest(e){let t=this.idleName===`idle`?this.stanceNow:this.idleName,n=this.clip(t);if(n!==this.now.info){if(this.old?.info===n){let e=this.now;this.now=this.old,this.old=e,this.fadeLeft=this.fadeTotal-this.fadeLeft}else this.old&&this.fadeLeft>.02&&this.inertial.shift(Math.min(.25,e)),this.old=this.now,this.now={info:n,t:Math.random()*n.duration},this.fadeLeft=this.fadeTotal=Math.max(.05,e)}}has(e){return e in this.lib.clips}get busy(){return this.shot!==null}get playing(){return this.shot?.info.name??null}stop(){this.shot=null,this.moves.stop(),this.inertial.forget()}release(e){let t=this.shot;t&&(t.end=Math.min(t.end,t.t+e))}seek(e){this.shot&&(this.shot.t=Math.max(this.shot.from,e))}setWind(e,t,n){this.windClip=n>0?this.lib.clips[e]??null:this.windClip,this.windT=t,this.windW=n}play(e){let t=this.clip(e.name);this.shot&&e.layer===`full`&&this.shot.spec.layer===`full`&&this.shot.weight>.5&&(e={...e,fadeIn:0}),this.shot&&this.inertial.shift(.2);let n=e.from??0,r=t.travels&&n>0?t.rootAt(n):null;this.shot={info:t,spec:e,t:n,from:n,end:t.duration,contacted:!1,weight:0,legs:1,startX:r?.[0]??0,startZ:r?.[1]??0},this.settle=!0}get footing(){return this.feet}lookAt(e,t=0,n=0){this.look=e!==null&&Number.isFinite(e+t+n),this.look&&(this.lookX=e,this.lookY=t,this.lookZ=n)}setBallTouch(e,t,n,r,i){this.feet.setBall(e,t,n,r,i),i>.05&&(this.carryT=.9)}setCarry(){this.carryT=.3}setEffort(e){this.effort=Number.isFinite(e)?Yf(e,0,1):0}setUpright(e){this.tallWant=+!!e}setLean(e,t){Number.isFinite(e+t)&&(this.leanYaw=e,this.leanWant=Yf(t,0,1))}setPivot(e,t){this.pivotWant=Number.isFinite(e)?Yf(e,0,1):0,this.pivotSide=t<0?-1:1}get stride(){return this.phase}update(e,t,n=0,r=0,i=0){t=Zf(t),n=Zf(n),r=Zf(r),i=Zf(i),e=e>0?Math.min(e,.1):0;let a=!this.shot&&!this.look&&this.effort<.05&&!this.feet.touching&&Math.abs(t)+Math.abs(i)+Math.abs(n)<.01;this.calm=a?this.calm+e:0;let o=this.detail===`crowd`||this.detail===`auto`&&this.calm>1.5;if(o&&this.hasPose){if(this.acc+=e,this.acc<.045)return;e=Math.min(this.acc,.1)}this.acc=0;let s=this.human.root,c=this.ground;Of(s.quaternion,c),c.x=s.position.x,c.z=s.position.z,c.scale=s.scale.x||1,this.locomotion(e,t/c.scale,i/c.scale,r),this.sampleBase(e);let l=this.applyShot(e);this.inertial.apply(this.pose,e),this.placeRoot(e);let u=this.pose,d=this.shot?this.shot.weight*this.shot.legs:0;if(this.balance(e,X(this.vf,this.vr)*c.scale,n,r,d),u.solve(),this.torso(e,n,d),!o&&this.now.info.name!==`sit`){let t=this.shot,n=this.downL,r=this.downR;if(t&&t.weight*t.legs>.5){let e=Yf(Math.round(t.t*t.info.fps),0,t.info.frames-1);n=t.info.left[e]===1,r=t.info.right[e]===1}if(this.steps){let t=Math.max(this.shot&&this.shot.spec.layer!==`full`?d:0,Gf.has(this.idleName)?Xf(.8,1,this.rest)*(1-d):0);this.loose+=Yf(t-this.loose,-e*12,e*12),this.feet.follow(u,c,e,this.steps,this.loose,this.warp*(1-this.rest)*(1-d))}else this.feet.apply(u,c,e,n,r,.03*(1-this.rest)*(1-d))}this.write(),this.hasPose=!0,this.human.limbs&&this.tellHands(this.human.limbs.cues);let f=this.shot;f&&!f.contacted&&f.info.contact!==void 0&&f.t>=f.info.contact&&(f.contacted=!0,f.spec.onContact?.()),f&&l&&this.shot===f&&(this.shot=null,this.settle=!0,f.spec.onDone?.())}locomotion(e,t,n,r){let i=this.steps,a=Qf(11,e);i?(this.vf=i.walking?i.vf/this.ground.scale:0,this.vr=i.walking?i.vr/this.ground.scale:0):(this.vf+=(t-this.vf)*a,this.vr+=(n-this.vr)*a),Nn(this.gaitInfo,this.vf,this.vr,this.mix);let o=this.weights,s=Qf(i?14:10,e),c=0,l=0;for(let e=0;e<o.length;e++)o[e]+=(this.mix.w[e]-o[e])*s,o[e]<1e-4&&(o[e]=0),c+=o[e],l+=o[e]*this.gaitInfo[e].stride;this.rest=Math.max(0,1-c),this.warp+=(this.mix.warp-this.warp)*Qf(9,e);let u=X(t,n),d=l>.02?Math.min(3.2,u/Math.max(.15,l)):0;this.phase=i?i.phase:(this.phase+d*e)%1,this.wobble+=((i?.wobble??0)-this.wobble)*Qf(14,e);let f=Xf(3.5,8,-r)*Xf(1,2.4,Math.abs(t))*(i?.35*(1-this.moves.weight):1);this.brake+=(f*.7-this.brake)*Qf(f*.7>this.brake?12:6,e);let p=this.stanceNow===`idle`?0:1-this.rest;this.carryT=Math.max(0,this.carryT-e),this.carry+=(+(this.carryT>0)-this.carry)*Qf(4,e),this.running=c>.01?(o[1]*.5+o[2]+o[3])/c:0,this.crouch+=(p*.075*Math.min(1,c)*(1-.8*this.running)+this.carry*(.045-.02*this.running)-this.crouch)*Qf(6,e);let m=Xf(3,9,r)*(1-Xf(1.5,4,Math.abs(t)));this.push+=(m-this.push)*Qf(m>this.push?16:6,e),this.pivot+=(this.pivotWant-this.pivot)*Qf(14,e),this.lean+=(this.leanWant-this.lean)*Qf(10,e),this.breath=(this.breath+e*(.27+.5*this.effort))%1}downL=!0;downR=!0;sumL=0;sumR=0;add(e,t,n){this.accumulate(this.pose,e,t,n);let r=Math.min(e.frames-1,Math.floor(t));this.sumL+=e.left[r]*n,this.sumR+=e.right[r]*n}sampleBase(e){let t=this.pose;t.q.fill(0),t.root.fill(0),this.sumL=this.sumR=0;let n=this.rest*(1-this.brake);this.now.t=(this.now.t+e*this.habit.tempo)%this.now.info.duration;let r=1;this.old&&(this.fadeLeft-=e,this.old.t=(this.old.t+e*this.habit.tempo)%this.old.info.duration,this.fadeLeft<=0?this.old=null:r=1-Xf(0,1,this.fadeLeft/this.fadeTotal)),n>.001&&(this.add(this.now.info,this.now.t*this.now.info.fps,n*r),this.old&&r<.999&&this.add(this.old.info,this.old.t*this.old.info.fps,n*(1-r)));for(let e=0;e<this.weights.length;e++){let t=this.weights[e]*(1-this.brake);if(t<.002)continue;let n=this.gait[e];this.add(n,this.phase*n.frames,t)}if(this.brake>.002){let t=this.lib.clips.brake;this.brakeT=(this.brakeT+e*.8)%1,t?this.add(t,this.brakeT*t.frames,this.brake):this.add(this.now.info,this.now.t*this.now.info.fps,this.brake)}for(let e=0;e<this.live.length;e++)Pe(t.q,this.live[e]*4);for(let e=0;e<this.rig.count;e++)t.q[e*4]===0&&t.q[e*4+1]===0&&t.q[e*4+2]===0&&t.q[e*4+3]===0&&(t.q[e*4+3]=1);if(this.stanceNow!==`idle`&&(this.guard=this.lib.clips[this.stanceNow]??null),this.guardW+=((this.stanceNow===`idle`?0:1)-this.guardW)*Qf(7,e),this.guardT+=e,this.guard&&this.guardW>.02){let e=this.guard,n=this.weights[0]+this.weights[1]*.4;if(n>.02){let r=this.over;r.q.fill(0),this.accumulate(r,e,this.guardT*e.fps,1);for(let e=0;e<this.live.length;e++){let i=this.live[e];this.top[i]<.7||i>=this.b.neck&&i<=this.b.head||(Pe(r.q,i*4),ht(t.q,i*4,r.q,i*4,n*.55*this.guardW))}}}if(this.windClip&&this.windW>.01){let e=this.over;e.q.fill(0),this.accumulate(e,this.windClip,this.windT*this.windClip.fps,1);for(let n=0;n<this.live.length;n++){let r=this.live[n];this.top[r]<.7||r>=this.b.neck&&r<=this.b.head||(Pe(e.q,r*4),ht(t.q,r*4,e.q,r*4,.65*this.windW))}}if(this.steps&&(this.moves.update(e,this.steps.cut,this.steps.own)&&this.inertial.shift(.24),this.moves.apply(t,this.live,ip)),this.downL=this.sumL>.62,this.downR=this.sumR>.62,this.habit.bounce!==1)for(let e=0;e<this.weights.length;e++){let n=this.weights[e]*(1-this.brake);if(n<.01)continue;let r=this.gait[e];t.root[1]+=(r.root[Math.floor(this.phase*r.frames)%r.frames*3+1]-this.level[e])*n*(this.habit.bounce-1)}t.root[1]-=this.crouch+this.push*.05+this.pivot*.11*(1-this.moves.weight)+this.wobble*.06}accumulate(e,t,n,r){let i=t.frames,a=t.kind===`loop`,o=a?(Math.floor(n)%i+i)%i:Yf(Math.floor(n),0,i-1),s=a?(o+1)%i:Math.min(i-1,o+1),c=Yf(n-Math.floor(n),0,1),l=r*(1-c),u=r*c;for(let n=0;n<3;n++)e.root[n]+=t.root[o*3+n]*l+t.root[s*3+n]*u;let d=e.q,f=t.q,p=o*this.rig.count*4,m=s*this.rig.count*4;for(let e=0;e<this.live.length;e++){let t=this.live[e]*4,n=p+t,r=m+t,i=f[n]*f[r]+f[n+1]*f[r+1]+f[n+2]*f[r+2]+f[n+3]*f[r+3]<0?-u:u,a=f[n]*l+f[r]*i,o=f[n+1]*l+f[r+1]*i,s=f[n+2]*l+f[r+2]*i,c=f[n+3]*l+f[r+3]*i,h=d[t]*a+d[t+1]*o+d[t+2]*s+d[t+3]*c<0?-1:1;d[t]+=a*h,d[t+1]+=o*h,d[t+2]+=s*h,d[t+3]+=c*h}}applyShot(e){let t=this.shot;if(!t)return!1;let{info:n,spec:r}=t;t.t+=e*(r.speed??1);let i=t.end-t.t,a=r.fadeIn??.12,o=r.fadeOut??.25,s=Yf(Math.min(a>0?(t.t-t.from)/a:1,o>0?i/o:+(i>0)),0,1);t.weight=s*s*(3-2*s)*(r.amount??1);let c=this.steps&&r.layer===`full`?!1:r.layer?r.layer===`upper`:Wf.has(n.name),l=this.steps&&Hf.has(n.name)?0:this.steps&&!c?+!!this.steps.own:c?r.layer===`upper`?0:1-Xf(.7,1.9,X(this.vf,this.vr)):1;t.legs=t.t-e<=t.from?l:t.legs+(l-t.legs)*Qf(9,e);let u=this.over;u.q.fill(0),u.root.fill(0),this.accumulate(u,n,Yf(t.t,0,n.duration)*n.fps,1);let d=this.pose,f=r.arms?Xf(0,r.arms,t.t-t.from):1;for(let e=0;e<this.live.length;e++){let n=this.live[e];Pe(u.q,n*4);let r=t.weight*Math.max(t.legs,this.top[n])*(this.arm[n]?f:1);r>.001&&ht(d.q,n*4,u.q,n*4,r)}let p=t.weight*t.legs;if(d.root[1]+=(u.root[1]-d.root[1])*p,this.steps){for(let e=0;e<3;e+=2){let t=r.ride?n.root[e]:0,i=r.ride?u.root[e]-t:0;d.root[e]=i+d.root[e]*(1-p)+(r.ride?t:u.root[e])*p}return i<=0}for(let e=0;e<3;e+=2){let r=d.root[e];if(n.travels){let i=t.t>n.duration/2;r+=i?n.rootEnd[e/2]:e===0?t.startX:t.startZ}d.root[e]=r+(u.root[e]-r)*p}return i<=0}placeRoot(e){let t=this.pose,n=this.ground,r=X(n.x-this.rx,n.z-this.rz);this.rx=n.x,this.rz=n.z;let i=n.x+(t.root[0]*n.cos+t.root[2]*n.sin)*n.scale,a=n.z+(-t.root[0]*n.sin+t.root[2]*n.cos)*n.scale;if(this.settle&&this.hasPose){let e=this.px-i,t=this.pz-a,r=X(e,t);r<2.6*n.scale&&(this.cx=e,this.cz=t),r>.35&&this.feet.reset()}else{let t=Math.exp(-e*9);this.cx*=t,this.cz*=t,r>.7+e*9&&(this.cx=this.cz=0,this.feet.reset())}e>0&&(this.settle=!1),this.px=i+this.cx,this.pz=a+this.cz,(this.cx!==0||this.cz!==0)&&(t.root[0]+=(this.cx*n.cos-this.cz*n.sin)/n.scale,t.root[2]+=(this.cx*n.sin+this.cz*n.cos)/n.scale)}balance(e,t,n,r,i){let a=1-i,o,s,c=this.steps;if(c){let{sin:e,cos:t}=this.ground,n=(c.ax*e+c.az*t)/Kf,r=(c.ax*t-c.az*e)/Kf,i=1-.4*this.moves.weight;o=Yf(-Math.atan(r)*.62*i,-.52,.52)*a,s=Yf(Math.atan(n)*.42*i,-.3,.36)*a}else o=Yf(Math.atan(-n*t/Kf)*.62,-.42,.42)*a,s=Yf(r*.03,-.17,.24)*Xf(.2,1.5,t+Math.max(0,r)*.2)*a;let l=this.leanYaw-Math.atan2(this.ground.sin,this.ground.cos),u=-Math.sin(l)*.27*this.lean*a-(this.steps?0:this.pivotSide*.2*this.pivot)*a,d=(Math.cos(l)*.1+.05)*this.lean*a;this.roll+=(o+u-this.roll)*Qf(c?13:7,e),this.pitch+=(s+d-this.pitch)*Qf(c?12:6.5,e),Number.isFinite(this.roll)||(this.roll=0),Number.isFinite(this.pitch)||(this.pitch=0);let f=this.pose;Math.abs(this.warp)>.002&&(qe(ep,0,0,1,0,-this.warp*(1-this.rest)*a),op(f,ep,!1)),f.root[1]-=Math.abs(this.roll)*(c?.1:.17)+Math.max(0,-this.pitch)*.2;let p=X(this.roll,this.pitch);if(p>.002){qe(ep,0,this.pitch/p,0,this.roll/p,p);let e=f.root[0],t=f.root[2];op(f,ep,!0),c&&(f.root[0]=e+(f.root[0]-e)*i,f.root[2]=t+(f.root[2]-t)*i)}}torso(e,t,n){let r=this.pose,i=this.b,a=1-n,o=this.steps,s=0;if(o&&o.aimed>.01){let e=o.aim-Math.atan2(this.ground.sin,this.ground.cos);s=Yf(Math.atan2(Math.sin(e),Math.cos(e)),-.85,.85)*o.aimed*a}else this.look||(s=Yf(t*.07,-.35,.35)*a);this.twist+=(s-this.twist)*Qf(o?15:7,e);let c=this.warp*(1-this.rest)*a,l=this.ground,u=0;if(this.look){let t=i.head*3,a=(this.lookX-l.x)/l.scale,o=(this.lookZ-l.z)/l.scale,s=a*l.cos-o*l.sin-r.pos[t],c=a*l.sin+o*l.cos-r.pos[t+2],d=(this.lookY-this.human.root.position.y)/l.scale-r.pos[t+1]-.08,f=X(s,c),p=Math.atan2(s,c);if(u=(1-Xf(1.9,2.5,Math.abs(p)))*(1-.9*n),f>.05&&u>0){Wt(tp,0,r.rot,i.head*4,0,0,1);let t=Math.atan2(tp[0],tp[2]),n=Math.atan2(tp[1],X(tp[0],tp[2])),a=Yf(p,-1.35,1.35)-t,o=Yf(Math.atan2(d,f)*(d<0?Uf:1),-.62,.5)+this.pitch*.8,s=Qf(9,e);this.lookYaw+=(Yf(a,-1.4,1.4)-this.lookYaw)*s,this.facePitch+=(o-this.facePitch)*s,this.lookPitch=Yf(this.facePitch-n,-.7,.95)}}this.lookW+=(u-this.lookW)*Qf(5,e),Number.isFinite(this.lookYaw+this.lookPitch+this.facePitch)||(this.lookYaw=this.lookPitch=this.facePitch=0);let d=this.lookYaw*this.lookW,f=this.lookPitch*this.lookW,p=$f(this.breath),m=(.016+.05*this.effort)*(1-.45*(1-this.rest))*a,h=Xf(.45,1,this.effort)*this.rest*a,g=this.habit.lean+this.crouch*2+this.carry*.06+this.push*.12+this.pivot*.16+h*.2;if(this.tall+=(this.tallWant-this.tall)*Qf(12,e),this.tall>.01){let e=i.neck*3,t=Math.atan2(r.pos[e+2]-r.pos[2],r.pos[e+1]-r.pos[1]);g+=(Math.min(g,(qf-t)*Jf)-g)*this.tall*a}let _=Yf(d*.36,-.45,.45)+this.twist+c,v=-this.roll*(1-.7*this.lean);this.bend(i.back,_*.3,g*.3,v*.12),this.bend(i.spine,_*.35,g*.35-f*.06,v*.14),this.bend(i.spine1,_*.35,g*.35-f*.1-(p-.5)*m,v*.14);let y=d-Yf(d*.36,-.45,.45)+this.twist*.5;this.bend(i.neck,y*.3,-f*.2-g*.3+(p-.5)*m*.8,v*.12),this.bend(i.neck1,y*.3,-f*.24-g*.3,v*.12),this.bend(i.head,y*.4,-f*.4-g*.3,v*.12),r.solve(i.head+1);let b=p*m*1.9;if(b>.002){Wt(tp,0,r.rot,i.spine1*4,0,0,1);let e=X(tp[0],tp[1],tp[2])||1;qe(ep,0,tp[0]/e,tp[1]/e,tp[2]/e,b),r.turnWorld(i.ls,ep),qe(ep,0,tp[0]/e,tp[1]/e,tp[2]/e,-b),r.turnWorld(i.rs,ep),r.solve(Math.min(i.ls,i.rs))}let x=(Math.abs(this.roll)*.9+this.habit.arms*.5+this.carry*.22+this.wobble*1.15)*a;if(x>.01){Wt(tp,0,r.rot,0,0,0,1);let e=X(tp[0],tp[2])||1;qe(ep,0,tp[0]/e,0,tp[2]/e,x*(.7+.7*Xf(0,.12,this.roll))),r.turnWorld(i.la,ep),qe(ep,0,tp[0]/e,0,tp[2]/e,-x*(.7+.7*Xf(0,.12,-this.roll))),r.turnWorld(i.ra,ep),r.solve(i.la)}}bend(e,t,n,r=0){if(Math.abs(t)+Math.abs(n)+Math.abs(r)<8e-4)return;let i=this.pose;Wt(tp,0,i.rot,e*4,1,0,0);let a=X(tp[0],tp[2])||1;qe(ep,0,tp[0]/a,0,tp[2]/a,n),r!==0&&(qe(rp,0,0,0,1,r),Ze(ap,0,rp,0,ep,0),ep.set(ap)),qe(rp,0,0,1,0,t),Ze(ip,0,rp,0,ep,0),i.turnWorld(e,ip),i.solve(e,this.b.head+1)}tellHands(e){let t=this.shot,n=this.idleName===`idle`?``:this.idleName;e.run=(1-this.rest)*Xf(.4,2,X(this.vf,this.vr)),e.fast=Xf(3,6,X(this.vf,this.vr)),e.brace=Math.min(1,Math.max(this.wobble*1.4,this.pivot,this.brake,this.push*.8,this.moves.weight*.75,this.lean*.8,this.windW*.7,Xf(.12,.4,Math.abs(this.roll))*.8)),e.ready=this.stanceNow===`idle`?.35:1,e.clip=t?t.info.name:n,e.clipW=t?t.weight:n?this.rest:0}write(){let{q:e,root:t}=this.pose,n=Number.isFinite(t[0]+t[1]+t[2]);for(let t=0;n&&t<this.live.length;t++){let r=this.live[t]*4;n=Number.isFinite(e[r]+e[r+1]+e[r+2]+e[r+3])}if(!n)this.feet.reset(),this.cx=this.cz=this.roll=this.pitch=this.warp=this.vf=this.vr=this.lean=this.pivot=this.push=0;else{this.bones[0]?.position.set(t[0],t[1],t[2]);for(let t=0;t<this.live.length;t++){let n=this.live[t];this.bones[n]?.quaternion.set(e[n*4],e[n*4+1],e[n*4+2],e[n*4+3])}}}},rp=new Float64Array(4),ip=new Float64Array(4),ap=new Float64Array(4);function op(e,t,n){for(let t=0;t<4;t++)ap[t]=e.q[t];Ze(e.q,0,t,0,ap,0),n&&(Wt(tp,0,t,0,0,e.root[1],0),e.root[0]+=tp[0],e.root[1]=tp[1],e.root[2]+=tp[2])}function sp(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new f;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=cp(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=cp(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function cp(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new U(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function lp(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function up(e){let t=e.map(e=>{let t=new fe;return t.name=e.n,t.position.set(...e.o),t});return e.forEach((e,n)=>{e.p>=0&&t[e.p].add(t[n])}),t[0].updateMatrixWorld(!0),{bones:t,byName:Object.fromEntries(t.map(e=>[e.name,e]))}}var dp=new Ee({vertexColors:!0,roughness:.78,metalness:0});dp.userData.shared=!0;var fp=new Set;function pp(e,t,n){let r=new L(t),i=e.getAttribute(`position`).count,a=new Float32Array(i*3),o=new Uint16Array(i*4),s=new Float32Array(i*4);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b,o[e*4]=n,s[e*4]=1;return e.setAttribute(`color`,new U(a,3)),e.setAttribute(`skinIndex`,new U(o,4)),e.setAttribute(`skinWeight`,new U(s,4)),e}var mp=new J(0,1,0);function hp(e,t,n,r,i=1){let a=new J().subVectors(t,e),o=a.length(),s=new en(r,n,o,12,1);return i!==1&&s.scale(1,1,i),s.applyQuaternion(new K().setFromUnitVectors(mp,a.normalize())),s.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),s}function gp(e,t,n=1,r=1,i=1){let a=new pt(t,14,10);return a.scale(n,r,i),a.translate(e.x,e.y,e.z),a}var _p=(e,t,n)=>new J().lerpVectors(e,t,n);function vp(e,t,n){let r=e=>t.indexOf(e),i=e=>n(r(e)),a=[],o=(e,t,n)=>a.push(pp(e,t,r(n))),s=e.winter,c=e.cold,l=s?1.22:1;for(let t of[`Left`,`Right`]){let n=i(`${t}UpLeg`),r=i(`${t}Leg`),a=i(`${t}Foot`),l=i(`${t}ToeBase`);if(s)o(hp(n,r,.095,.072),e.bottom,`${t}UpLeg`),o(hp(r,_p(r,a,.82),.068,.056),e.bottom,`${t}Leg`);else if(c)o(hp(n,r,.095,.068),c.pants,`${t}UpLeg`),o(hp(r,_p(r,a,.92),.066,.046),c.pants,`${t}Leg`);else{let i=_p(n,r,.5);o(hp(n,i,.1,.088),e.bottom,`${t}UpLeg`),o(hp(i,r,.072,.056),e.skin,`${t}UpLeg`),o(hp(_p(r,a,.18),a,.058,.04),e.socks,`${t}Leg`),o(hp(r,_p(r,a,.2),.056,.058),e.skin,`${t}Leg`)}o(gp(r,c?.066:.058),c?c.pants:s?e.bottom:e.skin,`${t}Leg`);let u=l.clone().add(new J().subVectors(l,a).setY(0).normalize().multiplyScalar(.07)),d=c?.shoes??e.shoes;o(gp(a,.05),d,`${t}Foot`),o(hp(a,l,.05,.045,.85),d,`${t}Foot`),o(hp(l,u,.045,.035,.8),d,`${t}ToeBase`)}o(gp(i(`Hips`).clone().add(new J(0,.02,0)),.155,1.05*l,.72,.72*l),c?.pants??e.bottom,`Hips`);let u=i(`LowerBack`),d=i(`Spine`),f=i(`Spine1`),p=i(`Neck`);o(hp(u,d,.14*l,.135*l,.7),e.top,`LowerBack`),o(hp(d,f,.145*l,.155*l,.7),e.top,`Spine`),o(hp(f,p,.165*l,.13*l,.68),e.top,`Spine1`),o(gp(f,.16*l,1,.8,.7),e.top,`Spine1`);for(let t of[`Left`,`Right`]){let n=i(`${t}Shoulder`),r=i(`${t}Arm`),a=i(`${t}ForeArm`),u=i(`${t}Hand`);if(o(hp(n,r,.07*l,.065*l),e.top,`${t}Shoulder`),o(gp(r,.066*l),e.top,`${t}Arm`),s)o(hp(r,a,.064*l,.055*l),e.top,`${t}Arm`),o(gp(a,.055*l),e.top,`${t}ForeArm`),o(hp(a,u,.055*l,.048*l),e.top,`${t}ForeArm`);else{let n=_p(r,a,.48);o(hp(r,n,.066,.06),e.top,`${t}Arm`);let i=c?.under??e.skin;o(hp(n,a,.05,.044),i,`${t}Arm`),o(gp(a,.044),i,`${t}ForeArm`),o(hp(a,u,.043,.033),i,`${t}ForeArm`)}let d=u.clone().add(new J().subVectors(u,a).normalize().multiplyScalar(.09));o(hp(u,d,.036,.03,.55),e.gloves??c?.gloves??(s?e.top:e.skin),`${t}Hand`),o(gp(d,.03,1,1,.6),e.gloves??c?.gloves??(s?`#2b2e36`:e.skin),`${t}Hand`)}let m=i(`Neck1`),g=i(`Head`);o(hp(p,m,.055,.05),e.skin,`Neck`),c&&o(hp(p,_p(m,g,.55),.07,.058),c.under,`Neck1`),o(hp(m,g,.05,.05),e.skin,`Neck1`);let _=g.clone().add(new J(0,.09,.01));o(gp(_,.105,.92,1.1,1),e.skin,`Head`);let v=new h(.018,.04,6);v.rotateX(Math.PI/2),v.translate(_.x,_.y-.005,_.z+.11),o(v,e.skin,`Head`);for(let t of[-1,1])o(gp(_.clone().add(new J(t*.095,0,0)),.022,.6,1,1),e.skin,`Head`);if(s){let e=new pt(.115,14,8,0,Math.PI*2,0,Math.PI/1.85);e.translate(_.x,_.y+.015,_.z-.005),o(e,s.hat,`Head`),o(gp(_.clone().add(new J(0,.13,-.01)),.04),s.pompom,`Head`),o(hp(p.clone().add(new J(0,-.02,0)),m.clone().add(new J(0,.02,0)),.09,.085,.9),s.scarf,`Neck`)}else if(c&&c.hat!==`band`){let e=new pt(.115,14,8,0,Math.PI*2,0,Math.PI/2);e.translate(_.x,_.y+.025,_.z-.008),o(e,c.hatColor,`Head`),c.hat!==`skull`&&o(hp(_.clone().add(new J(0,.015,-.006)),_.clone().add(new J(0,.06,-.01)),.119,.117),c.cuff,`Head`),c.hat===`pom`&&o(gp(_.clone().add(new J(0,.155,-.015)),.034),c.pompom??c.cuff,`Head`)}else{c&&o(hp(_.clone().add(new J(0,.022,-.006)),_.clone().add(new J(0,.07,-.01)),.113,.113),c.hatColor,`Head`);let t=new pt(.11,14,8,0,Math.PI*2,0,Math.PI/2.1);t.translate(_.x,_.y+.012,_.z-.012),o(t,e.hair,`Head`)}let y=sp(a,!1);for(let e of a)e.dispose();return y}var yp={name:`figure`,takes:()=>!0,make(e,t){let{bones:n,byName:r}=up(t),i=vp(e,n.map(e=>e.name),e=>new J().setFromMatrixPosition(n[e].matrixWorld)),a=new It(i,dp);return fp.add(a),a.addEventListener(`removed`,()=>fp.delete(a)),a.bind(new St(n),new F),{nodes:[n[0],a],meshes:[a],bones:n,byName:r}},dress({meshes:e,bones:t},n){let r=e[0],i=r.skeleton.boneInverses;r.geometry.dispose(),r.geometry=vp(n,t.map(e=>e.name),e=>new J().setFromMatrixPosition(new F().copy(i[e]).invert()))},simplify(){if(!(dp instanceof w)){dp=new w({vertexColors:!0}),dp.userData.shared=!0;for(let e of fp)e.material=dp}}};function bp(e){let t=new Map,n=new Map,r=e.clone();return xp(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function xp(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)xp(e.children[r],t.children[r],n)}var Sp=class extends ne{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new kp(e)}),this.register(function(e){return new Ap(e)}),this.register(function(e){return new jp(e)}),this.register(function(e){return new Bp(e)}),this.register(function(e){return new Vp(e)}),this.register(function(e){return new Hp(e)}),this.register(function(e){return new Np(e)}),this.register(function(e){return new Pp(e)}),this.register(function(e){return new Fp(e)}),this.register(function(e){return new Ip(e)}),this.register(function(e){return new Op(e)}),this.register(function(e){return new Lp(e)}),this.register(function(e){return new Mp(e)}),this.register(function(e){return new zp(e)}),this.register(function(e){return new Rp(e)}),this.register(function(e){return new Ep(e)}),this.register(function(e){return new Up(e,Tp.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Up(e,Tp.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Wp(e)})}load(t,n,r,i){let a=this,o;if(this.resourcePath!==``)o=this.resourcePath;else if(this.path!==``){let e=ie.extractUrlBase(t);o=ie.resolveURL(e,this.path)}else o=ie.extractUrlBase(t);this.manager.itemStart(t);let s=function(e){i?i(e):console.error(e),a.manager.itemError(t),a.manager.itemEnd(t)},c=new e(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType(`arraybuffer`),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(e){try{a.parse(e,o,function(e){n(e),a.manager.itemEnd(t)},s)}catch(e){s(e)}},r,s)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Gp){try{a[Tp.KHR_BINARY_GLTF]=new Jp(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Tp.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new bm(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Tp.KHR_MATERIALS_UNLIT:a[t]=new Dp;break;case Tp.KHR_DRACO_MESH_COMPRESSION:a[t]=new Yp(i,this.dracoLoader);break;case Tp.KHR_TEXTURE_TRANSFORM:a[t]=new Xp;break;case Tp.KHR_MESH_QUANTIZATION:a[t]=new Zp;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Cp(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function wp(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Tp={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Ep=class{constructor(e){this.parser=e,this.name=Tp.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],s,c=new L(16777215);o.color!==void 0&&c.setRGB(o.color[0],o.color[1],o.color[2],i);let l=o.range===void 0?0:o.range;switch(o.type){case`directional`:s=new O(c),s.target.position.set(0,0,-1),s.add(s.target);break;case`point`:s=new Rt(c),s.distance=l;break;case`spot`:s=new Ht(c),s.distance=l,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle===void 0?0:o.spot.innerConeAngle,o.spot.outerConeAngle=o.spot.outerConeAngle===void 0?Math.PI/4:o.spot.outerConeAngle,s.angle=o.spot.outerConeAngle,s.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,s.target.position.set(0,0,-1),s.add(s.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+o.type)}return s.position.set(0,0,0),fm(s,o),o.intensity!==void 0&&(s.intensity=o.intensity),s.name=t.createUniqueName(o.name||`light_`+e),r=Promise.resolve(s),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Dp=class{constructor(){this.name=Tp.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(e,t,n){let r=[];e.color=new L(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let t=a.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],i),e.opacity=t[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,a.baseColorTexture,zt))}return Promise.all(r)}},Op=class{constructor(e){this.parser=e,this.name=Tp.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=wp(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},kp=class{constructor(e){this.parser=e,this.name=Tp.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return wp(this.parser,e,this.name)===null?null:ye}extendMaterialParams(e,t){let n=wp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new z(e,e)}return Promise.all(r)}},Ap=class{constructor(e){this.parser=e,this.name=Tp.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return wp(this.parser,e,this.name)===null?null:ye}extendMaterialParams(e,t){let n=wp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},jp=class{constructor(e){this.parser=e,this.name=Tp.KHR_MATERIALS_DISPERSION}getMaterialType(e){return wp(this.parser,e,this.name)===null?null:ye}extendMaterialParams(e,t){let n=wp(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Mp=class{constructor(e){this.parser=e,this.name=Tp.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return wp(this.parser,e,this.name)===null?null:ye}extendMaterialParams(e,t){let n=wp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Np=class{constructor(e){this.parser=e,this.name=Tp.KHR_MATERIALS_SHEEN}getMaterialType(e){return wp(this.parser,e,this.name)===null?null:ye}extendMaterialParams(e,t){let n=wp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new L(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],i)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,zt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Pp=class{constructor(e){this.parser=e,this.name=Tp.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return wp(this.parser,e,this.name)===null?null:ye}extendMaterialParams(e,t){let n=wp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Fp=class{constructor(e){this.parser=e,this.name=Tp.KHR_MATERIALS_VOLUME}getMaterialType(e){return wp(this.parser,e,this.name)===null?null:ye}extendMaterialParams(e,t){let n=wp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new L().setRGB(a[0],a[1],a[2],i),Promise.all(r)}},Ip=class{constructor(e){this.parser=e,this.name=Tp.KHR_MATERIALS_IOR}getMaterialType(e){return wp(this.parser,e,this.name)===null?null:ye}extendMaterialParams(e,t){let n=wp(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Lp=class{constructor(e){this.parser=e,this.name=Tp.KHR_MATERIALS_SPECULAR}getMaterialType(e){return wp(this.parser,e,this.name)===null?null:ye}extendMaterialParams(e,t){let n=wp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new L().setRGB(a[0],a[1],a[2],i),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,zt)),Promise.all(r)}},Rp=class{constructor(e){this.parser=e,this.name=Tp.EXT_MATERIALS_BUMP}getMaterialType(e){return wp(this.parser,e,this.name)===null?null:ye}extendMaterialParams(e,t){let n=wp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},zp=class{constructor(e){this.parser=e,this.name=Tp.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return wp(this.parser,e,this.name)===null?null:ye}extendMaterialParams(e,t){let n=wp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Bp=class{constructor(e){this.parser=e,this.name=Tp.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Vp=class{constructor(e){this.parser=e,this.name=Tp.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Hp=class{constructor(e){this.parser=e,this.name=Tp.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Up=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Wp=class{constructor(e){this.name=Tp.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==tm.TRIANGLES&&e.mode!==tm.TRIANGLE_STRIP&&e.mode!==tm.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new F,n=new J,a=new K,s=new J(1,1,1),c=new Dt(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new We(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new f,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new We(t.array,t.itemSize,t.normalized))}ke.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Gp=`glTF`,Kp=12,qp={JSON:1313821514,BIN:5130562},Jp=class{constructor(e){this.name=Tp.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Kp),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gp)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Kp,i=new DataView(e,Kp),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===qp.JSON){let r=new Uint8Array(e,Kp+a,t);this.content=n.decode(r)}else if(r===qp.BIN){let n=Kp+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Yp=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Tp.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,s={},c={},l={};for(let e in o){let t=om[e]||e.toLowerCase();s[t]=o[e]}for(let t in e.attributes){let r=om[t]||t.toLowerCase();if(o[t]!==void 0){let i=n.accessors[e.attributes[t]];l[r]=nm[i.componentType].name,c[r]=i.normalized===!0}}return t.getDependency(`bufferView`,a).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=c[t];r!==void 0&&(n.normalized=r)}t(e)},s,l,i,n)})})}},Xp=class{constructor(){this.name=Tp.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Zp=class{constructor(){this.name=Tp.KHR_MESH_QUANTIZATION}},Qp=class extends Fe{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},$p=new K,em=class extends Qp{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return $p.fromArray(i).normalize().toArray(i),i}},tm={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},nm={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rm={9728:N,9729:d,9984:A,9985:dt,9986:At,9987:ae},im={33071:I,33648:x,10497:k},am={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},om={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},sm={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},cm={CUBICSPLINE:void 0,LINEAR:$t,STEP:Kt},lm={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function um(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Ee({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function dm(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function fm(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function pm(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function mm(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function hm(e){let t,n=e.extensions&&e.extensions[Tp.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+gm(n.attributes):e.indices+`:`+gm(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+gm(e.targets[n]);return t}function gm(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function _m(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function vm(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var ym=new F,bm=class{constructor(t={},n={}){this.json=t,this.extensions={},this.plugins={},this.options=n,this.cache=new Cp,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let r=!1,i=-1,a=!1,o=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;r=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);i=r&&t?parseInt(t[1],10):-1,a=e.indexOf(`Firefox`)>-1,o=a?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||r&&i<17||a&&o<98?(this.textureLoader=new gt(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new mt(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new e(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return dm(i,a,r),fm(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tp.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(ie.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=am[r.type],t=nm[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new U(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=am[r.type],o=nm[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new nt(f,u/s),t.cache.add(n,c)),p=new $e(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new U(f,a,d);if(r.sparse!==void 0){let t=am.SCALAR,n=nm[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new U(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=rm[n.magFilter]||1006,t.minFilter=rm[n.minFilter]||1008,t.wrapS=im[n.wrapS]||1e3,t.wrapT=im[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Et(e);t.needsUpdate=!0,n(t)}),t.load(ie.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),fm(e,a),e.userData.mimeType=a.mimeType||vm(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Tp.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Tp.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Tp.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Mt,se.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Yt,se.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Ee}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],o,s={},c=a.extensions||{},l=[];if(c[Tp.KHR_MATERIALS_UNLIT]){let e=r[Tp.KHR_MATERIALS_UNLIT];o=e.getMaterialType(),l.push(e.extendParams(s,a,t))}else{let n=a.pbrMetallicRoughness||{};if(s.color=new L(1,1,1),s.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;s.color.setRGB(e[0],e[1],e[2],i),s.opacity=e[3]}n.baseColorTexture!==void 0&&l.push(t.assignTexture(s,`map`,n.baseColorTexture,zt)),s.metalness=n.metallicFactor===void 0?1:n.metallicFactor,s.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(s,`metalnessMap`,n.metallicRoughnessTexture)),l.push(t.assignTexture(s,`roughnessMap`,n.metallicRoughnessTexture))),o=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,s)})))}a.doubleSided===!0&&(s.side=2);let u=a.alphaMode||lm.OPAQUE;if(u===lm.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,u===lm.MASK&&(s.alphaTest=a.alphaCutoff===void 0?.5:a.alphaCutoff)),a.normalTexture!==void 0&&o!==nn&&(l.push(t.assignTexture(s,`normalMap`,a.normalTexture)),s.normalScale=new z(1,1),a.normalTexture.scale!==void 0)){let e=a.normalTexture.scale;s.normalScale.set(e,e)}if(a.occlusionTexture!==void 0&&o!==nn&&(l.push(t.assignTexture(s,`aoMap`,a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==nn){let e=a.emissiveFactor;s.emissive=new L().setRGB(e[0],e[1],e[2],i)}return a.emissiveTexture!==void 0&&o!==nn&&l.push(t.assignTexture(s,`emissiveMap`,a.emissiveTexture,zt)),Promise.all(l).then(function(){let n=new o(s);return a.name&&(n.name=a.name),fm(n,a),t.associations.set(n,{materials:e}),a.extensions&&dm(r,n,a),n})}createUniqueName(e){let t=it.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Tp.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Sm(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=hm(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Tp.KHR_DRACO_MESH_COMPRESSION]?i(o):Sm(new f,o,t),o.mode===tm.TRIANGLE_STRIP?e=e.then(e=>lp(e,1)):o.mode===tm.TRIANGLE_FAN&&(e=e.then(e=>lp(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?um(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,u=s.length;n<u;n++){let u=s[n],d=a[n],f,p=o[n];if(d.mode===tm.TRIANGLES||d.mode===tm.TRIANGLE_STRIP||d.mode===tm.TRIANGLE_FAN||d.mode===void 0){let e=i.isSkinnedMesh===!0,t=u.hasAttribute(`skinIndex`)&&u.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),f=e&&t?new It(u,p):new V(u,p),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(d.mode===tm.LINES)f=new m(u,p);else if(d.mode===tm.LINE_STRIP)f=new l(u,p);else if(d.mode===tm.LINE_LOOP)f=new he(u,p);else if(d.mode===tm.POINTS)f=new vt(u,p);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+d.mode);Object.keys(f.geometry.morphAttributes).length>0&&mm(f,i),f.name=t.createUniqueName(i.name||`mesh_`+e),fm(f,i),d.extensions&&dm(r,f,d),t.assignFinalMaterial(f),c.push(f)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&dm(r,c[0],i),c[0];let u=new Ct;i.extensions&&dm(r,u,i),t.associations.set(u,{meshes:e});for(let e=0,t=c.length;e<t;e++)u.add(c[e]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new le(_.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Ne(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fm(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new F;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new St(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new q(i,void 0,l);return fm(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,ym)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new J().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new fe:t.length>1?new Ct:t.length===1?t[0]:new ke,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),fm(o,i),i.extensions&&dm(n,o,i),i.matrix!==void 0){let e=new F;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Ct;n.name&&(i.name=r.createUniqueName(n.name)),fm(i,n),n.extensions&&dm(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(bp(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof se||e instanceof Et)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}sm[i.path]===sm.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(sm[i.path]){case sm.weights:l=W;break;case sm.rotation:l=xt;break;case sm.translation:case sm.scale:l=ct;break;default:switch(n.itemSize){case 1:l=W;break;default:l=ct}}let u=r.interpolation===void 0?$t:cm[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+sm[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=_m(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof xt?em:Qp)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xm(e,t,n){let r=t.attributes,i=new c;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new J(t[0],t[1],t[2]),new J(a[0],a[1],a[2])),e.normalized){let t=_m(nm[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new J,t=new J;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=_m(nm[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Be;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Sm(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=om[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return B.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${B.workingColorSpace}" not supported.`),fm(e,t),xm(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:pm(e,t.targets,n)})}var Cm={Hips:[`hips`,`hip`,`pelvis`],Neck:[`neck`,`neck1`,`neck01`,`necktwist01`],Head:[`head`],Shoulder:[`shoulder`,`clavicle`,`collar`,`collarbone`],Arm:[`arm`,`upperarm`],ForeArm:[`forearm`,`lowerarm`,`elbow`],Hand:[`hand`,`wrist`],UpLeg:[`upleg`,`upperleg`,`thigh`],Leg:[`leg`,`lowerleg`,`calf`,`shin`,`knee`],Foot:[`foot`,`ankle`],ToeBase:[`toebase`,`toe`,`ball`]},wm=[`Hips`,`Neck`,`Head`,...[`Left`,`Right`].flatMap(e=>[`Arm`,`ForeArm`,`Hand`,`UpLeg`,`Leg`,`Foot`].map(t=>e+t))];function Tm(e){let t=e.replace(/^.*[:|]/,``).replace(/^(mixamorig\d*|cc_base_|bip0*1[_ ])/i,``),n=/^left/i.test(t)||/(^l|[._ -]l)([._ -]|$)/i.test(t)?`Left`:/^right/i.test(t)||/(^r|[._ -]r)([._ -]|$)/i.test(t)?`Right`:``,r=t.replace(/^(left|right)/i,``).replace(/(^|[._ -])[lr](?=[._ -]|$)/i,``).replace(/[^a-z0-9]/gi,``).toLowerCase();for(let[e,t]of Object.entries(Cm)){let i=![`Hips`,`Neck`,`Head`].includes(e);if(t.includes(r)&&i===!!n)return n+e}return null}var Em=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Dm=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2],Om=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],km=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Am=e=>X(e[0],e[1],e[2]),jm=e=>e.map(t=>t/(Am(e)||1)),Mm=e=>{let t=e.map(Math.abs).indexOf(Math.max(...e.map(Math.abs)));return[0,1,2].map(n=>n===t?Math.sign(e[n]):0)},Nm=(e,t)=>[Om(e.slice(0,3),t),Om(e.slice(3,6),t),Om(e.slice(6,9),t)];function Pm(e,t,n,r){let i=jm(e),a=jm(t),o=km(i,a),s=Om(i,a),c=1/Math.max(1e-6,1+s),l=[s+o[0]*o[0]*c,o[0]*o[1]*c-o[2],o[0]*o[2]*c+o[1],o[0]*o[1]*c+o[2],s+o[1]*o[1]*c,o[1]*o[2]*c-o[0],o[0]*o[2]*c-o[1],o[1]*o[2]*c+o[0],s+o[2]*o[2]*c];return[0,1,2].flatMap(e=>[0,1,2].map(t=>r*l[e*3+t]+(n-r)*a[e]*(a[0]*l[t]+a[1]*l[3+t]+a[2]*l[6+t])))}function Fm(e,t,n={}){let r=new Map,i=new Map,a=[];t.forEach((e,t)=>{let n=e.p>=0?a[e.p]:[0,0,0];a.push([n[0]+e.o[0],n[1]+e.o[1],n[2]+e.o[2]]),e.n!==`ENDSITE`&&(r.set(e.n,a[t]),i.set(e.n,t))});let o=new Map;e.bones.forEach((e,t)=>{let r=n[e.name]??Tm(e.name);r&&!o.has(r)&&o.set(r,t)});let s=wm.filter(e=>!o.has(e));if(s.length)throw Error(`не нашлись кости: ${s.join(`, `)} (в модели: ${e.bones.map(e=>e.name).join(`, `)})`);let c=t=>e.bones[o.get(t)].at,l=Mm(Em(c(`Neck`),c(`Hips`))),u=Mm(Em(c(`LeftUpLeg`),c(`RightUpLeg`))),d=[...u,...l,...km(u,l)],f=e=>Nm(d,c(e)),p=e.bones.map(e=>Nm(d,e.at)),m=e.position.length/3,h=1/0;for(let t=0;t<m;t++)h=Math.min(h,Om(l,[e.position[t*3],e.position[t*3+1],e.position[t*3+2]]));let g=e=>r.get(e),_=g(`LeftFoot`)[1]-ft.ankle,[v,y]=[Dm(f(`LeftUpLeg`),f(`RightUpLeg`)),Dm(g(`LeftUpLeg`),g(`RightUpLeg`))],[b,x]=[Dm(f(`LeftArm`),f(`RightArm`)),Dm(g(`LeftArm`),g(`RightArm`))],S=(x[1]-_)/(b[1]-h),C=new Map;for(let t=e.bones[o.get(`Neck`)].parent;t>=0&&t!==o.get(`Hips`);t=e.bones[t].parent){let e=(p[t][1]-v[1])/(f(`Neck`)[1]-v[1]),n=y[1]+e*(g(`Neck`)[1]-y[1]);C.set(t,[`LowerBack`,`Spine`,`Spine1`].reduce((e,t)=>Math.abs(g(t)[1]-n)<Math.abs(g(e)[1]-n)?t:e))}let w=e.bones[o.get(`LeftShoulder`)??o.get(`LeftArm`)].parent;C.has(w)&&C.set(w,`Spine1`);let T=new Map,E=(e,t,n,r)=>{let i=Nm(t,n);T.set(e,{m:t,at:Em(r,i)})},D=e=>[S,0,0,0,e,0,0,0,S],O=D((x[1]-y[1])/(b[1]-v[1]));for(let e of[`Hips`,`LowerBack`,`Spine`,`Spine1`])E(e,O,Dm(v,b),Dm(y,x));E(`Neck`,D((g(`Head`)[1]-g(`Neck`)[1])/Math.max(1e-6,f(`Head`)[1]-f(`Neck`)[1])),f(`Neck`),g(`Neck`)),E(`Head`,D(S),f(`Head`),g(`Head`));for(let e of[`Left`,`Right`]){let t=(t,n)=>{let[r,i]=[Em(f(e+n),f(e+t)),Em(g(e+n),g(e+t))],a=Pm(r,i,Am(i)/Am(r),S);E(e+t,a,f(e+t),g(e+t))};E(`${e}Shoulder`,O,f(`${e}Arm`),g(`${e}Arm`)),t(`Arm`,`ForeArm`),t(`ForeArm`,`Hand`);let[n,r]=[Em(f(`${e}Hand`),f(`${e}ForeArm`)),Em(g(`${e}Hand`),g(`${e}ForeArm`))];E(`${e}Hand`,Pm(n,r,S,S),f(`${e}Hand`),g(`${e}Hand`)),t(`UpLeg`,`Leg`),t(`Leg`,`Foot`);let i=Em(g(`${e}ToeBase`),g(`${e}Foot`)),a=o.has(`${e}ToeBase`)?Em(f(`${e}ToeBase`),f(`${e}Foot`)):[0,0,1],s=Pm([a[0],0,a[2]],[i[0],0,i[2]],o.has(`${e}ToeBase`)?X(i[0],i[2])/X(a[0],a[2]):S,S);s[4]=ft.ankle/(f(`${e}Foot`)[1]-h),E(`${e}Foot`,s,f(`${e}Foot`),g(`${e}Foot`)),T.set(`${e}ToeBase`,T.get(`${e}Foot`))}let k=new Map([...o].map(([e,t])=>[t,e])),A=[],j=t=>t<0?`Hips`:A[t]??=k.get(t)??C.get(t)??j(e.bones[t].parent);e.bones.forEach((e,t)=>j(t));let M={position:new Float32Array(m*3),normal:new Float32Array(m*3),skinIndex:new Uint16Array(m*4),skinWeight:new Float32Array(m*4)},N=new Map;for(let t=0;t<m;t++){N.clear();let n=0;for(let r=0;r<4;r++){let i=e.skinWeight[t*4+r];if(!(i>0))continue;let a=A[e.skinIndex[t*4+r]];N.set(a,(N.get(a)??0)+i),n+=i}n||N.set(`Hips`,n=1);let r=Nm(d,[e.position[t*3],e.position[t*3+1],e.position[t*3+2]]),a=Array(9).fill(0),o=[0,0,0],s=0;for(let[e,r]of N){let c=T.get(e),l=r/n;for(let e=0;e<9;e++)a[e]+=c.m[e]*l;for(let e=0;e<3;e++)o[e]+=c.at[e]*l;M.skinIndex[t*4+s]=i.get(e),M.skinWeight[t*4+s++]=l}let c=Nm(a,r);for(let e=0;e<3;e++)M.position[t*3+e]=c[e]+o[e];let l=[a.slice(0,3),a.slice(3,6),a.slice(6,9)],u=[...km(l[1],l[2]),...km(l[2],l[0]),...km(l[0],l[1])];M.normal.set(jm(Nm(u,Nm(d,[e.normal[t*3],e.normal[t*3+1],e.normal[t*3+2]]))),t*3)}return M}var Im=[`footballer_c`,`footballer_a`,`footballer_b`];function Lm(...e){let t=2166136261;for(let n of e)t=Math.imul(t^Math.round(n)>>>0,16777619);return(t^t>>>15)>>>0}function Rm(e,t){let n=new L(e).getHSL({h:0,s:0,l:0},zt).l;return n<.45?{name:`footballer_d`,tone:n<.28?.8:1}:{name:Im[Lm(new L(e).getHex(),new L(t).getHex())%3],tone:Math.round((.86+.2*Math.min(1,Math.max(0,(n-.5)/.33)))*50)/50}}function zm(e,t,n){let r=Lm(new L(e).getHex(),new L(t).getHex(),new L(n).getHex())%10;return r<4?`spectator_a`:r<8?`spectator_b`:`spectator_c`}function Bm(e,t=.32){let n=new L(e).getHSL({h:0,s:0,l:0}),r=.07+(t-.07)*Math.min(1,Math.max(0,n.l));return new L().setHSL(n.h,Math.min(.34,n.s*.45),r)}function Vm(e){let t=new L(e);return .2126*t.r+.7152*t.g+.0722*t.b}function Hm(e,t){return Vm(e)>.35?new L(t):new L(e).multiplyScalar(.72)}function Um(e,t,n){return 1.75*t*n/Math.max(e,.1)<135}var Wm=760,Gm=new z,Km=new J;function qm(e,t,n){let r=(e,[t,n])=>e.setDrawRange(t,n);e.onBeforeRender=(i,a,o,s)=>{let c=s.userData,l=!!o.userData.mirror,u=n*Fc.people*(l?.4:1)*Math.min(Wm,i.getRenderTarget()?.height??i.getDrawingBufferSize(Gm).y),d=Km.setFromMatrixPosition(e.skeleton.bones[0].matrixWorld).applyMatrix4(o.matrixWorldInverse).length(),f=!l&&Fc.people<1&&Fc.far>0&&(d>Fc.far+1||d<Fc.near-1),p=(l||f||!c.shadowOnly)&&(t||f||Um(d,o.projectionMatrix.elements[5]/2,u));r(s,p?c.low:c.full)},e.onBeforeShadow=(e,t,n,i,a)=>r(a,a.userData.low)}function Jm(e){let t=new f;for(let[n,r]of Object.entries(e.attributes))n!==`_part`&&t.setAttribute(n,r);return t.setIndex(e.getIndex()),t.boundingBox=e.boundingBox,t.boundingSphere=e.boundingSphere,t}function Ym(e,t,n,r){e.userData={full:[0,t],low:[n,e.getIndex().count-n],shadowOnly:r},e.setDrawRange(0,t)}var Xm=new Map,Zm=new Map,Qm=!1;async function $m(e,t){let n=new Sp,r=new gt;await Promise.all(e.map(async e=>{try{let[i,a]=await Promise.all([e.url,e.low].map(r=>r?n.loadAsync(r).then(n=>eh(n.scene,t,e.bones)):null)),o={};await Promise.all(Object.entries(e.kits??{}).map(async([e,t])=>{let n=await r.loadAsync(t);n.colorSpace=zt,n.flipY=!1,o[e]=n})),Xm.set(e.id,{parts:i.map((e,t)=>nh(e,a?.[t])),kits:o})}catch(t){console.warn(`Модель ${e.id} не подошла — остаётся обычная`,t)}}))}function eh(e,t,n){let r=[];if(e.traverse(e=>{e.isSkinnedMesh&&r.push(e)}),!r.length)throw Error(`в файле нет тела на скелете`);let i=[...new Set(r.flatMap(e=>e.skeleton.bones))],a=new Map(r.flatMap(e=>e.skeleton.bones.map((t,n)=>[t,new J().setFromMatrixPosition(new F().copy(e.skeleton.boneInverses[n]).invert())]))),o={position:[],normal:[],skinIndex:[],skinWeight:[],bones:i.map(e=>({name:e.name,parent:i.findIndex(t=>t===e.parent),at:a.get(e).toArray()}))},s=new J;for(let e of r){let{position:t,normal:n,skinIndex:r,skinWeight:a}=e.geometry.attributes;n||e.geometry.computeVertexNormals();let c=e.skeleton.bones.map(e=>i.indexOf(e));for(let n=0;n<t.count;n++){o.position.push(...s.fromBufferAttribute(t,n).applyMatrix4(e.bindMatrix)),o.normal.push(...s.fromBufferAttribute(e.geometry.getAttribute(`normal`),n).transformDirection(e.bindMatrix));for(let e=0;e<4;e++)o.skinIndex.push(c[r.getComponent(n,e)]),o.skinWeight.push(a.getComponent(n,e))}}let c=Fm(o,t,n),l=0;return r.map(e=>{let t=e.geometry.getAttribute(`position`).count,n=(e,n)=>new U(e.slice(l*n,(l+t)*n),n),r=new f;r.setAttribute(`position`,n(c.position,3)),r.setAttribute(`normal`,n(c.normal,3)),r.setAttribute(`skinIndex`,n(c.skinIndex,4)),r.setAttribute(`skinWeight`,n(c.skinWeight,4));let i=e.geometry.getAttribute(`uv`);return r.setAttribute(`uv`,i?new U(Float32Array.from({length:t*2},(e,t)=>i.getComponent(t>>1,t&1)),2):new U(new Float32Array(t*2),2)),r.setIndex(e.geometry.getIndex()??Array.from({length:t},(e,t)=>t)),l+=t,{geometry:r,material:th(e.material)}})}function th(e){let{map:t=null,normalMap:n=null,color:r,side:i}=e;return new Ee({map:t,normalMap:n,color:r,side:i,roughness:.82,metalness:0})}function nh({geometry:e,material:t},n){let r=e.getIndex().count,i=n?sp([e,n.geometry]):e;return Ym(i,r,n?r:0,!1),{geometry:i,material:t}}function rh(e,t,n){let{parts:r,kits:i}=Xm.get(e),a=n&&i[n],o=`${e}|${t}|${a?n:``}|${Qm}`,s=Zm.get(o);if(!s){let e=r[t].material,n={map:a??e.map,color:e.color,side:e.side};s=Qm?new w(n):Object.assign(e.clone(),n),s.userData.shared=!0,Zm.set(o,s)}return s}var ih=new Map,ah=e=>e.body&&Xm.has(e.body)?e.body:`*`,oh={name:`guests`,takes:e=>!e.winter&&Xm.has(ah(e)),make(e,t){let{bones:n,byName:r}=up(t),i=new St(n),a=Xm.get(ah(e)).parts.map(({geometry:t})=>{let n=new It(t);return n.bind(i,new F),qm(n,!!e.low,1),n.addEventListener(`removed`,()=>ih.delete(n)),n}),o={nodes:[n[0],...a],meshes:a,bones:n,byName:r};return oh.dress(o,e),o},dress({meshes:e},t){e.forEach((e,n)=>{let r=()=>rh(ah(t),n,t.kit);e.material=r(),ih.set(e,r)})},simplify(){Qm=!0;for(let[e,t]of ih)e.material=t()}},sh={x:0,y:.42,h:.228,dir:-1},ch={x:-.012,y:.465,h:.112,dir:1},lh=.68,uh=[.9,.62,.86,.87,.9,.85,.87,.78,.9,.87];function dh(e){if(e===void 0||!Number.isInteger(e)||e<0||e>99)return null;if(e<10)return{digits:[e,-1],widths:[uh[e],0]};let t=Math.floor(e/10),n=e%10;return{digits:[t,n],widths:[uh[t],uh[n]]}}function fh(e,t,n){let[[r,i,a],[o,s,c]]=e,l=r*s-i*o,u=[s/l,-i/l,(i*c-a*s)/l],d=[-o/l,r/l,(a*o-r*c)/l],f=t.h*lh,p=(n.widths[0]+n.widths[1])/2,m=t.dir/f,h=-1/t.h;return[u[0]*m,u[1]*m,(u[2]-t.x)*m+p,d[0]*h,d[1]*h,(d[2]-t.y)*h+.5]}function ph(e){return e>.35?`#1f2a44`:`#f4f1ea`}var mh=null;async function hh(e,t,n=`humans`){let r=await new gt().loadAsync(`${e}models/${n}/${t}.webp`);return r.flipY=!1,r.colorSpace=``,r.anisotropy=4,r.userData.shared=!0,r}async function gh(e,t=!0){if(mh)return mh;let n=t=>hh(e,t),[r,i,a,o,s,c,l]=await Promise.all([`coat_n`,`coat_d`,`digits`,`hair`,...t?[`skin_n`,`kit_n`,`kit_d`]:[]].map(n));return a.generateMipmaps=!1,a.minFilter=d,a.anisotropy=1,o.wrapS=o.wrapT=k,mh={hair:o,skinN:s,kitN:c,kitD:l,coatN:r,coatD:i,digits:a},mh}function _h(e,t,n,r={},i){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.fragmentShader=n(e.fragmentShader),i&&(e.vertexShader=i(e.vertexShader))},e.customProgramCacheKey=()=>t,e.userData.shared=!0,e}var vh=(e,t)=>`
  vec3 aoTint = pow( vec3( max( humanAo, 0.02 ) ), vec3( ${e} ) );
  reflectedLight.indirectDiffuse *= aoTint;
  reflectedLight.indirectSpecular *= humanAo * humanAo;
  reflectedLight.directSpecular *= humanAo;
  float humanEdge = 1.0 - clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 );
  reflectedLight.directDiffuse *= mix( vec3( 1.0 ), aoTint, 0.5 ) * ( 1.0 + ${t} * humanEdge * humanEdge * humanEdge );
`,yh=vh(`0.93, 1.0, 1.03`,`0.0`)+`
  if ( kind > 0.25 && kind < 0.75 ) {
    float glint = smoothstep( 0.9835, 0.9915, dot( normalize( vNormal ), normalize( geometryViewDir + vec3( 0.20, 0.30, 0.0 ) ) ) );
    float sheen = smoothstep( 0.90, 1.0, dot( normalize( vNormal ), normalize( geometryViewDir + vec3( -0.35, -0.25, 0.0 ) ) ) );
    vec3 lit = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
    float level = clamp( dot( lit, vec3( 0.5 ) ) * 4.0 + 0.12, 0.0, 0.9 );
    reflectedLight.directSpecular += ( glint * 0.95 + sheen * 0.05 ) * level;
  }`,bh=vh(`1.0`,`0.45`),xh=`16.0`,Sh=Z.lights_physical_pars_fragment.replace(`void RE_Direct_Physical(`,`
float hmKind = 0.0;
vec3 hmSoft = vec3( 0.0, 0.0, 1.0 );
vec3 hmStrand = vec3( 0.0, 1.0, 0.0 );
float hmShift = 0.0;
float hmGloss = 1.0;
void RE_Direct_Human( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  vec3 L = directLight.direction;
  float nl = dot( geometryNormal, L );
  if ( hmKind > 0.75 ) {
    vec3 H = normalize( L + geometryViewDir );
    vec3 t1 = normalize( hmStrand + geometryNormal * ( 0.10 + hmShift ) );
    vec3 t2 = normalize( hmStrand - geometryNormal * ( 0.16 - hmShift ) );
    float s1 = sqrt( max( 0.0, 1.0 - dot( t1, H ) * dot( t1, H ) ) );
    float s2 = sqrt( max( 0.0, 1.0 - dot( t2, H ) * dot( t2, H ) ) );
    float open = smoothstep( -0.25, 0.45, nl );
    float tl = dot( hmStrand, L );
    float wrapped = mix( clamp( ( nl + 0.25 ) / 1.25, 0.0, 1.0 ), sqrt( max( 0.0, 1.0 - tl * tl ) ) * open, 0.45 );
    reflectedLight.directDiffuse += directLight.color * wrapped * BRDF_Lambert( material.diffuseContribution );
    reflectedLight.directSpecular += directLight.color * open * hmGloss * ( 0.022 * pow( s1, 90.0 ) + material.diffuseContribution * 0.16 * pow( s2, 18.0 ) );
    return;
  }
  vec3 nls = vec3( dot( normalize( mix( geometryNormal, hmSoft, 0.85 ) ), L ), dot( normalize( mix( geometryNormal, hmSoft, 0.5 ) ), L ), dot( normalize( mix( geometryNormal, hmSoft, 0.3 ) ), L ) );
  vec3 w = hmKind > 0.25 ? vec3( 0.25 ) : vec3( 0.29, 0.16, 0.10 );
  vec3 soft = clamp( ( nls + w ) / ( 1.0 + w ), 0.0, 1.0 );
  reflectedLight.directDiffuse += directLight.color * soft * soft * ( 2.0 - soft ) * BRDF_Lambert( material.diffuseContribution );
  reflectedLight.directSpecular += clamp( nl, 0.0, 1.0 ) * directLight.color * BRDF_GGX( L, geometryViewDir, geometryNormal, material );
}
void RE_Direct_Physical(`).replace(`#define RE_Direct				RE_Direct_Physical`,`#define RE_Direct				RE_Direct_Human`),Ch=`
varying vec4 vHair;
uniform sampler2D uHair;
uniform vec3 uHairColor;
uniform vec3 uIris;
uniform float uClump;
uniform float uCoil;
`,wh=`
  float kind = vHair.z;
  vec4 skinTexel = texture2D( map, vMapUv );
  float humanAo = 1.0;
  float irisMask = 0.0;
  vec2 eyeAt = vec2( 0.0 );
  if ( kind > 0.75 ) {
    vec2 huv = vMapUv * ${xh};
    huv = mix( huv, huv * vec2( 1.7, 6.5 ) + 0.05 * sin( huv.yx * vec2( 150.0, 60.0 ) ), uCoil );
    float strand = texture2D( uHair, huv ).r;
    float lock = texture2D( uHair, huv * vec2( 0.23, 0.31 ) + 0.37 ).r;
    float tall = strand * mix( 1.0, 0.45 + 0.95 * lock, uClump ) * vHair.y;
    float edge = max( fwidth( tall ) * 0.9, 0.03 );
    diffuseColor.a = clamp( ( tall - vHair.x * 0.86 ) / edge + 0.5, 0.0, 1.0 );
    if ( diffuseColor.a < 0.12 ) discard;
    humanAo = vHair.w * mix( 0.62, 1.0, strand );
    diffuseColor.rgb *= uHairColor * ( 0.55 + 0.75 * lock ) * ( 0.72 + 0.45 * strand );
    skinTexel.a = 0.62;
    hmGloss = 1.0 - 0.7 * uCoil;
    hmShift = ( lock - 0.55 ) * 0.35 + ( strand - 0.55 ) * 0.14;
  } else if ( kind > 0.25 ) {
    eyeAt = vHair.xy * 2.0 - 1.0;
    // радужка лежит глубже роговицы: взгляд сбоку сдвигает её (параллакс)
    vec3 vd = normalize( vViewPosition );
    vec3 en = normalize( vNormal );
    vec2 par = vec2( dot( vd, normalize( cross( vec3( 0.0, 1.0, 0.0 ), en ) + 1e-4 ) ), vd.y - en.y );
    vec2 e = eyeAt + par * 0.055;
    float r = length( e );
    float ri = 0.485;
    irisMask = 1.0 - smoothstep( ri - 0.035, ri + 0.03, r );
    float ang = atan( e.y, e.x ) * 0.31831;
    float fib = texture2D( uHair, vec2( ang * 1.0, r * 0.35 ) ).r;
    float q = clamp( r / ri, 0.0, 1.0 );
    vec3 iris = uIris * ( 0.40 + 0.95 * fib ) * mix( 1.45, 0.75, smoothstep( 0.35, 0.95, q ) );
    iris *= 1.0 - 0.75 * smoothstep( 0.80, 1.0, q );
    // свет собирается на стороне радужки, противоположной лампам (сверху)
    iris *= 1.0 + 0.7 * smoothstep( 0.15, -0.35, e.y );
    iris *= smoothstep( 0.30, 0.42, q );
    vec3 white = vec3( 0.50, 0.455, 0.43 ) * mix( vec3( 1.0 ), vec3( 0.82, 0.60, 0.55 ), smoothstep( 0.62, 1.0, abs( eyeAt.x ) ) );
    diffuseColor.rgb = mix( white, iris, irisMask );
    // тень верхнего века и ресниц, влажный край снизу
    humanAo = mix( 0.42, 1.0, smoothstep( 0.42, 0.02, eyeAt.y ) ) * mix( 0.75, 1.0, smoothstep( -0.62, -0.30, eyeAt.y ) );
    skinTexel.a = 0.13;
  } else {
    diffuseColor.rgb *= skinTexel.rgb;
  }
  hmKind = kind;`,Th=`
  hmSoft = normal;
  if ( kind > 0.75 ) {
    hmStrand = normalize( tbn[1] );
  } else if ( kind > 0.25 ) {
    // роговица выпуклее белка: блик садится на радужку
    normal = normalize( normal + 0.22 * irisMask * ( vec3( 0.0, 0.0, 1.0 ) * dot( normal, vec3( 0.0, 0.0, 1.0 ) ) - normal ) * -1.0 );
  } else {
    vec3 skinTexelN = texture2D( normalMap, vNormalMapUv ).xyz;
    humanAo = skinTexelN.z;
    vec3 mapN = vec3( skinTexelN.xy * 2.0 - 1.0, 0.0 );
    mapN.z = sqrt( max( 1.0 - dot( mapN.xy, mapN.xy ), 0.01 ) );
    normal = normalize( tbn * mapN );
  }`;function Eh(e,t,n,r,i=1){e.colorSpace=zt,e.anisotropy=4,e.userData.shared=!0;let a=new Ee({map:e,normalMap:t,roughness:1,metalness:0,side:0});return a.name=`skin`,a.color.setScalar(i),a.alphaToCoverage=!0,a.userData.hairColor=r.hair,_h(a,`human-skin`,e=>e.replace(`#include <lights_physical_pars_fragment>`,Sh).replace(`void main() {`,`${Ch}\nvoid main() {`).replace(`#include <map_fragment>`,wh).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * skinTexel.a;`).replace(`#include <normal_fragment_maps>`,Th).replace(`#include <aomap_fragment>`,yh),{uHair:{value:n},uHairColor:{value:new L(r.hair)},uIris:{value:new L(r.iris)},uClump:{value:r.clump},uCoil:{value:r.coil??0}},e=>e.replace(`#include <common>`,`#include <common>
attribute vec4 _hair;
varying vec4 vHair;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
  vHair = _hair;`))}var Dh=`
float knit( vec2 uv, float rough, out vec2 slope ) {
  slope = vec2( 0.0 );
  vec2 k = uv * vec2( 500.0, 420.0 );
  // метров в точке экрана на этой глубине: по экрану меняется плавно, без граней сетки
  float px = vViewPosition.z * abs( dFdx( vViewPosition.x / vViewPosition.z ) );
  float seen = ( 1.0 - smoothstep( 0.00035, 0.00085, px ) ) * step( 0.86, rough );
  if ( seen <= 0.0 ) return 1.0;
  float x = fract( k.x ) - 0.5;
  float y = fract( k.y + abs( x ) * 1.1 ) - 0.5;
  float loop = ( 1.0 - 4.0 * y * y ) * ( 1.0 - smoothstep( 0.30, 0.5, abs( x ) ) );
  slope = vec2( -x * 0.9, -y * 1.1 ) * seen * 0.30;
  return 1.0 - seen * 0.13 * ( 1.0 - loop );
}
`,Oh=Dh.replace(`vec2 k = uv * vec2( 500.0, 420.0 );`,`float hat = step( 0.875, uv.x ) * step( uv.y, 0.5 );
  vec2 k = mix( uv * vec2( 500.0, 420.0 ), uv.yx * vec2( 204.0, 330.0 ), hat );`).replace(`smoothstep( 0.00035, 0.00085, px )`,`smoothstep( 0.00035, 0.00085, px * mix( 1.0, 0.45, hat ) )`).replace(`* seen * 0.30;`,`* seen * 0.30;
  slope = mix( slope, slope.yx * 2.0, hat );`).replace(`seen * 0.13`,`seen * mix( 0.13, 0.26, hat )`),kh=`
uniform vec3 uPiping;
float pipingMask( vec2 uv ) {
  float d = abs( uv.x - 0.515625 );
  float px = max( fwidth( uv.x ), 0.0004 );
  return ( 1.0 - smoothstep( 0.0030 - px * 0.5, 0.0030 + px * 0.5, d ) ) * step( 0.5, uv.y ) * step( uv.y, 0.962 );
}`,Ah=`
uniform sampler2D uDigits;
uniform vec4 uNumber;      // цифра 1, цифра 2 (или −1), ширины клеток
uniform vec3 uNumberColor;
uniform vec3 uBackX;
uniform vec3 uBackY;
uniform vec3 uChestX;
uniform vec3 uChestY;
float shirtNumber( vec2 uv ) {
  // спина и грудь — соседние прямоугольники атласа, поэтому хватает одной выборки
  vec3 q = vec3( uv, 1.0 );
  bool back = uv.x > 0.4375;
  vec2 p = back ? vec2( dot( uBackX, q ), dot( uBackY, q ) ) : vec2( dot( uChestX, q ), dot( uChestY, q ) );
  float w1 = uNumber.z;
  bool second = p.x > w1;
  float digit = second ? uNumber.y : uNumber.x;
  float w = second ? uNumber.w : w1;
  float cx = ( second ? p.x - w1 : p.x ) + ( 1.0 - w ) * 0.5;
  vec2 cell = vec2( mod( digit, 5.0 ), floor( digit / 5.0 + 0.001 ) );
  vec2 inside = step( vec2( 0.0 ), p ) * step( p, vec2( w1 + uNumber.w, 1.0 ) );
  float on = inside.x * inside.y * step( 0.0, digit ) * step( uv.x, 0.875 ) * step( uv.y, 0.5 );
  float sdf = texture2D( uDigits, ( cell + clamp( vec2( cx, p.y ), 0.01, 0.99 ) ) / vec2( 5.0, 2.0 ) ).r - 0.5;
  // размер точки экрана в клетках -> ширина мягкого края (20 точек атласа на 1.0 поля)
  float soft = clamp( length( vec2( dFdx( uv.y ), dFdy( uv.y ) ) ) * length( back ? uBackY.xy : uChestY.xy ) * 3.2, 0.02, 0.5 );
  return on * smoothstep( -soft, soft, sdf );
}
`;function jh(e){let t=new Ee({map:e.detail,normalMap:e.normal,vertexColors:!0,roughness:1,metalness:0,side:e.side??2});t.name=`cloth`,t.normalScale.setScalar(.8);let n=dh(e.number?.value),i={};if(e.number&&n){let t=(e,t)=>new J().fromArray(e,t*3),a=fh(e.number.back,sh,n),o=fh(e.number.front,ch,n);i.uDigits={value:e.number.digits},i.uNumber={value:new r(...n.digits,...n.widths)},i.uNumberColor={value:new L(e.number.color)},i.uBackX={value:t(a,0)},i.uBackY={value:t(a,1)},i.uChestX={value:t(o,0)},i.uChestY={value:t(o,1)}}let a=!!n&&!!e.number,o=e.piping!==void 0;return o&&(i.uPiping={value:new L(e.piping)}),e.knit&&(i.uSway=t.userData.sway={value:new J}),_h(t,`${a?`human-cloth-number`:`human-cloth`}${e.knit?`-knit`:``}${e.wool?`-wool`:``}${o?`-piping`:``}`,t=>{let n=t.replace(`#include <map_fragment>`,`
  vec3 clothTexel = texture2D( map, vMapUv ).rgb;`).replace(`#include <color_fragment>`,`
  #include <color_fragment>
  ${a?`diffuseColor.rgb = mix( diffuseColor.rgb, uNumberColor, shirtNumber( vMapUv ) * 0.97 );`:``}
  ${o?`diffuseColor.rgb = mix( diffuseColor.rgb, uPiping, pipingMask( vMapUv ) );`:``}
  diffuseColor.rgb *= clothTexel.r;
  ${e.knit?`vec2 knitSlope;
  diffuseColor.rgb *= knit( vMapUv, clothTexel.g, knitSlope );`:``}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * clothTexel.g;`).replace(`#include <normal_fragment_maps>`,`
  float humanAo = clothTexel.b;
  vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
  mapN.xy *= normalScale;
  normal = normalize( tbn * mapN );`).replace(`#include <aomap_fragment>`,`${bh}
  // ткань матовая (блестят только бутсы: у них шершавость ниже)
  reflectedLight.directSpecular *= mix( 1.0, 0.3, smoothstep( 0.72, 0.86, clothTexel.g ) );`);return e.knit&&(n=n.replace(`void main() {`,`${e.wool?Oh:Dh}\nvoid main() {`).replace(`normal = normalize( tbn * mapN );`,`mapN.xy += knitSlope;
  normal = normalize( tbn * mapN );`)),o&&(n=n.replace(`void main() {`,`${kh}\nvoid main() {`)),a&&(n=n.replace(`void main() {`,`${Ah}\nvoid main() {`)),n},i,e.knit?t=>$l(t,!!e.wool):void 0)}var Mh=`0.4375`,Nh=`0.875`,Ph=`
uniform sampler2D uDigits;
uniform vec4 uNumber;      // цифра 1, цифра 2 (или −1), ширины клеток
uniform vec3 uNumberColor;
uniform vec4 uBackBox;     // центр, 1 / ширина и 1 / высота клетки
uniform vec4 uChestBox;
varying vec2 vRest;
float shirtNumber( vec2 uv ) {
  vec4 box = uv.x > ${Mh} ? uBackBox : uChestBox;
  vec2 p = ( vRest - box.xy ) * box.zw + vec2( ( uNumber.z + uNumber.w ) * 0.5, 0.5 );
  float w1 = uNumber.z;
  bool second = p.x > w1;
  float digit = second ? uNumber.y : uNumber.x;
  float cx = ( second ? p.x - w1 : p.x ) + ( 1.0 - ( second ? uNumber.w : w1 ) ) * 0.5;
  vec2 cell = vec2( mod( digit, 5.0 ), floor( digit / 5.0 + 0.001 ) );
  vec2 inside = step( vec2( 0.0 ), p ) * step( p, vec2( w1 + uNumber.w, 1.0 ) );
  float on = inside.x * inside.y * step( 0.0, digit ) * step( uv.x, ${Nh} ) * step( uv.y, 0.5 );
  float sdf = texture2D( uDigits, ( cell + clamp( vec2( cx, p.y ), 0.01, 0.99 ) ) / vec2( 5.0, 2.0 ) ).r - 0.5;
  // размер точки экрана в клетках -> ширина мягкого края (20 точек атласа на 1.0 поля)
  float soft = clamp( length( vec2( dFdx( vRest.y ), dFdy( vRest.y ) ) ) * abs( box.w ) * 3.2, 0.02, 0.5 );
  return on * smoothstep( -soft, soft, sdf );
}
`,Fh=`
  if ( abs( uTwist ) > 0.06 && vMapUv.y < 0.5 && vMapUv.x < ${Nh} ) {
    // в другую сторону — те же складки зеркально
    vec2 at = vMapUv;
    float side = 1.0;
    if ( uTwist < 0.0 ) {
      at.x = ( vMapUv.x > ${Mh} ? ${Nh} + ${Mh} : ${Mh} ) - at.x;
      side = -1.0;
    }
    float h = texture2D( normalMap, at ).b;
    vec2 slope = vec2( h - texture2D( normalMap, at + vec2( 0.0016, 0.0 ) ).b, h - texture2D( normalMap, at + vec2( 0.0, 0.0016 ) ).b );
    mapN.xy += slope * vec2( side, 1.0 ) * 2.6 * abs( uTwist );
  }`,Ih=e=>new r(e.x,e.y,e.dir/(e.h*lh),-1/e.h);function Lh(e,t){let n=new Ee({map:e.detail,normalMap:e.normal,vertexColors:!0,roughness:1,metalness:0,side:2});n.name=`cloth`;let i=dh(t.number),a=t.piping!==void 0,o={uSway:n.userData.sway={value:new J},uTwist:n.userData.twist={value:0},...i&&{uDigits:{value:e.digits},uNumber:{value:new r(...i.digits,...i.widths)},uNumberColor:{value:new L(ph(Vm(t.shirt)))},uBackBox:{value:Ih(sh)},uChestBox:{value:Ih(ch)}},...a&&{uPiping:{value:new L(t.piping)}}};return n.normalScale=new z(1.35,1.35),_h(n,`man-cloth${i?`-number`:``}${t.wool?`-wool`:``}${a?`-piping`:``}`,e=>e.replace(`void main() {`,`${t.wool?Oh:Dh}\n${a?kh:``}\n${i?Ph:``}\nuniform float uTwist;\nvoid main() {`).replace(`#include <map_fragment>`,`vec3 clothTexel = texture2D( map, vMapUv ).rgb;`).replace(`#include <color_fragment>`,`
  #include <color_fragment>
  ${i?`diffuseColor.rgb = mix( diffuseColor.rgb, uNumberColor, shirtNumber( vMapUv ) * 0.97 );`:``}
  ${a?`diffuseColor.rgb = mix( diffuseColor.rgb, uPiping, pipingMask( vMapUv ) );`:``}
  diffuseColor.rgb *= clothTexel.r;
  vec2 knitSlope;
  diffuseColor.rgb *= knit( vMapUv, clothTexel.g, knitSlope );`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * clothTexel.g;`).replace(`#include <normal_fragment_maps>`,`
  float humanAo = clothTexel.b;
  vec3 mapN = vec3( texture2D( normalMap, vNormalMapUv ).xy * 2.0 - 1.0, 1.0 );
  ${Fh}
  mapN.xy *= normalScale;
  mapN.z = sqrt( max( 1.0 - dot( mapN.xy, mapN.xy ), 0.05 ) );
  mapN.xy += knitSlope;
  normal = normalize( tbn * mapN );`).replace(`#include <aomap_fragment>`,`${vh(`1.25`,`0.35`)}
  // ткань матовая (блестят только бутсы: у них шершавость ниже)
  reflectedLight.directSpecular *= mix( 1.0, 0.25, smoothstep( 0.72, 0.86, clothTexel.g ) );`),o,e=>$l(i?e.replace(`#include <common>`,`#include <common>
attribute vec2 rest;
varying vec2 vRest;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vRest = rest;`):e,!!t.wool))}var Rh=`modulepreload`,zh=function(e,t){return new URL(e,t).href},Bh={},Vh=function(e){return e.pathname.endsWith(`.css`)},Hh=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Uh=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=zh(t,n);let r=s(t),i=Vh(r);return Hh(Bh,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Rh,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Wh=class{data;decode;header;streams;start;constructor(e,t){this.data=e,this.decode=t;let n=new DataView(e).getUint32(0,!0),{streams:r,...i}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n)));this.header=i,this.streams=r,this.start=4+n}bytes(e){let[t,n,r,i,a]=this.streams[e],o=new Uint8Array(this.data,this.start+t,n);if(a===0)return o.slice();let s=new Uint8Array(r*i);return this.decode(s,r,i,o,a===2?`TRIANGLES`:`ATTRIBUTES`),s}signed=e=>new Int8Array(this.bytes(e).buffer);shorts=e=>new Int16Array(this.bytes(e).buffer);indices=e=>new Uint16Array(this.bytes(e).buffer);floats=e=>new Float32Array(this.bytes(e).buffer)};async function Gh(e){let[{MeshoptDecoder:t},n]=await Promise.all([Uh(()=>import(`./meshopt_decoder.module-DXTYc6wn.js`),[],import.meta.url),fetch(e).then(t=>t.ok?t.arrayBuffer():Promise.reject(Error(`${e}: ${t.status}`)))]);return await t.ready,new Wh(n,(e,n,r,i,a)=>t.decodeGltfBuffer(e,n,r,i,a))}var Kh={a:{back:1.5,neck:6,head:-4,up:-.006,fore:.007},b:{back:-2.2,neck:-4,head:2,up:-.002,fore:-.007},c:{back:2.4,neck:3,head:-3,up:.006,fore:.003},d:{neck:4,head:-2,tilt:1.5},e:{back:-1.6,neck:-2,head:-2,tilt:3},f:{back:1.8,neck:6,head:-6,up:.009,fore:.005},g:{back:.6,neck:3,head:1,tilt:-3,up:-.005},h:{neck:-3,head:-1,tilt:-1.5}},qh=_.degToRad,Jh=(e=0,t=0)=>new F().makeRotationFromEuler(new De(qh(e),0,qh(t))),Yh=new F,Xh=class extends St{chain=[];constructor(e,t,n){super(e,t);let r=n.up||n.fore?new F().makeTranslation(0,n.up??0,n.fore??0):null,i={Spine:Jh(n.back),Neck1:Jh(n.neck),Head:Jh(n.head,n.tilt)},a=new Map;e.forEach((e,t)=>{let n=a.get(e.parent)??-1,o=i[e.name]??null,s=/^(Left|Right)Shoulder$/.test(e.name)?r:null;n<0&&!o&&!s||(a.set(e,this.chain.length),this.chain.push({bone:t,parent:n,move:s,turn:o,at:new F}))})}update(){super.update();let{bones:e,boneInverses:t,boneMatrices:n,chain:r}=this;for(let i of r){let a=e[i.bone];i.at.copy(i.parent<0?a.parent.matrixWorld:r[i.parent].at),i.move&&i.at.multiply(i.move),i.at.multiply(a.matrix),i.turn&&i.at.multiply(i.turn),Yh.multiplyMatrices(i.at,t[i.bone]).toArray(n,i.bone*16)}}};function Zh(e,t,n){let r=n(e===`pom`?`cuff`:e)?e:`cuff`;return{skin:r===`band`?[`face`,`crown`,`lashes`,`bandHair`]:[`face`,`lashes`,`hatHair`],kit:[`body`,t?`keeper`:`gloves`,...r===`pom`?[`cuff`,`pom`]:[r]]}}function Qh(e,t,n){let r=e=>n.flatMap(n=>t[e][n]?[t[e][n]]:[]),[i,a]=[r(`full`),r(`low`)],o=e=>e.reduce((e,t)=>e+t[1],0),s=new Uint16Array(o(i)+o(a)),c=0;for(let[t,n]of[...i,...a])for(let r=0;r<n;r++)s[c++]=e[t+r];return{index:s,low:o(i)}}function $h(e,t){let n=t?16:8,r=e.length/n,i=t=>{let i=new Uint8Array(r*4);for(let a=0;a<r;a++)for(let r=0;r<4;r++)i[a*4+r]=e[a*n+t+r];return i};return{uv:new Uint16Array(i(0).buffer),kind:i(4),bones:t?i(8):new Uint8Array(r*4),weights:t?i(12):new Uint8Array(r*4)}}function eg(e,t){let n=new e.constructor(e.length+t.length);return n.set(e),n.set(t,e.length),n}function tg(e,t){return e.map((e,n)=>e+t[n])}function ng(e,t){let n=new Float32Array(e.length/4*3);for(let r=0;r*4<e.length;r++)for(let i=0;i<3;i++)n[r*3+i]=e[r*4+i]*t;return n}var rg=class{step;parts;at;index;shared;kind;colors=new Map;constructor(e,t,n){this.step=t,this.parts=n,this.at=e.shorts(`kitP`),this.index=e.indices(`kitI`);let{uv:r,kind:i,bones:a,weights:o}=$h(e.bytes(`kitA`),!0);this.kind=i;let s=ng(this.at,t),c=new Float32Array(s.length/3*2);for(let e=0;e*3<s.length;e++)c.set([s[e*3],s[e*3+1]],e*2);this.shared={normal:new U(e.signed(`kitN`),4,!0),uv:new U(r,2,!0),rest:new U(c,2),skinIndex:new U(a,4),skinWeight:new U(o,4,!0)}}fit=e=>new U(ng(tg(e,this.at),this.step),3);sew(e,t,n){let r=new f;r.setAttribute(`position`,e);for(let[e,t]of Object.entries(this.shared))r.setAttribute(e,t);return r.setAttribute(`color`,this.paint(t)),r.setIndex(n),r}paint(e){let t=this.parts.map(t=>new L(e[t]??`#808080`)),n=t.map(e=>e.getHexString()).join(),r=this.colors.get(n);if(!r){let e=new Float32Array(this.kind.length/4*3);for(let n=0;n*4<this.kind.length;n++)t[this.kind[n*4]].toArray(e,n*3);this.colors.set(n,r=new U(e,3))}return r}},ig=class{head;summer;summerIndex;skinAt;skinIndex;attrs;constructor(e){this.head=e.header,this.summer=new rg(e,e.header.step,e.header.parts),this.summerIndex=new U(this.summer.index,1),this.skinAt=e.shorts(`skinP`),this.skinIndex=e.indices(`skinI`),this.attrs=$h(e.bytes(`skinA`),!0)}skin(e,t,n,r,i){let{step:a,bones:o}=this.head,s=this.attrs,c=$h(e.bytes(`hairA`),!1),l=c.uv.length/2,u=o.indexOf(`Head`);for(let e=0;e<l;e++)c.bones[e*4]=u,c.weights[e*4]=255;let d=s.uv.length/2,p=new Float32Array((d+l)*3);p.set(ng(t,a)),p.set(ng(e.shorts(`hairP`),a),d*3);let m=new f;m.setAttribute(`position`,new U(p,3)),m.setAttribute(`normal`,new U(eg(n,e.signed(`hairN`)),4,!0)),m.setAttribute(`uv`,new U(eg(s.uv,c.uv),2,!0)),m.setAttribute(`_hair`,new U(eg(s.kind,c.kind),4,!0)),m.setAttribute(`skinIndex`,new U(eg(s.bones,c.bones),4)),m.setAttribute(`skinWeight`,new U(eg(s.weights,c.weights),4,!0));let[h,g]=e.header.hair,_=e.indices(`hairI`).map(e=>e+d),v=new Uint16Array(r.length+h+i.length+g);return v.set(r),v.set(_.subarray(0,h),r.length),v.set(i,r.length+h),v.set(_.subarray(h),r.length+h+i.length),m.setIndex(new U(v,1)),Ym(m,r.length+h,r.length+h,!1),m}},ag=class{base;head;kit;skinIndex;indices=new Map;constructor(e,t){this.base=t,this.head=e.header,this.kit=new rg(e,t.head.step,e.header.parts),this.skinIndex=e.indices(`skinI`)}pieces(e,t){let n=Zh(e,t,()=>!0).kit,r=n.join(),i=this.indices.get(r);if(!i){let{index:e,low:t}=Qh(this.kit.index,this.head.kit,n);this.indices.set(r,i={index:new U(e,1),low:t})}return i}face(e){let{index:t,low:n}=Qh(this.skinIndex,this.head.skin,e?[`face`,`crown`]:[`face`]);return[t.slice(0,n),t.slice(n)]}},og=19,sg=class{base;look;skin;inverses;at;normal;summer;winter=null;kits={summer:new Map,winter:new Map};rig;constructor(e,t){this.base=e,this.look=t.header.look,this.at=tg(t.shorts(`skinP`),e.skinAt),this.normal=t.signed(`skinN`);let{full:n}=e.head.skin;this.skin=e.skin(t,this.at,this.normal,e.skinIndex.subarray(0,n),e.skinIndex.subarray(n)),this.summer=e.summer.fit(t.shorts(`kitP`)),this.rig=t.floats(`bones`),this.inverses=e.head.bones.map((e,t)=>{let n=this.rig.subarray(t*og+7,(t+1)*og);return new F().set(n[0],n[1],n[2],n[3],n[4],n[5],n[6],n[7],n[8],n[9],n[10],n[11],0,0,0,1)})}warm(e,t,n){this.winter={of:e,kit:e.kit.fit(t.shorts(`kitP`)),skin:this.base.skin(t,tg(t.shorts(`skinP`),this.at),this.normal,...e.face(n))}}kit(e){return cg(this.kits.summer,JSON.stringify(e),()=>{let{full:t,gloves:n}=this.base.head.kit,r=`gloves`in e,i=this.base.summer.sew(this.summer,e,this.base.summerIndex);return Ym(i,r?t+n:t,t+n,r),i})}cold(e,t,n){let r=this.winter;return r?{kit:cg(this.kits.winter,`${t}|${n}|${JSON.stringify(e)}`,()=>{let{index:i,low:a}=r.of.pieces(t,n),o=r.of.kit.sew(r.kit,e,i);return Ym(o,a,a,!1),o}),skin:r.skin}:null}bones(){let{bones:e,parent:t}=this.base.head,n=e.map((e,t)=>{let n=new fe;return n.name=e,n.position.fromArray(this.rig,t*og),n.quaternion.fromArray(this.rig,t*og+3),n});return n.forEach((e,r)=>{t[r]>=0&&n[t[r]].add(e)}),n}free(e){for(let t of this.kits[e?`winter`:`summer`].values())t.dispose();(e?this.winter?.skin:this.skin)?.dispose()}};function cg(e,t,n){let r=e.get(t);return r||e.set(t,r=n()),r}var lg=`0.40234375`,ug=`16.0`,dg=Z.lights_physical_pars_fragment.replace(`void RE_Direct_Physical(`,`
float mnKind = 0.0;
float mnThin = 0.0;
vec3 mnSoft = vec3( 0.0, 0.0, 1.0 );
vec3 mnStrand = vec3( 0.0, 1.0, 0.0 );
float mnShift = 0.0;
float mnGloss = 1.0;
void RE_Direct_Man( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  vec3 L = directLight.direction;
  float nl = dot( geometryNormal, L );
  if ( mnKind > 0.65 ) {
    vec3 H = normalize( L + geometryViewDir );
    vec3 t1 = normalize( mnStrand + geometryNormal * ( 0.08 + mnShift ) );
    float s1 = max( 0.0, 1.0 - dot( t1, H ) * dot( t1, H ) );
    float open = smoothstep( -0.30, 0.50, nl );
    float tl = dot( mnStrand, L );
    float body = mix( clamp( ( nl + 0.35 ) / 1.35, 0.0, 1.0 ), sqrt( max( 0.0, 1.0 - tl * tl ) ) * open, 0.35 );
    // свет сзади пробивает кончики
    float back = pow( clamp( dot( geometryViewDir, -L ), 0.0, 1.0 ), 3.0 ) * mnThin * 0.5;
    reflectedLight.directDiffuse += directLight.color * ( body + back ) * BRDF_Lambert( material.diffuseContribution );
    float s2 = s1 * s1;
    s2 *= s2;
    reflectedLight.directSpecular += directLight.color * open * mnGloss * ( material.diffuseContribution * 0.10 + 0.007 ) * s2 * s2;
    return;
  }
  vec3 nls = vec3( dot( normalize( mix( geometryNormal, mnSoft, 0.75 ) ), L ), dot( normalize( mix( geometryNormal, mnSoft, 0.45 ) ), L ), dot( normalize( mix( geometryNormal, mnSoft, 0.3 ) ), L ) );
  vec3 w = mnKind > 0.3 ? vec3( 0.25 ) : vec3( 0.20, 0.115, 0.085 );
  vec3 soft = clamp( ( nls + w ) / ( 1.0 + w ), 0.0, 1.0 );
  vec3 lit = soft * soft * ( 2.0 - soft );
  // тонкое место против света: внутри краснеет
  float through = pow( clamp( dot( geometryViewDir, -L ) * 0.55 + 0.45, 0.0, 1.0 ), 2.0 ) * ( 1.0 - clamp( nl, 0.0, 1.0 ) ) * mnThin;
  lit += vec3( 0.75, 0.17, 0.08 ) * through;
  reflectedLight.directDiffuse += directLight.color * lit * BRDF_Lambert( material.diffuseContribution );
  reflectedLight.directSpecular += clamp( nl, 0.0, 1.0 ) * directLight.color * BRDF_GGX( L, geometryViewDir, geometryNormal, material );
}
void RE_Direct_Physical(`).replace(`#define RE_Direct				RE_Direct_Physical`,`#define RE_Direct				RE_Direct_Man`),fg=`
varying vec4 vHair;
uniform sampler2D uLimbs;
uniform sampler2D uFur;
uniform sampler2D uLocks;
uniform vec3 uHairColor;
uniform vec3 uIris;
uniform vec3 uBody;
uniform vec3 uPalm;
uniform float uClump;
uniform float uCoil;
`,pg=`
  float kind = vHair.z;
  float manAo = 1.0;
  float manRough = 0.6;
  float irisMask = 0.0;
  bool isFace = kind < 0.05;
  if ( kind > 0.9 ) {
    // мех у самой кожи: короткие волоски, у края редеют
    vec2 huv = vMapUv * ${ug};
    huv = mix( huv, huv * vec2( 1.7, 6.5 ) + 0.05 * sin( huv.yx * vec2( 150.0, 60.0 ) ), uCoil );
    float strand = texture2D( uFur, huv ).r;
    float lock = texture2D( uFur, huv * vec2( 0.23, 0.31 ) + 0.37 ).r;
    float tall = strand * mix( 1.0, 0.45 + 0.95 * lock, uClump ) * vHair.y;
    float edge = max( fwidth( tall ) * 0.9, 0.03 );
    diffuseColor.a = clamp( ( tall - vHair.x * 0.86 ) / edge + 0.5, 0.0, 1.0 );
    if ( diffuseColor.a < 0.12 ) discard;
    manAo = vHair.w * mix( 0.66, 1.0, strand );
    diffuseColor.rgb *= uHairColor * ( 0.62 + 0.62 * lock ) * ( 0.76 + 0.40 * strand );
    manRough = 0.8;
    mnGloss = 1.0 - 0.7 * uCoil;
    mnThin = 0.0;
    mnShift = ( lock - 0.55 ) * 0.35 + ( strand - 0.55 ) * 0.14;
  } else if ( kind > 0.65 ) {
    // прядь: край и кончик распадаются на волоски
    float strand = texture2D( uLocks, vMapUv ).r;
    float thick = mix( 0.30, 0.18, smoothstep( 0.8, 2.5, 0.5 * log2( max( dot( dFdx( vMapUv * vec2( 1024.0, 512.0 ) ), dFdx( vMapUv * vec2( 1024.0, 512.0 ) ) ), 1e-4 ) ) ) );
    float edge = max( fwidth( strand ) * 0.8, 0.10 );
    diffuseColor.a = clamp( ( strand - thick ) / edge + 0.5, 0.0, 1.0 );
    if ( diffuseColor.a < 0.12 ) discard;
    manAo = vHair.w;
    float tip = vHair.x;
    diffuseColor.rgb *= uHairColor * ( 0.80 + 0.40 * vHair.y ) * ( 0.52 + 0.62 * strand ) * mix( 0.80, 1.22, tip );
    manRough = 0.8;
    mnGloss = 1.0 - 0.65 * uCoil;
    mnThin = tip;
    mnShift = ( strand - 0.55 ) * 0.30 + ( vHair.y - 0.5 ) * 0.22;
  } else if ( kind > 0.3 ) {
    vec2 eyeAt = vHair.xy * 2.0 - 1.0;
    // радужка лежит глубже роговицы: взгляд сбоку сдвигает её
    vec3 vd = normalize( vViewPosition );
    vec3 en = normalize( vNormal );
    vec2 e = eyeAt + 0.055 * vec2( dot( vd, normalize( cross( vec3( 0.0, 1.0, 0.0 ), en ) + 1e-4 ) ), vd.y - en.y );
    float r = length( e );
    float ri = 0.485;
    irisMask = 1.0 - smoothstep( ri - 0.035, ri + 0.03, r );
    float fib = texture2D( uFur, vec2( atan( e.y, e.x ) * 0.31831, r * 0.35 ) ).r;
    float q = clamp( r / ri, 0.0, 1.0 );
    vec3 iris = uIris * ( 0.45 + 0.95 * fib ) * mix( 1.5, 0.8, smoothstep( 0.35, 0.95, q ) );
    iris *= 1.0 - 0.75 * smoothstep( 0.80, 1.0, q );
    iris *= 1.0 + 0.7 * smoothstep( 0.15, -0.35, e.y );
    iris *= smoothstep( 0.28, 0.40, q );
    vec3 white = vec3( 0.47, 0.43, 0.41 ) * mix( vec3( 1.0 ), vec3( 0.84, 0.64, 0.58 ), smoothstep( 0.62, 1.0, abs( eyeAt.x ) ) );
    diffuseColor.rgb = mix( white, iris, irisMask );
    // тень верхнего века и ресниц, влажный край снизу
    manAo = mix( 0.46, 1.0, smoothstep( 0.42, 0.02, eyeAt.y ) ) * mix( 0.75, 1.0, smoothstep( -0.62, -0.30, eyeAt.y ) );
    manRough = 0.13;
  } else {
    vec4 texel;
    if ( isFace ) texel = texture2D( map, vMapUv );
    else {
      texel = texture2D( uLimbs, vMapUv );
      texel.rgb *= mix( uBody, uPalm, vHair.y );
    }
    diffuseColor.rgb *= texel.rgb;
    manRough = texel.a;
    mnThin = vHair.x;
  }
  // волосы, нарисованные на коже (выбритые виски, щетина под мехом): матовые, как сам мех
  float shorn = isFace ? smoothstep( 0.70, 0.85, manRough ) : 0.0;
  mnKind = kind;`,mg=`
  mnSoft = normal;
  if ( kind > 0.65 ) {
    // у кончика треугольник бывает без ширины — направление взять по умолчанию
    mnStrand = dot( tbn[1], tbn[1] ) > 0.0 ? normalize( tbn[1] ) : vec3( 0.0, 1.0, 0.0 );
  } else if ( kind > 0.3 ) {
    // роговица выпуклее белка: блик садится на радужку
    normal = normalize( normal + 0.22 * irisMask * ( normal - vec3( 0.0, 0.0, 1.0 ) * normal.z ) );
  } else {
    vec3 t = texture2D( normalMap, vec2( isFace ? mix( ${lg}, 1.0, vNormalMapUv.x ) : vNormalMapUv.x * ${lg}, vNormalMapUv.y ) ).xyz;
    manAo = t.z * vHair.w;
    vec3 n = vec3( ( t.xy * 2.0 - 1.0 ) * 0.85, 0.0 );
    n.z = sqrt( max( 1.0 - dot( n.xy, n.xy ), 0.01 ) );
    normal = normalize( tbn * n );
  }`,hg=`
  vec3 aoTint = pow( vec3( max( manAo, 0.02 ) ), kind < 0.3 ? vec3( 0.90, 1.02, 1.06 ) : vec3( 1.0 ) );
  reflectedLight.indirectDiffuse *= aoTint;
  reflectedLight.indirectSpecular *= manAo * manAo * ( kind > 0.65 ? 0.12 : 1.0 - 0.88 * shorn );
  reflectedLight.directSpecular *= manAo * ( 1.0 - 0.85 * shorn );
  reflectedLight.directDiffuse *= mix( vec3( 1.0 ), aoTint, kind > 0.65 ? 0.85 : 0.5 );
  if ( kind > 0.3 && kind < 0.65 ) {
    float glint = smoothstep( 0.9835, 0.9915, dot( normalize( vNormal ), normalize( geometryViewDir + vec3( 0.20, 0.30, 0.0 ) ) ) );
    float sheen = smoothstep( 0.90, 1.0, dot( normalize( vNormal ), normalize( geometryViewDir + vec3( -0.35, -0.25, 0.0 ) ) ) );
    // небо в мокром глазу не должно выбеливать радужку
    reflectedLight.indirectSpecular *= mix( 0.6, 0.18, irisMask );
    float level = clamp( dot( reflectedLight.directDiffuse + reflectedLight.indirectDiffuse, vec3( 0.5 ) ) * 4.0 + 0.12, 0.0, 0.9 );
    reflectedLight.directSpecular += ( glint * 0.95 + sheen * 0.05 ) * level;
  }
  if ( kind < 0.65 ) {
    // на солнце и под самым прожектором кожа не выгорает добела: яркое сжимается, тон остаётся
    float bright = dot( reflectedLight.directDiffuse + reflectedLight.indirectDiffuse, vec3( 0.30, 0.55, 0.15 ) );
    float over = max( bright - 0.22, 0.0 );
    float keep = ( min( bright, 0.22 ) + over / ( 1.0 + 2.4 * over ) ) / max( bright, 1e-3 );
    reflectedLight.directDiffuse *= keep;
    reflectedLight.indirectDiffuse *= keep;
  }`;function gg([e,t,n]){let r=(1-Math.min(1,(.3*e+.59*t+.11*n)/.9))*.55;return new J(e+(1.35-e)*r,t+(.74-t)*r,n+(.55-n)*r)}function _g(e,t,n){e.colorSpace=zt;let r=new Ee({map:e,normalMap:t.normal,roughness:1,metalness:0,side:0});return r.name=`skin`,r.alphaToCoverage=!0,r.userData.hairColor=n.hair,_h(r,`man-skin`,e=>e.replace(`#include <lights_physical_pars_fragment>`,dg).replace(`void main() {`,`${fg}\nvoid main() {`).replace(`#include <map_fragment>`,pg).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * manRough;`).replace(`#include <normal_fragment_maps>`,mg).replace(`#include <lights_fragment_end>`,`if ( kind > 0.65 || shorn > 0.0 ) normal = dot( normal, geometryViewDir ) < 0.0 ? -geometryViewDir : normalize( normal + geometryViewDir * 0.7 * max( shorn, step( 0.65, kind ) ) );
#include <lights_fragment_end>`).replace(`#include <aomap_fragment>`,hg),{uLimbs:{value:t.limbs},uFur:{value:t.fur},uLocks:{value:t.locks},uHairColor:{value:new L(n.hair)},uIris:{value:new L(n.iris)},uBody:{value:new J(...n.body)},uPalm:{value:gg(n.body)},uClump:{value:n.clump},uCoil:{value:n.coil}},e=>e.replace(`#include <common>`,`#include <common>
attribute vec4 _hair;
varying vec4 vHair;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
  vHair = _hair;`))}var vg=[`a`,`b`,`c`,`d`,`e`,`f`,`g`,`h`],yg=vg.length+1,bg=`#6b5139`,xg=null,Sg=null,Cg=!1,wg=new Set,Tg=new Map,Eg=()=>xg!==null;function Dg(e,t){return Sg??=Og(e,t)}async function Og(e,t){let n=`${e}models/men/`,r=e=>(t(),e),[i,...a]=await Promise.all([Promise.all([Gh(`${n}base.bin`),...[`skin_n`,`limbs`,`locks`,`kit_n`,`kit_d`].map(t=>hh(e,t,`men`)),hh(e,`hair`),hh(e,`digits`)]).then(r),...vg.map(async t=>r([t,await Gh(`${n}${t}.bin`),await hh(e,t,`men`)]))]),[o,s,c,l,u,d,f,p]=i;f.wrapS=f.wrapT=k,c.colorSpace=`srgb`;let m=new ig(o);xg={base:m,men:new Map(a.map(([e,t,n])=>[e,{man:new sg(m,t),face:n}])),skin:{normal:s,limbs:c,fur:f,locks:l},cloth:{normal:u,detail:d,digits:p}}}var kg=`f`;async function Ag(e){if(await Sg,!xg||xg.winter)return;let t=`${e}models/men/`,[n,r,i,...a]=await Promise.all([Gh(`${t}winter.bin`),hh(e,`winter_n`,`men`),hh(e,`winter_d`,`men`),...vg.map(e=>Gh(`${t}winter_${e}.bin`))]),o=new ag(n,xg.base);vg.forEach((e,t)=>xg.men.get(e).man.warm(o,a[t],e===kg)),xg.winter={normal:r,detail:i,digits:xg.cloth.digits}}function jg(){for(let{man:e}of xg?.men.values()??[])e.free(!1);xg?.cloth.normal.dispose(),xg?.cloth.detail.dispose()}function Mg(){for(let{man:e}of xg?.men.values()??[])e.free(!0);xg?.winter?.normal.dispose(),xg?.winter?.detail.dispose()}function Ng(e,t){let n=Tg.get(e);return n||Tg.set(e,n=t()),n}var Pg=e=>e.person?.man??vg[Lm(e.number??0,e.scale?e.scale*100:0)%vg.length];function Fg(e,t){let{men:n,skin:r,cloth:i,winter:a}=xg,o=Pg(t),{man:s,face:c}=n.get(o),[l,u]=e,d={shirt:t.top,trim:Hm(t.top,t.bottom),shorts:t.bottom,socks:t.socks,boots:t.shoes,sole:bg,laces:`#d8d4ca`},f=t.cold,p=t.gloves!==void 0,m=f?.hat===`band`&&o!==kg?`cuff`:f?.hat??`cuff`,h=f&&a&&s.cold({...d,trim:t.top,pants:f.pants,under:f.under,socks:f.socks,gloves:f.gloves,keeper:t.gloves??f.gloves,boots:f.shoes,hat:f.hatColor,cuff:f.cuff,pom:f.pompom??f.cuff},m,p);l.geometry=h?h.skin:s.skin,l.material=Ng(`skin|${o}`,()=>_g(c,r,s.look)),u.geometry=h?h.kit:s.kit(p?{...d,gloves:t.gloves}:d);let g=h?f.piping:void 0;if(u.material=Ng(`kit|${t.number}|${String(t.top)}|${String(g)}`,()=>Lh(h?a:i,{number:t.number,shirt:t.top,wool:!!h,piping:g})),Cg)for(let t of e)Kg(t)}var Ig=[`LowerBack`,`Spine`,`Spine1`],Lg=.42;function Rg(e,t){let n=e.onBeforeRender,r=Ig.map(e=>t[e].quaternion);e.onBeforeRender=function(...t){n.apply(e,t);let i=t[4].userData.twist;if(!i)return;let a=0;for(let e of r)a+=2*Math.atan2(e.y,e.w||1e-6);i.value=Math.max(-1,Math.min(1,a/Lg))}}var zg={name:`new`,takes:e=>!e.winter&&Eg(),make(e){let t=Pg(e),{man:n}=xg.men.get(t),r=n.bones(),i=new Xh(r,n.inverses,Kh[t]),a=[new It,new It];Fg(a,e);let o=new Ct;o.add(r[0],...a),o.updateMatrixWorld(!0);let s=Object.fromEntries(r.map(e=>[e.name,e]));for(let t of a)t.bind(i,t.matrixWorld),qm(t,!!e.low,1),wg.add(t),t.addEventListener(`removed`,()=>wg.delete(t));Zl(a[1],s.Spine1),Rg(a[1],s);let c=new Nu(s,new Map(r.map((e,t)=>[e.name,n.inverses[t]])));return Iu(a[0],c),{nodes:[o],meshes:a,bones:r.filter(e=>!Pu.test(e.name)),byName:s,limbs:c}},dress:({meshes:e},t)=>Fg(e,t),simplify(){Cg=!0;for(let e of wg)Kg(e)}},Bg={footballer_a:`g`,footballer_b:`d`,footballer_c:`b`,footballer_d:`c`},Vg=412/1024,Hg=e=>{let{man:t,face:n}=xg.men.get(Bg[e]);return Ng(`skin|${Bg[e]}`,()=>_g(n,xg.skin,t.look))};function Ug(e,t){let n=Jm(e),[r,i]=[e.getAttribute(`uv`),e.getAttribute(`_hair`)],[a,o]=[new Float32Array(r.count*2),new Float32Array(r.count*4)];for(let e=0;e<r.count;e++){let t=r.getX(e),n=i.getZ(e)<.25,s=n&&t<Vg;a.set([n?s?t/Vg:(t-Vg)/.59765625:t,r.getY(e)],e*2),o.set(n?[0,0,s?.1:0,1]:[i.getX(e),i.getY(e),i.getZ(e),i.getW(e)],e*4)}return n.setAttribute(`uv`,new U(a,2)),n.setAttribute(`_hair`,new U(o,4)),Ym(n,t,t,!1),n}var Wg=new Map,Gg={hair:[.0469,.96],body:[.1094,.96],eye:[.1719,.96]};function Kg(e){let t=e.material;if(!(t instanceof w)){let n=Wg.get(t.uuid);n||(n=t.vertexColors?new w({vertexColors:!0,side:2}):new w({map:t.map}),n.userData.shared=!0,Wg.set(t.uuid,n)),e.material=n}let n=e.geometry,r=n.getAttribute(`_hair`);if(!r||n.userData.plain)return;let i=n.getAttribute(`uv`),a=new Float32Array(i.count*2);for(let e=0;e<i.count;e++){let t=r.getZ(e),n=t>.65?Gg.hair:t>.3?Gg.eye:t>.05?Gg.body:null;a.set(n??[i.getX(e),i.getY(e)],e*2)}n.setAttribute(`uv`,new U(a,2)),n.userData.plain=!0}var qg=.016;function Jg(e){let t=e.getAttribute(`position`),n=-1/0;for(let e=0;e<t.count;e++)t.getZ(e)>.02&&Math.abs(t.getX(e))<.012&&(n=Math.max(n,t.getY(e)));return n}function Yg(e,t){let n=Jg(t)-qg,r=e.getAttribute(`position`),i=e.getIndex();if(!i||!Number.isFinite(n))return 0;let a=e=>{let t=r.getY(e);return t<n&&t>n-.25&&r.getZ(e)>.02&&Math.abs(r.getX(e))<.13},o=0;for(let e=0;e<i.count;e+=3){let t=i.getX(e);a(t)&&a(i.getX(e+1))&&a(i.getX(e+2))&&(i.setX(e+1,t),i.setX(e+2,t),o++)}return o}var Xg=[`new`];function Zg(e){Xg=e===`both`?[`now`,`new`]:e===`now`||e===`new`?[e]:[`new`]}var Qg=e=>Xg.includes(e),$g={footballer_a:`winter_a`,footballer_b:`winter_b`,footballer_c:`winter_c`,footballer_d:`winter_d`},e_=new Map,t_=new Map,n_=null,r_=null,i_=!1;function a_(e){return!!n_&&e_.has(e)}function o_(){return i_}function s_(e){return r_??=c_(e).catch(e=>(console.warn(`Зимняя форма не загрузилась — играем в летней`,e),e_.clear(),n_=null,r_=null,!1))}async function c_(e){return await Promise.all([Qg(`now`)&&l_(e),Qg(`new`)&&Ag(e)]),i_=!0}async function l_(e){let t=new Sp,n=async(n,r)=>{let i=await t.loadAsync(`${e}models/humans/${r}.glb`),a={};if(i.scene.traverse(e=>{e.userData.segments&&(a.info=e.userData);let t=e.geometry;t&&(a[t.getAttribute(`_part`)?`kit`:`skin`]=t)}),!a.info||!a.skin||!a.kit)throw Error(`${r}: нет описания зимней формы`);return[n,a]},[r,i,...a]=await Promise.all([hh(e,`winter_n`),hh(e,`winter_d`),...Object.entries($g).map(([e,t])=>n(e,t))]);for(let[e,t]of a)e_.set(e,t);n_={normal:r,detail:i}}function u_(e,t){let n=e_.get(e),{segments:r,parts:i}=n.info,a=Zh(t.hat,t.keeper,e=>e in r.kit.full),o=(e,t,n,r,i)=>{let a=t_.get(e);if(a)return a;a=Jm(t);let o=Qh(t.getIndex().array,n,r);return a.setIndex(new U(o.index,1)),i?.(a),Ym(a,o.low,o.low,!1),t_.set(e,a),a},s=i.map(e=>new L(t.colors[e]??`#808080`));return{skin:o(`${e}|${a.skin.join()}`,n.skin,r.skin,a.skin),kit:o(`${e}|${a.kit.join()}|${s.map(e=>e.getHexString()).join()}`,n.kit,r.kit,a.kit,e=>{let t=n.kit.getAttribute(`_part`),r=new Float32Array(t.count*3);for(let e=0;e<t.count;e++)s[Math.round(t.getX(e))].toArray(r,e*3);e.setAttribute(`color`,new U(r,3))}),info:n.info,cloth:n_}}function d_(){for(let e of t_.values())e.dispose();n_?.normal.dispose(),n_?.detail.dispose(),Mg()}var f_=[`footballer_a`,`footballer_b`,`footballer_c`,`footballer_d`],p_=[`spectator_a`,`spectator_b`,`spectator_c`],m_=new Map,h_=new Map,g_=new Map,__=new Map,v_=new Set,y_=new WeakMap,b_=null,x_=!1,S_=!1;function C_(){return S_}var w_=()=>S_&&m_.has(`footballer_a`);async function T_(e,t){let n=new Sp,r=Qg(`now`),i=[...r?f_:[],...p_],a=i.length+1+(Qg(`new`)?yg:0),o=0,s=()=>t?.(++o/a);try{let t=gh(e,r).then(e=>{b_=e,s()});await Promise.all([t,Qg(`new`)&&Dg(e,s),...i.map(async t=>{let r=await n.loadAsync(`${e}models/humans/${t}.glb`),i=null;if(r.scene.traverse(e=>{Array.isArray(e.userData.parts)&&(i=e.userData);let n=e.material;n?.map&&h_.set(t,n.map)}),!i)throw Error(`${t}: нет описания частей`);i&&i.kind===`footballer`&&E_(r.scene),m_.set(t,{scene:r.scene,info:i}),s()})]),S_=!0}catch(e){console.warn(`Модели людей не загрузились — остаются объёмные фигуры`,e),m_.clear(),S_=!1}return S_}function E_(e){let t,n;e.traverse(e=>{e.isSkinnedMesh&&(e.geometry.getAttribute(`_part`)?n=e:t=e)}),t&&n&&Yg(t.geometry,n.geometry)}function D_(e,t){let n=m_.get(e),r=bp(n.scene),i=[],a={};if(r.traverse(e=>{if(e.isBone&&!(e.name in a)&&(a[e.name]=e),!e.isSkinnedMesh)return;let r=e;i.push(r),y_.set(r,r.geometry),qm(r,!!t.low,n.info.kind===`spectator`?.7:1),v_.add(r),r.addEventListener(`removed`,()=>v_.delete(r))}),O_(e,i,t),n.info.kind!==`spectator`)for(let e of i)y_.get(e).getAttribute(`_part`)&&Zl(e,a.Spine1);let{skeleton:o}=i[0];return{nodes:[r],meshes:i,bones:o.bones,byName:a}}function O_(e,t,n){let{info:r}=m_.get(e),i=r.face??e,a=m_.has(i),o=n.winter&&u_(i,{colors:n.colors,...n.winter});for(let s of t){let t=y_.get(s);t.getAttribute(`_part`)?(s.geometry=o?o.kit:j_(e,t,r,n),s.material=o?F_(`winter`,{detail:o.cloth.detail,normal:o.cloth.normal,wool:!0,piping:n.colors.piping},o.info.number,n):P_(r,n)):(s.geometry=o?o.skin:A_(e,t,r,a),s.material=a?N_(i,n.tone??1,n.hair):Hg(i)),x_&&(a?z_:Kg)(s)}}function k_(e){if(e)return d_();for(let[e,t]of g_)e.startsWith(`footballer`)&&t.dispose();b_?.kitN?.dispose(),b_?.kitD?.dispose(),jg()}function A_(e,t,n,r){let i=`${e}|skin`,a=g_.get(i);return a||(r?Ym(a=Jm(t),n.low.skin,n.low.skin,!1):a=Ug(t,n.low.skin),g_.set(i,a)),a}function j_(e,t,n,r){let i=n.parts.map(e=>new L(r.colors[e]??`#808080`)),a=`gloves`in r.colors,o=`${e}|${i.map(e=>e.getHexString()).join(`,`)}|${a}`,s=g_.get(o);if(s)return s;s=Jm(t);let c=t.getAttribute(`_part`),l=new Float32Array(c.count*3);for(let e=0;e<c.count;e++)i[Math.round(c.getX(e))].toArray(l,e*3);return s.setAttribute(`color`,new U(l,3)),Ym(s,a?n.low.kit:n.gloveStart??n.low.kit,n.low.kit,a),g_.set(o,s),s}function M_(e,t){let n=__.get(e);return n||__.set(e,n=t()),n}function N_(e,t,n){return M_(`skin|${e}|${t.toFixed(2)}|${n??``}`,()=>{let r=m_.get(e).info.look;return Eh(h_.get(e),b_.skinN,b_.hair,n?{...r,hair:n}:r,t)})}function P_(e,t){let n=b_;return e.kind===`spectator`?M_(`coat`,()=>jh({detail:n.coatD,normal:n.coatN,side:2})):F_(`kit`,{detail:n.kitD,normal:n.kitN},e.number,t)}function F_(e,t,n,r){if(!n||r.number===void 0)return M_(`${e}|${t.piping??``}`,()=>jh({...t,knit:!0}));let i=ph(Vm(r.colors.shirt??`#808080`));return M_(`${e}|${r.number}|${i}|${t.piping??``}`,()=>jh({...t,knit:!0,number:{value:r.number,color:i,digits:b_.digits,back:n.back,front:n.front}}))}var I_=new Map;function L_(e){if(e instanceof w)return e;let t=I_.get(e.uuid);if(!t){let n=e;t=n.vertexColors?new w({vertexColors:!0,side:2}):new w({map:n.map,color:n.color,side:0}),t.userData.shared=!0,I_.set(e.uuid,t)}return t}var R_=1-3/1024;function z_(e){e.material=L_(e.material);let t=e.geometry,n=t.getAttribute(`_hair`);if(!n||t.userData.plainHair)return;let r=t.getAttribute(`uv`),i=new U(new Float32Array(r.count*2),2);for(let e=0;e<r.count;e++){let t=n.getZ(e)>.75;i.setXY(e,t?R_:r.getX(e),t?R_:r.getY(e))}t.setAttribute(`uv`,i),t.userData.plainHair=!0}function B_(){x_=!0;for(let e of v_)(m_.has(`footballer_a`)?z_:Kg)(e)}var V_=`#6b5139`;function H_(e){if(e.person)return e.person;let{name:t,tone:n}=Rm(e.skin,e.hair);return{model:t,tone:n}}function U_(e){let{model:t,tone:n,hair:r}=H_(e),i={shirt:e.top,trim:Hm(e.top,e.bottom),shorts:e.bottom,socks:e.socks,boots:e.shoes,sole:V_,laces:`#d8d4ca`},a={colors:i,tone:n,hair:r,number:e.number},o=e.cold;return o&&a_(t)?(Object.assign(i,{trim:e.top,pants:o.pants,piping:o.piping,under:o.under,socks:o.socks,gloves:o.gloves,keeper:e.gloves??o.gloves,boots:o.shoes,hat:o.hatColor,cuff:o.cuff,pom:o.pompom??o.cuff}),a.winter={hat:o.hat,keeper:e.gloves!==void 0}):e.gloves!==void 0&&(i.gloves=e.gloves),{name:t,options:a}}var W_={name:`people`,takes:e=>e.winter?C_():w_(),height:e=>e.winter?Math.max(.94,e.scale??1):e.scale??1,make:K_,dress:G_,simplify:B_};function G_({meshes:e},t){let{name:n,options:r}=U_(t);O_(n,e,r)}function K_(e){let t=e.winter;if(!t){let{name:t,options:n}=U_(e);return D_(t,n)}let n=t.fan?new L(e.top):Bm(e.top);return D_(zm(e.top,t.hat,e.skin),{colors:{coat:n,jeans:Bm(e.bottom,.3),hat:t.fan?new L(t.hat):Bm(t.hat,.26),boots:`#1b1b1d`,sole:`#3a3a3c`},tone:.94,low:e.low})}var q_=new Map;function J_(){for(let[e,t]of q_)e.material=t.material}function Y_(e){for(let t of[...q_.keys()])e.includes(t.parent)&&(t.removeFromParent(),t.geometry.dispose())}var X_={LeftToeBase:`LeftFoot`,RightToeBase:`RightFoot`,Neck1:`Neck`,LeftShoulder:`Spine1`,RightShoulder:`Spine1`,Spine:`Spine1`,LowerBack:`Hips`,LHipJoint:`Hips`,RHipJoint:`Hips`,...Object.fromEntries([`Left`,`Right`].flatMap(e=>[...[[`Deltoid`,`Arm`],[`Biceps`,`Arm`],[`Elbow`,`ForeArm`],[`Radius`,`ForeArm`],[`Groin`,`UpLeg`],[`Knee`,`Leg`],[`Palm`,`Hand`]].map(([t,n])=>[e+t,e+n]),...[`Index`,`Middle`,`Ring`,`Pinky`,`Thumb`].flatMap(t=>[1,2].map(n=>[`${e}${t}${n}`,`${e}Hand`]))]))};function Z_(e){let t=e.geometry,n=t.getAttribute(`skinIndex`),r=t.getAttribute(`skinWeight`),i=t.getIndex(),a=i?i.count:t.getAttribute(`position`).count,[o,s]=t.userData.full??[0,a],c=o+s,l=e=>i?i.getX(e):e,u=e=>{let t=0,i=-1;for(let a=0;a<4;a++){let o=r.getComponent(e,a);o>i&&(i=o,t=n.getComponent(e,a))}return t},d=e.skeleton.bones,p=d.map((e,t)=>{let n=d.findIndex(t=>t.name===X_[e.name]);return n<0?t:n}),m=new Map;for(let e=o;e<c;e+=3){let t=p[u(l(e))],n=m.get(t);n||m.set(t,n=[]),n.push(l(e),l(e+1),l(e+2))}let h=Object.keys(t.attributes).filter(e=>e!==`skinIndex`&&e!==`skinWeight`),g=new J;for(let[n,r]of m){let i=new F().multiplyMatrices(e.skeleton.boneInverses[n],e.bindMatrix),a=new D().getNormalMatrix(i),o=new f;for(let e of h){let n=t.getAttribute(e),s=n.itemSize,c=new Float32Array(r.length*s);r.forEach((t,r)=>{if(e===`position`||e===`normal`)g.fromBufferAttribute(n,t),e===`position`?g.applyMatrix4(i):g.applyMatrix3(a).normalize(),c.set([g.x,g.y,g.z],r*s);else for(let e=0;e<s;e++)c[r*s+e]=n.getComponent(t,e)}),o.setAttribute(e,new U(c,s))}let s=new V(o,e.material);s.castShadow=!0,s.layers.enable(1),d[n].add(s),q_.set(s,e),s.addEventListener(`removed`,()=>q_.delete(s))}e.visible=!1}var Q_=[oh,zg,W_,yp],$_=[`#f1d2b8`,`#e6c0a0`,`#dcb08c`,`#d2a27e`,`#c78e67`,`#7a4b31`,`#ecc9ab`,`#dfb793`],ev=`обычный`,tv=()=>ev,nv=new Set;function rv(){ev===`обычный`&&(ev=`упрощённый материал`);for(let e of Q_)e.simplify();J_()}function iv(){if(ev!==`без скелетного шейдера`){ev=`без скелетного шейдера`;for(let e of nv)e.meshes.forEach(Z_)}}function av(e,t,n){let r=Q_.filter(e=>e.takes(t)),i=r.find(e=>e.name===n)??r[0],a=i.make(t,e),o=new Ct,s=new Ct;o.add(s),s.add(...a.nodes);for(let e of a.meshes)e.layers.enable(1),e.castShadow=!0,e.receiveShadow=!0,e.boundingSphere=new Be(new J(0,.9,0),2.6);o.scale.setScalar((i.height?.(t)??t.scale??1)*Fn);let c={...a,root:o,body:s,source:i};return nv.add(c),a.meshes[0].addEventListener(`removed`,()=>nv.delete(c)),ev===`без скелетного шейдера`&&a.meshes.forEach(Z_),c}function ov(e,t){let n=ev===`без скелетного шейдера`;if(n){Y_(e.bones);for(let t of e.meshes)t.visible=!0}e.source.dress(e,t),n&&e.meshes.forEach(Z_)}var sv=new J,cv=new J,lv=new J,uv=new J,dv=new J,fv=new J,pv=new J,mv=new J,hv=new K,gv=new K,_v=new F,vv=new K,yv=.3,bv=new J,xv=new J,Sv=new J,Cv=.22,wv=9,Tv=9,Ev=11,Dv=30,Ov=.45,kv=.02,Av=class{human;weight=0;hips;chains=[];led=!1;apart=0;frame=0;constructor(e){this.human=e;let t=e.byName;this.hips=t.Hips;for(let[e,n]of[[`Left`,1],[`Right`,-1]]){let r=t[`${e}Arm`],i=t[`${e}ForeArm`],a=t[`${e}Hand`];r&&i&&a&&this.chains.push({up:r,fore:i,hand:a,side:n,dir:new J,elbow:new J,from:new J,arm:new J})}}reach(e,t,n){if(this.idle(t?e*wv:-e*Tv))return;let r=this.human.root;r.updateMatrixWorld(!0);let i=r.rotation.y,a=Math.cos(i),o=-Math.sin(i);xv.set(0,-1,0);let[s,c]=this.chains;s&&c&&this.hips&&(sv.setFromMatrixPosition(s.up.matrixWorld),cv.setFromMatrixPosition(c.up.matrixWorld),bv.subVectors(sv,cv),xv.setFromMatrixPosition(this.hips.matrixWorld).sub(sv.add(cv).multiplyScalar(.5)).normalize(),Sv.crossVectors(xv,bv).normalize());for(let t of this.chains){let r=t.side===1?0:3;sv.setFromMatrixPosition(t.up.matrixWorld),this.palm(n,r),dv.subVectors(uv,sv);let i=dv.length();uv.addScaledVector(dv,-.08/Math.max(.1,i)),this.bend(t,a,o,yv,e),this.palm(n,r),cv.setFromMatrixPosition(t.fore.matrixWorld),dv.subVectors(uv,cv).normalize(),uv.addScaledVector(dv,-.08),this.bend(t,a,o,yv,0)}this.led=!0}palm(e,t){uv.set(e[t],e[t+1],e[t+2]);let n=bv.subVectors(uv,sv).lengthSq();if(n>=Cv*Cv)return;let r=bv.dot(Sv);uv.addScaledVector(Sv,Math.sqrt(Cv*Cv-n+r*r)-r)}update(e,t,n){if(this.idle(t?e*7:-e*5))return;let r=this.human.root;r.updateMatrixWorld(!0);let i=r.rotation.y,a=Math.cos(i),o=-Math.sin(i);xv.set(0,-1,0);for(let t of this.chains)uv.set(n.x+a*.12*t.side,n.y-.03,n.z+o*.12*t.side),sv.setFromMatrixPosition(t.up.matrixWorld),this.bend(t,a,o,.7,e);this.led=!0}idle(e){return this.weight=Math.max(0,Math.min(1,this.weight+e)),this.led&&=this.weight>.01||this.apart>kv,this.apart=0,this.weight<=.01&&!this.led}bend(e,t,n,r,i){cv.setFromMatrixPosition(e.fore.matrixWorld),lv.setFromMatrixPosition(e.hand.matrixWorld),uv.lerpVectors(lv,uv,this.weight);let a=sv.distanceTo(cv),o=cv.distanceTo(lv);dv.subVectors(lv,sv).normalize(),pv.subVectors(cv,sv),this.led||e.arm.copy(pv).normalize(),i>0&&(e.from.copy(e.arm),this.frame=i),pv.addScaledVector(dv,-pv.dot(dv)),pv.lengthSq()>1e-6&&pv.normalize(),this.led||(e.dir.copy(dv),e.elbow.copy(pv)),bv.copy(dv),dv.subVectors(uv,sv);let s=Math.min(a+o-.005,Math.max(.12,dv.length()));dv.normalize(),pv.applyQuaternion(hv.setFromUnitVectors(bv,dv)),this.elbow(e,t,n,r,i);let c=(a*a+s*s-o*o)/(2*a*s),l=Math.acos(Math.max(-1,Math.min(1,c)));this.apart=Math.max(this.apart,e.elbow.distanceTo(pv)*Math.sin(l)*a),e.arm.copy(dv).multiplyScalar(Math.cos(l)).addScaledVector(e.elbow,Math.sin(l)).normalize();let u=e.from.angleTo(e.arm),d=Dv*this.frame;u>d&&(this.apart=Math.max(this.apart,(u-d)*a)),u>d&&e.arm.copy(e.from).applyQuaternion(hv.setFromUnitVectors(e.from,e.arm).slerp(vv,1-d/u)).normalize(),this.aim(e.up,sv,cv,mv.copy(sv).addScaledVector(e.arm,a)),cv.setFromMatrixPosition(e.fore.matrixWorld),lv.setFromMatrixPosition(e.hand.matrixWorld),this.aim(e.fore,cv,lv,uv)}elbow(e,t,n,r,i){e.elbow.applyQuaternion(hv.setFromUnitVectors(e.dir,dv)),e.elbow.addScaledVector(dv,-e.elbow.dot(dv)).normalize(),e.dir.copy(dv),fv.set(t*e.side*r,0,n*e.side*r).add(xv),fv.addScaledVector(dv,-fv.dot(dv));let a=1-this.weight*(1-Math.min(1,fv.length()/Ov));fv.normalize().multiplyScalar(this.weight).addScaledVector(pv,1-this.weight);let o=Math.atan2(bv.crossVectors(e.elbow,fv).dot(dv),e.elbow.dot(fv)),s=Ev*i*a;e.elbow.applyAxisAngle(dv,Math.max(-s,Math.min(s,o)))}aim(e,t,n,r){let i=n.clone().sub(t).normalize(),a=r.clone().sub(t).normalize();!Number.isFinite(i.x+a.x)||i.lengthSq()<.5||a.lengthSq()<.5||(hv.setFromUnitVectors(i,a),e.getWorldQuaternion(gv),hv.multiply(gv),_v.extractRotation(e.parent.matrixWorld),gv.setFromRotationMatrix(_v).invert(),e.quaternion.copy(gv.multiply(hv)),e.updateMatrixWorld(!0))}},jv={top:`#8a2822`,bottom:`#17171b`,socks:`#e8e4da`,shoes:`#17181b`},Mv={top:`#bdb4a2`,bottom:`#172038`,socks:`#e8e4da`,shoes:`#1a1b20`},Nv=[{top:`#4f8a5b`,bottom:`#17171b`,socks:`#35603f`,shoes:`#17181b`,gloves:`#d9d3c4`},{top:`#ecac1c`,bottom:`#1b2338`,socks:`#b5851c`,shoes:`#1a1b20`,gloves:`#cfd2d6`}],Pv={pants:`#3d3f47`,piping:`#b0372e`,under:`#33353c`,socks:`#33353c`,gloves:`#2b2c32`,shoes:`#b9b3a6`,hatColor:`#8a2822`,cuff:`#8a2822`,pompom:`#d8d0c0`},Fv={pants:`#435679`,piping:`#d9d2c2`,under:`#3c4c6b`,socks:`#3c4c6b`,gloves:`#2a3348`,shoes:`#b9b3a6`,hatColor:`#36507f`,cuff:`#c6bdab`,pompom:`#c6bdab`},Iv=[{pants:`#22392c`,piping:`#4f8a5b`,under:`#22392c`,socks:`#22392c`,gloves:`#d9d3c4`,shoes:`#b9b3a6`,hatColor:`#3f7a4c`,cuff:`#2c5236`},{pants:`#36383f`,piping:`#d99a18`,under:`#36383f`,socks:`#36383f`,gloves:`#cfd2d6`,shoes:`#b9b3a6`,hatColor:`#d99a18`,cuff:`#36383f`}];function Lv(e){return{...e.role===`keeper`?Iv[e.team]:e.team===0?Pv:Fv,hat:fn(e.card).hat}}function Rv(e,t=!1){let n=e.role===`keeper`?Nv[e.team]:e.team===0?jv:Mv,{face:r,body:i}=fn(e.card);return{skin:r.skin,hair:r.hair,person:r,...n,body:i,kit:`${e.team===0?`red`:`white`}${e.role===`keeper`?`Keeper`:``}`,scale:e.traits.height,number:e.number,...t?{cold:Lv(e)}:{}}}var zv=class{p;lib;anim;queue=[];loop=``;fade=.4;constructor(e,t,n){this.p=e,this.lib=t,this.anim=n}feel(e,t,n=.3){e in this.lib.clips&&this.queue.push({clip:e,wait:t,fade:n})}plan(e){this.queue.length=0;for(let t of e)this.feel(t.clip,t.at,t.fade)}forget(){this.queue.length=0,this.loop=``}hold(e){return xn.has(e)?(this.loop=e,this.fade=.35,!0):kn(e)&&Hv(this.p)?(this.queue.length=0,this.queue.push({clip:e,wait:0,fade:.3}),!0):(kn(e)||(this.queue.length=0),!1)}update(e,t){let n=this.queue,r=t===`play`||t===`ready`;r&&(this.loop=``);for(let t of n)t.wait-=e;r&&this.anim.playing&&yn(this.anim.playing)&&Vv(this.p)&&this.anim.play(Bv);let i=n[0];return!i||i.wait>0||Hv(this.p)?null:(n.shift(),xn.has(i.clip)?(r||(this.loop=i.clip,this.fade=i.fade),null):!r||yn(i.clip)&&!Vv(this.p)?i.clip:null)}stand(e){let t=e===`play`||e===`ready`,n=!t&&this.loop in this.lib.clips?this.loop:`idle`;this.anim.detail=t?`auto`:`full`,this.anim.setIdle(n,this.fade)}},Bv={name:`idle`,layer:`upper`,from:3.19,fadeIn:.2,fadeOut:.2},Vv=e=>e.held>0||!!e.action||e.order===`ball`||e.stun>0;function Hv(e){let t=e.action;return!!t&&(t.kind===`dive`&&t.t<t.dur-.15||t.kind===`fall`&&!t.soft||t.kind===`tackle`&&t.slide)}var Uv=()=>({down:!0,x:0,z:0,y:0,yaw:0,busy:0});function Wv(e,t){e.down=t.down,e.x=t.x,e.z=t.z,e.y=t.y,e.yaw=t.yaw,e.busy=t.busy}function Gv(e,t,n,r){Wv(r,t),n>=1||(r.x=e.x+(t.x-e.x)*n,r.z=e.z+(t.z-e.z)*n,r.y=e.y+(t.y-e.y)*n,r.yaw=e.yaw+hn(t.yaw,e.yaw)*n)}var Kv=new J,qv={poke:1,side:.85,inside:.7,block:.62,slide:1},Jv=.24,Yv=.2,Xv=.2,Zv=e=>!!e.keep&&e.keep.grip!==`free`&&e.keep.grip!==`reach`,Qv=class{p;lib;human;anim;at={x:0,z:0,heading:0};was={x:0,z:0,heading:0};start={kind:`none`,t:0,dur:.5,from:0,to:0,foot:0,planted:!1,v0:0};stood=!0;steps={left:Uv(),right:Uv(),phase:0,walking:!1,vf:0,vr:0,ax:0,az:0,own:!1,aim:0,aimed:0,wobble:0,cut:this.start};wasL=Uv();wasR=Uv();wasPhase=0;gloves=new Float64Array(6);wasGloves=new Float64Array(6);extra;arms;mood;clip=null;sideways;tilt=0;up=!1;lookT=Math.random()*3;wound=!1;constructor(e,t,n=av(t.bones,Rv(e))){this.p=e,this.lib=t,this.human=n,this.human.root.scale.setScalar(e.scale),this.anim=new np(this.human,t),this.extra=this.anim,this.sideways=`backpedal`in t.clips,this.anim.follow(this.steps,e.traits.style),this.arms=new Av(this.human),this.mood=new zv(e,t,this.anim)}keep(){let{x:e,z:t,heading:n}=this.p.ath;this.was.x=e,this.was.z=t,this.was.heading=n;let r=this.p.gait;Wv(this.wasL,r.left),Wv(this.wasR,r.right),this.wasPhase=r.phase,this.p.keep&&this.wasGloves.set(this.p.keep.gloves)}blend(e){let{was:t,at:n}=this,r=this.p.ath;n.x=e<1?t.x+(r.x-t.x)*e:r.x,n.z=e<1?t.z+(r.z-t.z)*e:r.z,n.heading=e<1?t.heading+hn(r.heading,t.heading)*e:r.heading;let i=this.p.gait,a=this.steps,o=this.p.keep?.gloves;if(o)for(let t=0;t<6;t++)this.gloves[t]=e<1?this.wasGloves[t]+(o[t]-this.wasGloves[t])*e:o[t];Gv(this.wasL,i.left,e,a.left),Gv(this.wasR,i.right,e,a.right),a.phase=e<1?(this.wasPhase+((i.phase-this.wasPhase+1.5)%1-.5)*e+1)%1:i.phase,a.walking=i.walking,a.vf=i.vf,a.vr=i.vr,a.ax=i.ax,a.az=i.az,a.own=i.clip!==``||this.p.action?.kind===`kick`||this.p.action?.kind===`tackle`;let s=r.cut,c=s.kind===`lean`||s.kind===`plant`||s.kind===`spin`;a.aim=s.to,a.aimed=c?Math.min(1,2.2-2*s.t/Math.max(.2,s.dur)):0,a.aimed<0&&(a.aimed=0);let{action:l}=this.p;l?.kind===`dive`||l?.kind===`throw`||Zv(this.p)?a.aimed=0:r.wishing&&!c&&(a.aim=r.wish,a.aimed=1),a.cut=s.kind===`none`?this.rush():s,a.wobble=i.slip>0?1:Math.max(0,.75-i.balance)}rush(){let e=this.start,t=this.p.gait;return t.walking?this.stood&&X(t.ax,t.az)>5&&!Zv(this.p)?(this.stood=!1,e.kind=`start`,e.t=0,e.foot=+!!t.left.down,e.planted=!1):e.kind===`start`?(t.plant.t<.03&&e.t>.03&&(e.planted=!0),(e.t>e.dur||t.vf<-.5||Math.abs(t.vr)>2)&&(e.kind=`none`)):this.p.ath.pace>2.5&&(this.stood=!1):(this.stood=!0,e.kind=`none`),e}play(e,t,n){if(!(e in this.lib.clips)||this.mood.hold(e))return;let r=e.startsWith(`save`)||e.startsWith(`throw`)?e:mf(this.lib,e),i=this.lib.clips[r],a=Math.max(0,Math.min(t,i.duration-.1)),o=rt(e),s={name:r,from:a,fadeIn:n,ride:o};o||e===`fall`||e.startsWith(`block`)?s.layer=`full`:(e===`stumble`||e===`trap`||yn(e))&&(s.layer=`upper`),/^(kick|pass)/.test(e)&&(s.arms=Xv),this.p.action?.kind===`tackle`&&/^tackle/.test(e)&&(s.amount=qv[this.p.action.style]),this.anim.play(s),this.clip={info:i,t:a,travel:o}}feel(e,t){this.mood.feel(e,t)}plan(e){this.mood.plan(e)}cut(){this.clip=null,this.anim.stop(),this.mood.forget()}update(e,t,n,r){let i=this.p,a=i.ath,{at:o}=this,s=this.human.root,c=this.mood.update(e,n);c&&this.play(c,0,.3),this.mood.stand(n),this.anim.setStance(i.mood===`play`||n===`play`?i.stance:`idle`);let l=0,u=0;if(this.clip){let{info:t,travel:n}=this.clip;this.clip.t+=e,this.swing(e);let r=this.clip.t>=t.duration;this.anim.busy?(n&&([l,u]=t.rootAt(Math.min(this.clip.t,t.duration))),r&&(this.clip=null)):this.clip=null}let d=Math.cos(o.heading),f=Math.sin(o.heading),p=s.scale.x;s.position.set(o.x-(l*d+u*f)*p,0,o.z-(-l*f+u*d)*p),s.rotation.set(0,o.heading,0);let m=X(t.x-o.x,t.z-o.z);this.gaze(e,t,m),this.body(),i.held>0&&!i.action&&!Zv(i)&&this.extra.setCarry?.(),this.start.kind===`start`&&(this.start.t+=e);let h=this.sideways?a.speed:a.pace;this.anim.update(e,h,a.turnRate,a.accelNow,this.sideways?a.strafe:0),this.extra.setCarry||this.pinHips(),this.fallbackDive(e);let g=i.keep;g?this.arms.reach(e,g.live,this.gloves):this.arms.update(e,r,t);let _=this.human.limbs?.cues;_&&(_.ball+=((Zv(i)||r?1:g?.live?.7:0)-_.ball)*Math.min(1,e*10))}swing(e){let t=this.p.action,n=this.clip.info.name;if(/^tackle/.test(n))return t?.kind!==`tackle`||t.done?this.anim.release(Jv):(this.clip.t=Math.max(0,(this.clip.info.contact??.33)-(t.lead-t.t)),this.anim.seek(this.clip.t-e));if(t?.kind!==`kick`||!this.clip||t.hit||!this.clip.info.name.startsWith(t.clip))return;let r=(this.clip.info.contact??0)-(t.lead-t.t);this.clip.t=r,this.anim.seek(r-e)}gaze(e,t,n){let r=this.p,i=r.ath;if(n>24||r.mood!==`play`)return this.extra.lookAt?.(null);if(r.keep&&Zv(r)){let e=r.action?.kind===`dive`?i.heading:r.keep.look;return this.extra.lookAt?.(this.at.x+Math.sin(e)*8,1.3,this.at.z+Math.cos(e)*8)}if(this.lookT-=e,this.lookT<=0){this.up=!this.up;let e=r.held>0;this.lookT=this.up?e?.55+Math.random()*.5:.35+Math.random()*.35:e?.45+Math.random()*.5:2.5+Math.random()*3.5}if(!this.up||r.action||r.role===`keeper`)return this.extra.lookAt?.(t.x,t.y,t.z);r.held>0?this.extra.lookAt?.(this.at.x+Math.sin(i.heading)*7,1.1,this.at.z+Math.cos(i.heading)*7):i.pace>1.2?this.extra.lookAt?.(i.x+i.vx*2,1.2,i.z+i.vz*2):this.extra.lookAt?.(t.x,t.y,t.z)}body(){let e=this.p;if(this.extra.setEffort?.(e.effort),this.extra.setUpright?.(Zv(e)&&!e.action),e.wind>0||this.wound){this.wound=e.wind>0;let t=e.traits.foot===`R`?`kick3`:`kick3L`;this.anim.setWind(t,(this.lib.clips[t]?.contact??.5)-Yv,e.wind)}this.extra.setLean?.(e.leanTo,e.action?0:e.lean);let t=e.ath.cut,n=t.kind===`spin`?1:t.kind===`plant`?.75:t.kind===`stop`?.6:0;this.extra.setPivot?.(n*Math.max(0,1-t.t/Math.max(.3,t.dur)),t.foot===1?1:-1)}pinHips(){let e=this.human.root,t=this.human.body;t.updateMatrix(),Kv.copy(this.human.byName.Hips.position).applyMatrix4(t.matrix);let n=Math.cos(e.rotation.y),r=Math.sin(e.rotation.y),i=e.scale.x;e.position.x=this.at.x-(Kv.x*n+Kv.z*r)*i,e.position.z=this.at.z-(-Kv.x*r+Kv.z*n)*i}fallbackDive(e){let t=this.p.action,n=t?.kind===`dive`&&!t.clip&&t.side!==0?t.side*.95*Math.min(1,t.t*5)*Math.min(1,(t.dur-t.t)*4):0;this.tilt+=(n-this.tilt)*Math.min(1,e*14),Math.abs(this.tilt)<.005||(this.human.body.rotation.z+=this.tilt,this.human.root.position.y=Math.abs(this.tilt)*.16)}},$v=19,ey={by:.8,power:.8},ty=class{sim;beat=`dribble`;time=0;star;log={steal:0,shot:0,save:0,goal:0};thief;dribbler;constructor(e){this.sim=e;let t=e;t.restart();let[n,r,i,,a,o,s]=t.players,c=(e,t,n,r,i)=>{e.ath.x=t,e.ath.z=n,e.ath.heading=Math.atan2(r-t,i-n),e.spot={x:t,z:n}};c(a,2.6,-11,.6,0),c(o,-5.6,-6.4,0,8),c(s,6.6,-12.5,0,0),c(n,.2,3.4,2,-8),c(r,-5.6,5.8,0,-8),c(i,6.8,5.2,2,-8),t.phase=`play`,t.kicking=null,t.sinceKickoff=10,t.ball.place(2.4,-10.5),t.take(a),this.thief=n,this.dribbler=this.star=a,t.pilot?.take(n,$v)}get done(){return this.beat===`goal`||this.beat===`failed`}before(e){let t=this.sim,n=t.pilot;if(this.done||!n)return;this.time+=e,this.time>$v&&(this.beat=`failed`);let r=n.input;if(r.active=r.press=r.sprint=!1,r.x=r.z=0,this.beat===`dribble`){let e=this.dribbler;if(t.owner===e){e.think=1,e.rest=.3;let t={x:.9+Math.sin(this.time*1.7)*1.7-e.ath.x,z:2.5},n=X(t.x,t.z);e.way={x:t.x/n,z:t.z/n}}if(n.take(this.thief,1),t.owner?.team===0&&t.owner.role===`field`)this.stolen(t.owner);else{jn(this.thief.ath,e.ath)<4.6&&(r.press=!0),this.time>7&&(this.beat=`failed`);return}}let i=an(0)*Y.goal.line;if(this.beat===`steal`||this.beat===`run`){let e=t.owner;if(e?.team===0&&e.role===`field`)n.take(e,1),this.star=e,this.beat=`run`;else if(this.beat===`steal`||!e){let e=t.forecast.at(.25);return this.toward(e.x,e.z,!0)}let r=this.star.ath,a=Math.abs(i-r.z),o=t.players.filter(e=>e.team===1&&e.role===`field`&&(e.ath.z-r.z)*an(0)>-.2).sort((e,t)=>jn(e.ath,r)-jn(t.ath,r))[0];if(a<9||a<11.5&&o&&jn(o.ath,r)<2.2){this.aim(this.pastKeeper(ey.by)),t.owner===this.star&&n.command({kind:`shoot`,power:ey.power});return}o&&jn(o.ath,r)<2.3&&r.pace>3&&this.star.rest<=0&&n.command({kind:`feint`,side:0});let s=o&&jn(o.ath,r)<4?Math.sign(r.x-o.ath.x||1)*1.6:0;return this.toward(r.x*.55+s,r.z-4,!0)}if(this.beat===`shot`)return this.aim(this.pastKeeper(ey.by));if(this.beat===`save`){let e=t.forecast.at(.3),r=t.players.filter(e=>e.team===0&&e.role===`field`).sort((t,n)=>jn(t.ath,e)-jn(n.ath,e)),i=n.player&&jn(n.player.ath,e)<jn(r[0].ath,e)+.6?n.player:r[0];if(n.take(i,1),this.star=i,jn(i.ath,t.ball.pos)<2.2&&(this.aim(this.pastKeeper(1.05)),n.command({kind:`shoot`,power:.62}),t.owner===i||jn(i.ath,t.ball.pos)<1))return;this.toward(e.x,e.z,!0)}}after(e){for(let t of e){if(this.done)return;t.type===`tackle`&&t.won?t.p.team===0&&this.beat===`dribble`?this.stolen(t.p):t.p.team===1&&(this.beat=`failed`):t.type===`kick`?this.beat===`dribble`||t.p.team===1&&this.beat!==`save`?this.beat=`failed`:this.beat===`run`&&t.spec.kind===`shot`&&(this.beat=`shot`,this.log.shot=this.time):t.type===`save`?t.held||this.beat!==`shot`&&this.beat!==`save`?this.beat=`failed`:this.beat===`shot`&&(this.beat=`save`,this.log.save=this.time):t.type===`goal`&&(this.beat=t.team===0&&!t.own&&this.beat===`save`?`goal`:`failed`,this.log.goal=this.time,t.scorer&&(this.star=t.scorer))}}stolen(e){this.beat=`steal`,this.log.steal=this.time,this.star=e}toward(e,t,n){let r=this.sim.pilot,i=r.player.ath,a=X(e-i.x,t-i.z)||1;Object.assign(r.input,{active:!0,x:(e-i.x)/a,z:(t-i.z)/a,sprint:n})}aim(e){let t=this.sim.ball.pos,n=an(0)*Y.goal.line-t.z,r=X(e-t.x,n)||1;Object.assign(this.sim.pilot.input,{active:!0,x:(e-t.x)/r,z:n/r})}pastKeeper(e){let t=this.sim.players.find(e=>e.team===1&&e.role===`keeper`).ath.x;return Math.max(-1.15,Math.min(1.15,t+(t>0?-e:e)))}},ny=[120,11,104,9,10,101,114,54],ry=class{surface;clips;found=null;over=!1;queue;sim=null;episode=null;seed=0;constructor(e,t,n=ny,r=150){this.surface=e,this.clips=t,this.queue=[...new Set([...n,...Array.from({length:r},(e,t)=>t+1)])]}work(e){let t=performance.now()+e;for(;!this.found&&!this.over;){this.episode||this.next();let[e,n]=[this.episode,this.sim];if(!e||!n)break;for(let t=0;t<24&&!e.done;t++)e.before(gn),n.step(gn),e.after(n.drain());if(e.done&&(iy(e)&&(this.found={seed:this.seed,log:{...e.log}}),this.episode=this.sim=null),performance.now()>=t)break}return!!this.found||this.over}next(){let e=this.queue.shift();if(e===void 0){this.over=!0;return}this.seed=e;let t=()=>.5;this.sim=new vn({surface:this.surface,clips:this.clips,rand:()=>t(),human:!0,auto:!1,difficulty:`normal`}),t=sn(e).next,this.episode=new ty(this.sim)}};function iy(e){let{steal:t,shot:n,save:r,goal:i}=e.log;return e.beat===`goal`&&t>1.8&&n-t>1.2&&r>n&&i-r>.5&&i-r<3.6&&i>7&&i<14.5}var ay=30,oy=[`Hips`,`Head`,`LeftLeg`,`LeftFoot`,`RightLeg`,`RightFoot`],sy=oy.length*3,cy=new J,ly=new K,uy=class{actors;ball;size;frames;times;chains;starts=[];head=0;count=0;clock=0;due=0;i0=0;i1=0;k=0;constructor(e,t,n=7){this.actors=e,this.ball=t;let r=7;for(let t of e)this.starts.push(r),r+=dy+t.bones.length*4;this.size=r;let i=Math.ceil(n*ay);this.frames=new Float32Array(i*r),this.times=new Float64Array(i),this.chains=e.map(e=>oy.map(t=>py(e,t)))}get capacity(){return this.times.length}get end(){return this.count?this.times[(this.head-1+this.capacity)%this.capacity]:0}get start(){return this.count?this.times[(this.head-this.count+this.capacity)%this.capacity]:0}get bytes(){return this.frames.byteLength+this.times.byteLength}get people(){return this.actors.length}clear(){this.count=0,this.head=0,this.due=0}record(e){if(!(e>0)||(this.clock+=e,this.clock<this.due))return;this.due=this.clock+1/ay-.004,this.times[this.head]=this.clock;let t=this.frames,n=this.head*this.size,r=e=>{t[n++]=e.x,t[n++]=e.y,t[n++]=e.z},i=e=>{t[n++]=e.x,t[n++]=e.y,t[n++]=e.z,t[n++]=e.w};r(this.ball.position),i(this.ball.quaternion);for(let e of this.actors){r(e.root.position),i(e.root.quaternion),i(e.body.quaternion),r(e.bones[0].position);for(let t of e.bones)i(t.quaternion)}this.head=(this.head+1)%this.capacity,this.count=Math.min(this.capacity,this.count+1)}locate(e){if(this.count<2)return!1;let t=0,n=this.count-1,r=e=>(this.head-this.count+e+this.capacity*2)%this.capacity;for(;t<n;){let i=t+n+1>>1;this.times[r(i)]<=e?t=i:n=i-1}let i=r(t),a=r(Math.min(this.count-1,t+1)),o=this.times[i],s=this.times[a];return this.i0=i*this.size,this.i1=a*this.size,this.k=s>o?Math.max(0,Math.min(1,(e-o)/(s-o))):0,!0}readV(e,t){let n=this.frames,{i0:r,i1:i,k:a}=this;return t.set(n[r+e]+(n[i+e]-n[r+e])*a,n[r+e+1]+(n[i+e+1]-n[r+e+1])*a,n[r+e+2]+(n[i+e+2]-n[r+e+2])*a)}readQ(e,t){let n=this.frames,r=this.i0+e,i=this.i1+e,a=n[r]*n[i]+n[r+1]*n[i+1]+n[r+2]*n[i+2]+n[r+3]*n[i+3]<0?-this.k:this.k,o=1-this.k;return t.set(n[r]*o+n[i]*a,n[r+1]*o+n[i+1]*a,n[r+2]*o+n[i+2]*a,n[r+3]*o+n[i+3]*a).normalize()}apply(e){this.locate(e)&&(this.readV(0,this.ball.position),this.readQ(3,this.ball.quaternion),this.actors.forEach((e,t)=>{let n=this.starts[t];this.readV(n,e.root.position),this.readQ(n+3,e.root.quaternion),this.readQ(n+7,e.body.quaternion),this.readV(n+11,e.bones[0].position),e.bones.forEach((e,t)=>this.readQ(n+dy+t*4,e.quaternion))}))}ballAt(e,t){return this.locate(e)?this.readV(0,t):t.copy(this.ball.position)}headingAt(e,t){let n=this.actors[e];return this.locate(t)?this.readQ(this.starts[e]+3,ly):ly.copy(n.root.quaternion),Math.atan2(2*(ly.x*ly.z+ly.w*ly.y),1-2*(ly.x*ly.x+ly.y*ly.y))}bodyAt(e,t,n,r=0){let i=this.locate(t);for(let t=0;t<oy.length;t++)this.place(e,t,i).toArray(n,r+t*3)}pointAt(e,t,n,r){return r.copy(this.place(e,n,this.locate(t)))}place(e,t,n){let r=this.actors[e],i=this.starts[e],a=this.chains[e][t];cy.set(0,0,0);for(let e=a.length-1;e>=0;e--){let t=a[e];cy.multiply(t.node.scale).applyQuaternion(n&&t.at>=0?this.readQ(i+t.at,ly):t.node.quaternion),cy.add(n&&t.hips?this.readV(i+11,fy):t.node.position)}return cy.applyQuaternion(n?this.readQ(i+7,ly):r.body.quaternion).add(r.body.position),cy.multiply(r.root.scale).applyQuaternion(n?this.readQ(i+3,ly):r.root.quaternion).add(n?this.readV(i,fy):r.root.position)}},dy=14,fy=new J;function py(e,t){let n=[],r=e.bones.find(e=>e.name===t)??e.bones[0]??null;for(;r&&r!==e.body&&r!==e.root;){let t=e.bones.indexOf(r);n.unshift({node:r,at:t<0?-1:dy+t*4,hips:t===0}),r=r.parent}return n}function my(e,t){let n=Math.max(0,Math.min(1,(t-e.from)/Math.max(1e-6,e.to-e.from)));return e.speed+((e.speedTo??e.speed)-e.speed)*n}function hy(e){let t=e.speedTo??e.speed,n=t-e.speed;return Math.abs(n)<1e-4?(e.to-e.from)/e.speed:(e.to-e.from)*Math.log(t/e.speed)/n}var gy=class{buffer;onCut;onEnd;active=!1;now=0;cuts=[];index=0;zero=0;moments=[];loop=!1;onMoment;constructor(e,t,n){this.buffer=e,this.onCut=t,this.onEnd=n}note(e,t,n){this.moments.push({t:this.buffer.end,kind:e,x:t.x,y:t.y,z:t.z,speed:n}),this.moments.length>60&&this.moments.shift()}get speed(){return this.active?my(this.cuts[this.index],this.now):1}get current(){return this.active?this.cuts[this.index]:null}kickBefore(e){for(let t=this.moments.length-1;t>=0;t--)if(this.moments[t].kind===`kick`&&this.moments[t].t<=e)return this.moments[t].t;return null}start(e,t){let n=this.buffer.start-t;this.cuts=e.map(e=>({...e,from:Math.max(n,e.from),to:Math.min(this.buffer.end-t,e.to)})).filter(e=>e.to-e.from>.15),this.zero=t,this.index=0,this.cuts.length?(this.active=!0,this.loop=!1,this.cut(),this.buffer.apply(this.zero+this.now)):this.onEnd()}explore(){if(!this.active||this.loop)return;let e=this.cuts.filter(e=>e.phase!==`joy`);e.length||(e=this.cuts);let t=Math.min(...e.map(e=>e.from)),n=Math.max(...e.map(e=>e.to));this.cuts=[{shot:this.cuts[this.index].shot,from:t,to:n,speed:.45}],this.index=0,this.loop=!0}cut(){let e=this.cuts[this.index];this.now=e.from,this.onCut(e,hy(e))}update(e){if(!this.active)return;let t=this.cuts[this.index],n=this.zero+this.now;this.now+=e*my(t,this.now);for(let e of this.moments)e.t>n&&e.t<=this.zero+this.now&&this.onMoment?.(e);if(this.now>=t.to&&this.loop)this.now=t.from;else if(this.now>=t.to){if(this.index++,this.index>=this.cuts.length){this.stop();return}this.cut()}this.buffer.apply(this.zero+this.now)}stop(){this.active&&(this.active=!1,this.moments.length=0,this.onEnd())}},_y={nearMiss:[`sadHead`,`sadShrug`,`sadCome`],post:[`sadHead`,`sadHead`,`sadCome`],save:[`sadHead`,`sadCome`,`sadSwipe`],tackle:[`sadCome`,`joyFists`],skill:[`joyFists`,`sadCome`]},vy={nearMiss:[`sadCome`],post:[`sadCome`],save:[`joyFists`,`sadCome`]},yy={nearMiss:[.95,.5],post:[1,.6],save:[.8,.55],tackle:[.35,0],skill:[.45,0]};function by(e,t,n,r){let i=new Map,a=yy[e];if(!a)return i;let o=e=>e.free&&X(e.x-n.ball.x,e.z-n.ball.z)>3.5,s=(e,t,n,a)=>{e&&t&&i.set(e.id,[{at:n+(a-n)*r(),clip:t[Math.min(t.length-1,Math.floor(r()*t.length))],from:0,fade:.25}])},c=t.filter(e=>e.team===n.team&&!e.keeper&&o(e));r()<a[0]&&s(c.find(e=>e.id===n.by)??c[0],_y[e],.18,.5);let l=t.filter(e=>e.team!==n.team&&o(e));return r()<a[1]&&s(l[Math.floor(r()*l.length)],vy[e],.45,.95),i}var xy=[[0,1,.23],[0,2,.12],[2,3,.1],[0,4,.12],[4,5,.1]],Sy=.06,Cy={d2:0,k:0};function wy(e,t,n,r,i,a,o,s,c){let l=r-e,u=i-t,d=a-n,f=o[s],p=o[s+1],m=o[s+2],h=o[c]-f,g=o[c+1]-p,_=o[c+2]-m,v=e-f,y=t-p,b=n-m,x=l*l+u*u+d*d||1e-9,S=h*h+g*g+_*_||1e-9,C=h*v+g*y+_*b,w=l*v+u*y+d*b,T=l*h+u*g+d*_,E=x*S-T*T,D=E>1e-9?Math.min(1,Math.max(0,(T*C-w*S)/E)):0,O=(T*D+C)/S;O<0?(O=0,D=Math.min(1,Math.max(0,-w/x))):O>1&&(O=1,D=Math.min(1,Math.max(0,(T-w)/x)));let k=v+l*D-h*O,A=y+u*D-g*O,j=b+d*D-_*O;Cy.d2=k*k+A*A+j*j,Cy.k=D}var Ty=new Float32Array(9);function Ey(e,t,n,r=-1){let i=Math.sqrt((t.x-e.x)**2+(t.y-e.y)**2+(t.z-e.z)**2),a=1-.16/Math.max(.2,i),o=n.bodies.length/sy;for(let i=0;i<o;i++){if(i===r)continue;let o=i*sy;for(let[r,i,s]of xy)if(wy(e.x,e.y,e.z,t.x,t.y,t.z,n.bodies,o+r*3,o+i*3),Cy.d2<s*s&&Cy.k<a)return!0}let{halfWidth:s,line:c}=Y.goal,l=Math.sign(t.z)||1;for(let n=-1;n<=1;n+=2)if(Ty[0]=Ty[3]=s*n,Ty[1]=0,Ty[4]=Y.goal.height,Ty[2]=Ty[5]=l*c,wy(e.x,e.y,e.z,t.x,t.y,t.z,Ty,0,3),Cy.d2<Sy*Sy&&Cy.k<a)return!0;return!1}function Dy(e,t){let{halfWidth:n,height:r,line:i}=Y.goal,a=Math.sign(t.z)||1,o=i+.95,s=0,c=(n,r)=>{n>0&&n<1&&r(e.x+(t.x-e.x)*n,e.y+(t.y-e.y)*n,(e.z+(t.z-e.z)*n)*a)&&s++};c((a*o-e.z)/(t.z-e.z),(e,t)=>Math.abs(e)<n&&t<r);for(let a of[-n,n])c((a-e.x)/(t.x-e.x),(e,t,n)=>t<r&&n>i&&n<o);return c((r-e.y)/(t.y-e.y),(e,t,r)=>Math.abs(e)<n&&r>i&&r<o),s}function Oy(e,t){let n=1/0;for(let r=0;r<t.bodies.length;r+=sy)for(let[i,a]of xy)wy(e.x,e.y,e.z,e.x,e.y+1e-4,e.z,t.bodies,r+i*3,r+a*3),n=Math.min(n,Cy.d2);return Math.sqrt(n)}function ky(e,t,n){n.t=t,e.ballAt(t,n.ball);for(let r=0;r<e.people;r++)e.bodyAt(r,t,n.bodies,r*sy);return n}var Ay={build:{ground:.16,shoulder:.14,"ground-front":.12,side:.1,"side-high":.04,over:.06,crane:-.06},flight:{corner:.14,post:.12,over:.08,shoulder:.08,side:.06,"side-high":.05,crane:.02},net:{"low-net":.16,"net-high":.12,post:.08,corner:.06,above:.06,crane:0},joy:{face:.12,"face-wide":.12,"face-low":.08}},jy={before:1.35,joyFrom:.95,joyTo:2.45,net:.72,flight:1.5,clear:.9,room:.95,pass:2.1,calm:45,spin:110},My={build:19,flight:11,net:9,joy:5},Ny=vs(),Py=vs(),Fy=new J,Iy={x:0,y:0,d:0},Ly=class{buf;memory;parts=[];story;i=0;j=0;cuts=null;constructor(e,t,n={}){this.buf=e,this.memory=n;let r=e.start,i=t.goalT,a=_.clamp(t.kickT,Math.max(r+.1,i-jy.flight),i-.12),o=e.ballAt(a,new J),s=e.ballAt(i,new J),c=X(s.x-o.x,s.z-o.z);this.story={buf:e,side:t.side,kickT:a,goalT:i,kick:o,dx:c>.5?(s.x-o.x)/c:0,dz:c>.5?(s.z-o.z)/c:t.side,scorer:t.scorer};let l=Math.min(i-.08,a+.08),u=(e,t,n,i,a)=>{let o=Math.max(r,t);n-o<.12||this.parts.push({phase:e,from:o,to:n,speed:i,speedTo:a,shots:[],rated:[]})};u(`build`,a-jy.before,l,.62,.3),u(`flight`,i-l<.32?Math.max(a-.12,i-.5):l,i+.03,.42,.42),u(`net`,i+.03,i+jy.net,.34,.66),u(`joy`,i+jy.joyFrom,i+jy.joyTo,1,1)}work(e){let t=performance.now()+e;for(;this.i<this.parts.length;){let n=this.parts[this.i];if(this.buf.end<n.to&&Number.isFinite(e))return!1;if(this.step(n),performance.now()>=t)break}return this.i>=this.parts.length}finish(){return this.work(1/0),this.cuts??=this.assemble()}step(e){let t=My[e.phase];if(e.to=Math.min(e.to,this.buf.end),e.shots.length<t){let n=e.from+(e.to-e.from)*(e.shots.length+.5)/t;e.shots.push(ky(this.buf,n,{t:n,ball:new J,bodies:new Float32Array(this.buf.people*sy)}))}else{for(;this.j<yl.length;){let t=yl[this.j++];if(Ay[e.phase][t.name]!==void 0){e.rated.push(this.rate(t,e));return}}e.rated.sort((e,t)=>t.score-e.score),this.i++,this.j=0}}rate(e,t){let n=this.story,r=0,i=1/0,a=0,o=0,s=1/0,c=1/0,l=(t.to-t.from)/t.shots.length,u=0;for(let d of t.shots){let f=1/my(t,d.t);u+=f;let p=Dl(n,e,d.t,t.from,t.to,Ny);c=Math.min(c,p),Cl(n,e,d.t,Fy),e.who===`ball`&&Fy.copy(d.ball);let m=Math.tan(Ny.fov*bs/2);Ys(Ny,Fy.x,Fy.y,Fy.z,Iy),Math.abs(Iy.x)<m*1.45&&Math.abs(Iy.y)<m*.86&&!Ey(Ny.pos,Fy,d,e.who===`scorer`?n.scorer:-1)&&(r+=f),i=Math.min(i,(e.who===`ball`?rn.radius:.9)/(p*m)),o+=e.who===`ball`?Dy(Ny.pos,Fy):0,s=Math.min(s,Oy(Ny.pos,d));for(let r of[.04,l]){Dl(n,e,Math.min(t.to,d.t+r),t.from,t.to,Py);let i=X(xs(Ny.yaw,Py.yaw)*Math.cos(Ny.pitch),Py.pitch-Ny.pitch)/bs;a=Math.max(a,i/r*my(t,d.t))}let h=Math.min(t.to-.04,d.t+l/2);Dl(n,e,h,t.from,t.to,Ny),Dl(n,e,h+.04,t.from,t.to,Py),a=Math.max(a,X(xs(Ny.yaw,Py.yaw)*Math.cos(Ny.pitch),Py.pitch-Ny.pitch)/bs/.04*my(t,h))}let d=t.shots.length;r/=u||1;let f=e.who===`ball`?Math.max(0,.061-i)*14:0;return{spec:e,score:r*3.2-(r<jy.clear?1.6:0)-f-Math.min(1.2,Math.max(0,a-jy.calm)/70)-(a>jy.spin?1.4:0)-(c<jy.pass?.6+(jy.pass-c)*.6:0)-o/d*.07-(s<jy.room?.5+(jy.room-s):0)+Ay[t.phase][e.name],clear:r,size:i,spin:a}}assemble(){let e=this.story,t=this.parts.filter(e=>e.rated.length),n=(t,n)=>(Dl(e,t.spec,(n.from+n.to)/2,n.from,n.to,Ny),Math.sign((Ny.pos.x-e.kick.x)*e.dz-(Ny.pos.z-e.kick.z)*e.dx)),r=t.map(e=>{let t=e.rated.filter(t=>t.spec.name!==this.memory[e.phase]).filter(e=>e.clear>=jy.clear&&e.spin<=jy.spin);return(t.length?t:e.rated).slice(0,7).map(t=>({r:t,side:n(t,e)}))}),i=-1/0,a=[],o=[],s=(e,n)=>{e===t.length?n>i&&(i=n,a=[...o]):r[e].forEach((i,a)=>{let c=i.r.score,l=e?r[e-1][o[e-1]]:null;l&&(l.r.spec.name===i.r.spec.name&&(c-=3),t[e].phase!==`joy`&&l.side*i.side<0&&(c-=.14)),o[e]=a,s(e+1,n+c)})};return s(0,0),t.map((n,i)=>{let{r:o}=r[i][a[i]];this.memory[n.phase]=o.spec.name;let s={shot:o.spec.name,from:n.from-e.goalT,to:n.to-e.goalT,speed:n.speed,speedTo:n.speedTo,phase:n.phase,view:o.spec,story:e},c=i?t[i-1]:null;return c&&Math.abs(c.to-n.from)<.02&&(Dl(e,r[i-1][a[i-1]].r.spec,c.to,c.from,c.to,Ny),Dl(e,o.spec,n.from,n.from,n.to,Py),Ny.pos.distanceTo(Py.pos)<3.2&&Math.abs(xs(Ny.yaw,Py.yaw))<.4&&(s.glide=.6)),s})}},Ry=new K,zy=new J,By=new J,Vy=class{on;group=new Ct;run;sim;ballMesh;views;replay;replays=!0;paused=!1;marks=!0;episode=null;scene=null;beat=new An;between=1;shownAt=0;ballWas=new J;cuts=0;level=`easy`;charge=null;markers=new gf;buffer;goalAt=0;plan=null;shown={};freeze=0;felt=-9;ballAt=new J;constructor(e,t,n,r={},i=`easy`){this.on=r,pf(t),this.run=new On({surface:n,clips:t.clips,difficulty:i,human:!0,seed:En()}),this.sim=this.run.sim,this.ballMesh=df(rn.radius),this.ballMesh.name=`ball`,this.group.add(this.ballMesh,this.markers.group),this.views=this.sim.players.map(e=>new Qv(e,t));for(let e of this.views)this.group.add(e.human.root);this.buffer=new uy(this.views.map(e=>e.human),this.ballMesh),this.replay=new gy(this.buffer,(e,t)=>this.on.onReplay?.(e,t),()=>{this.on.onReplay?.(null,0),this.buffer.clear(),this.run.resume()}),this.replay.onMoment=e=>this.on.onEcho?.(e),e.add(this.group),this.draw(0)}get ball(){return this.sim.ball}get score(){return this.sim.score}get clock(){return this.sim.clock}get over(){return this.sim.phase===`over`}get golden(){return this.sim.golden}get humanMode(){return!!this.sim.pilot}set humanMode(e){e!==!!this.sim.pilot&&this.run.act({kind:`human`,on:e})}get showMarkers(){return this.marks}set showMarkers(e){this.marks=e,e||this.markers.hide()}get input(){return this.sim.pilot?this.run.input:Hy}get youHaveBall(){let{pilot:e}=this.sim;return!!e&&Dn(this.sim,e)}get inHands(){let e=this.sim.pilot?.player;return!!e&&this.sim.keeperHolds===e&&this.sim.owner===e}get stamina(){let e=this.sim.pilot?.player;return e?{value:e.stamina,tired:e.tired}:{value:1,tired:!1}}get controlledPos(){let e=this.sim.pilot?.player;if(!e)return null;let{x:t,z:n}=this.views[e.id].at;return{x:t,z:n}}crowd=[];get bodies(){let e=this.replay.active;return this.views.forEach((t,n)=>{let r=this.crowd[n]??={human:t.human,speed:0,vx:0,vz:0},{pace:i,vx:a,vz:o}=t.p.ath;r.speed=e?0:i,r.vx=a,r.vz=o}),this.crowd}get humanRoots(){return this.views.map(e=>e.human.root)}get hero(){let e=this.sim,t=(this.replay.active?e.scorer:null)??this.episode?.star??e.owner??e.scorer??e.pilot?.player??e.players[0],n=this.views[t.id].human.root;return{x:n.position.x,z:n.position.z,heading:n.rotation.y}}get shot(){return{ball:this.ballMesh.position,hero:this.hero,goalSide:this.goalSide}}eachKey(e){let t=this.sim,n=t.ball.pos;e(n.x,n.y,n.z);for(let n of t.players){if(n.role===`keeper`)continue;let{x:t,z:r}=this.views[n.id].at;e(t,.25,r),e(t,1.35,r)}let r=Math.sign(n.z||-1)*Y.goal.line;if(Math.abs(n.z-r)<8)for(let t of[-1,0,1])e(t,.8,r)}get facing(){return this.sim.pilot?.player?.ath.heading??0}get goalSide(){let e=this.sim;return an(this.replay.active||e.phase===`goal`?e.goalTeam:e.owner?.team??e.possTeam)}ready(e){(e||this.sim.pilot?.winding)&&this.act({kind:`ready`,what:e})}shoot(e,t=0){this.charge=null,this.act({kind:`shoot`,power:Math.max(0,Math.min(1,e)),...t&&{curl:Math.max(-1,Math.min(1,t))}})}pass(e=0){this.act({kind:`pass`,...e>0&&{power:Math.min(1,e)}})}through(e=0){this.act({kind:`through`,...e>0&&{power:Math.min(1,e)}})}chip(){this.charge=null,this.act({kind:`chip`})}feint(e=0){this.act({kind:`feint`,side:e})}tackle(e=!1){this.act({kind:`tackle`,slide:e})}switchPlayer(){this.act({kind:`switch`})}setAimHelp(e){this.run.act({kind:`help`,aim:e})}setDifficulty(e){this.run.act({kind:`level`,id:e})}setSurface(e){this.run.act({kind:`surface`,id:bn(e)})}get seed(){return this.run.seed}get log(){return this.run.log}playLog(e){this.clean(),this.run.play(e),this.settle()}act(e){this.sim.pilot&&!this.episode&&!this.scene&&this.run.act(e)}playReplay(e){let t=this.sim.phase===`goal`&&this.goalAt?this.goalAt:this.buffer.end-.5;this.replay.start(e??this.planGoal(t).finish(),t)}replayGoal(){this.replay.start((this.plan??this.planGoal(this.goalAt)).finish(),this.goalAt),this.plan=null}planGoal(e){let t=this.buffer.ballAt(e,By).z<0?-1:1,n=this.replay.kickBefore(e)??e-.7,r=this.sim.scorer?.id??-1;if(r<0){let e=this.buffer.ballAt(n,By),t=1/0,i=new Float32Array(sy);for(let a=0;a<this.views.length;a++){this.buffer.bodyAt(a,n,i);let o=X(i[0]-e.x,i[2]-e.z);o<t&&(t=o,r=a)}}return new Ly(this.buffer,{goalT:e,kickT:n,side:t,scorer:r},this.shown)}skipReplay(){if(this.replay.active)return this.replay.stop();this.sim.phase!==`goal`||this.sim.phaseT>3.7||this.episode||this.scene||(this.run.act({kind:`resume`}),this.sim.phase!==`goal`&&(this.plan=null,this.buffer.clear(),this.settle()))}resumeHalf(){this.sim.phase===`half`&&this.run.act({kind:`resume`})}rehearsal(e){return new ry(this.sim.ball.surface,this.sim.clips,e)}playEpisode(e){this.scene=null,this.clean(),this.episode||(this.level=this.sim.difficulty),this.run.fresh(e,`normal`,!0),this.sim.drain(),this.episode=new ty(this.sim),this.settle()}playScene(e){this.clean(),this.scene=e(this.run),this.settle()}stopEpisode(){this.episode&&(this.episode=null,Object.assign(this.input,{active:!1,x:0,z:0,sprint:!1,press:!1}),this.sim.setDifficulty(this.level),this.restart())}restart(){this.scene=null,this.clean(),this.run.begin(En()),this.settle()}clean(){this.replay.stop(),this.buffer.clear(),this.plan=null,this.freeze=0}settle(){this.snap(),this.shownAt=this.sim.time,this.draw(0)}snap(){this.cuts=this.sim.cuts;for(let e of this.views)e.cut();this.beat.snap(),this.between=1,this.keep()}keep(){let{pos:e}=this.sim.ball;this.ballWas.set(e.x,e.y,e.z);for(let e of this.views)e.keep()}dispose(e){e.remove(this.group)}update(e){if(this.paused||!(e>0))return;if(this.replay.active){if(this.markers.hide(),this.replay.update(e),this.markers.ball(this.ballMesh.position.x,Math.max(0,this.ballMesh.position.y-rn.radius),this.ballMesh.position.z),this.replay.active)return;this.settle(),e=gn}let t=Math.min(this.freeze,e);this.freeze-=t,this.sim.cuts!==this.cuts&&this.snap(),this.between=this.beat.advance(e,this.tick,void 0,t*.88);let n=this.sim.time-(1-this.between)*gn,r=Math.max(0,n-this.shownAt);this.shownAt=n,this.draw(r),this.buffer.record(r),this.sim.phase===`goal`&&this.goalAt&&this.replays&&(this.plan??=this.planGoal(this.goalAt)).work(.4),this.episode||this.scene||this.sim.phase===`wait`&&(this.replays&&this.buffer.end-this.buffer.start>1?this.replayGoal():(this.buffer.clear(),this.run.resume()))}tick=()=>{let{sim:e}=this,t=this.episode??this.scene;this.keep(),t?.before(gn);let n=this.run.step(!!t);return t?.after(n),this.handle(n),e.cuts!==this.cuts&&(this.cuts=e.cuts,this.keep()),e.phase!==`wait`&&this.run.ticks>0};draw(e){let t=this.sim,n=t.ball,r=this.between;this.ballMesh.position.set(n.pos.x,n.pos.y,n.pos.z),r<1&&this.ballMesh.position.lerpVectors(this.ballWas,this.ballMesh.position,r);let i=X(n.omega.x,n.omega.y,n.omega.z);i>.01&&e>0&&!n.inGoal&&(zy.set(n.omega.x/i,n.omega.y/i,n.omega.z/i),this.ballMesh.quaternion.premultiply(Ry.setFromAxisAngle(zy,i*e)).normalize());let a=this.ballAt.copy(this.ballMesh.position);for(let e of this.views)e.blend(r);for(let n of this.views)n.update(e,a,t.phase,t.keeperHolds===n.p&&!n.p.action);let o=this.ballMesh.position;this.markers.ball(o.x,Math.max(0,o.y-rn.radius),o.z);let s=t.pilot,c=s?.player,l=this.showMarkers&&!!c&&(t.phase===`play`||t.phase===`ready`);this.markers.you(e,l?this.views[c.id].at:null,1.72*(c?.scale??1)),this.markers.receiver(l&&s.aimAt?this.views[s.aimAt.id].at:null);let u=l&&this.charge!==null&&t.owner===c&&t.keeperHolds!==c?this.charge:null;this.markers.aimAt(u===null?null:s.shotAim(t,c),.3+1.2*(u??0))}handle(e){let t=this.on,n=this.sim.pilot?.player,r=e=>({x:e.ath.x,y:.05,z:e.ath.z});for(let i of e)switch(i.type){case`anim`:this.views[i.p.id].play(i.clip,i.from,i.fadeIn);break;case`kick`:this.replay.note(`kick`,i.at,i.speed),t.onKick?.(i.at,i.speed,i.spec.kind,i.spec.power),i.spec.kind===`shot`&&i.speed>17&&(this.freeze=.045);break;case`plant`:t.onPlant?.(i);break;case`slip`:t.onSlip?.({x:i.x,y:.05,z:i.z},i.power,i.p.ath.vx,i.p.ath.vz,i.p.ath.heading,i.foot);break;case`touch`:i.again||t.onTouch?.({...this.ball.pos},i.hard);break;case`trap`:t.onTrap?.({...this.ball.pos},i.speed);break;case`tackle`:t.onTackle?.({...this.ball.pos},i.won,i.slide,i.p===n),i.won&&this.small(`tackle`,i.p.team,i.p.id);break;case`slide`:t.onTackle?.(r(i.p),!1,!0,i.p===n);break;case`feint`:t.onFeint?.({...this.ball.pos},i.beaten,i.p===n),i.beaten>0&&this.small(`skill`,i.p.team,i.p.id);break;case`save`:t.onSave?.({...this.ball.pos},i.held,i.speed,i.part?i.part===`glove`:i.p.action?.kind!==`dive`||i.p.action.style!==`leg`),this.small(`save`,+(i.p.team===0),this.sim.lastKicker?.id??-1);break;case`bump`:t.onBump?.(r(i.p),i.power);break;case`fall`:t.onFall?.(r(i.p),i.soft);break;case`block`:t.onBlock?.({...this.ball.pos},i.speed,i.part);break;case`breath`:t.onBreath?.({...r(i.p),y:1.6},i.effort);break;case`callout`:t.onCallout?.(i.p.team,{...r(i.p),y:1.6},i.p.id);break;case`near-miss`:t.onNearMiss?.(i.speed),this.sim.lastKicker&&this.small(e.some(e=>e.type===`ball`&&e.e.type===`post`)?`post`:`nearMiss`,this.sim.lastKicker.team,this.sim.lastKicker.id);break;case`ball`:t.onBall?.(i.e),(i.e.type===`bounce`||i.e.type===`net`)&&this.replay.note(i.e.type,i.at,i.e.speed),i.e.type===`net`&&Math.abs(i.at.z)>Y.goal.line-.3&&t.onNet?.(i.at.z<0?-1:1,i.at,i.e.speed);break;case`goal`:this.goalAt=this.buffer.end,this.plan=null,this.freeze=0,t.onGoal?.(i.team,[...this.sim.score]);for(let e of this.views)e.plan([]);break;case`kickoff`:t.onKickoff?.();break;case`half`:t.onHalf?.([...this.sim.score]),this.rest(!1);break;case`golden`:t.onGolden?.();break;case`over`:t.onEnd?.([...this.sim.score]),this.rest(!0)}}small(e,t,n){let{sim:r}=this;if(r.phase!==`play`||r.time-this.felt<2)return;this.felt=r.time;let i=r.pilot?.player,a=r.players.map(e=>({id:e.id,team:e.team,keeper:e.role===`keeper`,x:e.ath.x,z:e.ath.z,free:e!==i&&e!==r.owner&&e!==r.receiver&&!e.action&&e.stun<=0&&e.held<=0&&e.order!==`ball`}));for(let[i,o]of by(e,a,{team:t,by:n,ball:r.ball.pos},Math.random))this.views[i].plan(o)}rest(e){let[t,n]=this.sim.score,r=e=>this.sim.players.filter(t=>e===null||t.team===e).map(e=>({id:e.id,team:e.team,keeper:e.role===`keeper`,x:e.ath.x,z:e.ath.z,part:`mate`})),i=(e,t)=>{for(let[n,r]of Tn(e,t,Math.random))this.views[n].plan(r)};if(!e||t===n)return i(`half`,r(null));i(`win`,r(t>n?0:1)),i(`lose`,r(+(t>n)))}},Hy={active:!1,x:0,z:0,sprint:!1,press:!1};function Uy(...e){let t={};for(let n of new Set(e.flatMap(e=>Object.keys(e)))){let r=e.map(e=>e[n]).filter(e=>!!e);t[n]=r.length===1?r[0]:(...e)=>r.forEach(t=>t(...e))}return t}var Wy=class{d;match;sparks;screen;attract=!1;voice;showreel;constructor(e){this.d=e,this.sparks=new td(e.scene,e.puffs,()=>this.match,e.world),this.screen=new dd(e.hud,()=>this.match,()=>this.attract),this.voice=new tf(e.sound,()=>this.match,()=>this.attract),this.match=new Vy(e.scene,e.lib,e.surface,Uy(this.sparks.events,this.screen.events,this.voice.events,{onEnd:t=>{if(this.attract)return this.match.restart();e.world().cheer(`end`,t[0]===t[1]?null:t[0]>t[1]?0:1)},onReplay:(t,n)=>{this.showreel.active||e.hud().film(t?`replay`:`off`),e.onShot(t,n)}}),e.difficulty),this.showreel=new hd(this.match,{shot:(t,n)=>e.onShot({shot:t},n),caption:t=>e.hud().caption(t),done:()=>e.onDemoEnd()})}showcase(){this.attract=!0,this.match.humanMode=!1,this.match.replays=!1}demo(){return this.attract=!0,this.showreel.start()}begin(e){this.showreel.stop(),this.attract=!1,this.match.replays=!0,this.match.humanMode=e,this.match.restart(),this.d.world().begin?.(),this.d.hud().hideResult(),this.d.hud().setScore(this.match.score)}setSurface(e,t,n,r){this.match.setSurface(t),this.sparks.scene(e,n),this.showreel.reset(),this.voice.scene(e,r)}get attracting(){return this.attract}get playing(){let e=this.match;return!this.attract&&!e.paused&&!e.replay.active&&(e.sim.phase===`play`||e.sim.phase===`ready`)}skipJoy(){let e=this.match;this.attract||e.paused||e.replay.active||e.sim.phase!==`goal`||e.skipReplay()}update(e){this.match.update(e),this.showreel.update(e),this.screen.update()}effects(e,t){this.match.paused||(this.sparks.update(e,t),this.voice.update(e,t))}clearView(e,t,n,r){this.screen.clearView(e,t,n,r)}},Gy=160,Ky=90,qy=null,Jy=new le,Yy=new Uint8Array(57600),Xy=new J;function Zy(e,t){let n=0;for(let r of t)Xy.setFromMatrixPosition(r.matrixWorld).add({x:0,y:1,z:0}).project(e),Math.abs(Xy.x)<.9&&Math.abs(Xy.y)<.9&&Xy.z<1&&n++;return n}function Qy(e,t,n,r){qy&&qy.samples===r||(qy?.dispose(),qy=new re(Gy,Ky,{type:Ie,samples:r,depthBuffer:!0})),Jy.copy(n),Jy.aspect=n.aspect,Jy.updateProjectionMatrix(),Jy.layers.set(1);let i=e.getRenderTarget(),a=e.getClearAlpha(),o=t.background;t.background=null,e.setClearAlpha(0),e.setRenderTarget(qy),e.clear(),e.render(t,Jy),e.setRenderTarget(i),e.setClearAlpha(a),t.background=o,e.readRenderTargetPixels(qy,0,0,Gy,Ky,Yy);let s=0;for(let e=3;e<Yy.length;e+=4)Yy[e]>0&&s++;return s/14400}function $y(e,t){Object.assign(e.clips,_t(t).clips),Wf.add(`joyJump`).add(`joyKnees`).add(`pickUp`),Gf.add(`joyDance`)}async function eb(e=`anim/joy.json`){try{let t=await fetch(e);return t.ok?await t.json():null}catch{return null}}var tb=class{views;changed;snow=!1;worn=!1;ready=Promise.resolve();constructor(e,t){this.views=e,this.changed=t}season(e){this.snow=e,!e||o_()||!C_()?(this.dress(),this.ready=Promise.resolve()):this.ready=s_(``).then(e=>{e&&this.dress()})}dress(){if(this.worn!==this.snow){this.worn=this.snow;for(let e of this.views)ov(e.human,Rv(e.p,this.snow));this.changed(),C_()&&k_(!this.snow)}}},nb=new Map;async function rb(e){let t=await(await fetch(e)).blob(),n=await createImageBitmap(t,{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),r=document.createElement(`canvas`);r.width=n.width,r.height=n.height;let i=r.getContext(`2d`,{willReadFrequently:!0});return i.drawImage(n,0,0),{data:i.getImageData(0,0,r.width,r.height).data,width:r.width,height:r.height}}async function ib(e){let[t,n]=await Promise.all([rb(`hdri/${e}.rgb.webp`),rb(`hdri/${e}.e.webp`)]),r=t.width*t.height,i=new Uint16Array(r*4);for(let e=0;e<r;e++){let r=n.data[e*4],a=r>0?2**(r-136):0;i[e*4]=ge.toHalfFloat((t.data[e*4]+.5)*a),i[e*4+1]=ge.toHalfFloat((t.data[e*4+1]+.5)*a),i[e*4+2]=ge.toHalfFloat((t.data[e*4+2]+.5)*a),i[e*4+3]=ge.toHalfFloat(1)}let a=new S(i,t.width,t.height,Je,Lt);return a.mapping=303,a.minFilter=a.magFilter=d,a.needsUpdate=!0,a}function ab(e,t){let n=nb.get(t);return n||(n=ib(t).then(t=>{let n=new rr(e),r=n.fromEquirectangular(t).texture;return t.dispose(),n.dispose(),r.userData.shared=!0,r}),nb.set(t,n),n.catch(()=>nb.delete(t))),n}function ob(){nb.clear()}var sb=2.1;function cb(e,t,n,r,i,a,o){let s=e=>Math.round((Number.isFinite(e)?e:0)/2)*2,c=(e,t,n)=>t>=n?0:Math.min(n-t,Math.max(t-n,e)),l=c(s(e),n,i),u=c(s(t),r,a),d=Math.min(n,i),f=Math.min(r,a);return o.minX=l-d,o.maxX=l+d,o.minZ=u-f,o.maxZ=u+f,o.minY=0,o.maxY=2.1,o}function lb(e,t,n){let r=-n,i=e,a=X(r,i)||1;r/=a,i/=a;let o=-i*t,s=i*e-r*n,c=r*t;return{rx:r,rz:i,ux:o,uy:s,uz:c}}function ub(e,t){let n={x:(t.minX+t.maxX)/2,y:0,z:(t.minZ+t.maxZ)/2},r=n.x-e.x,i=n.y-e.y,a=n.z-e.z,o=X(r,i,a)||1;r/=o,i/=o,a/=o;let s=lb(r,i,a),c=1/0,l=-1/0,u=1/0,d=-1/0,f=0,p=1/0;for(let n=0;n<8;n++){let o=(n&1?t.maxX:t.minX)-e.x,m=(n&2?t.maxY:t.minY)-e.y,h=(n&4?t.maxZ:t.minZ)-e.z,g=o*r+m*i+h*a;f=Math.max(f,g),p=Math.min(p,g);let _=Math.max(g,.5),v=(o*s.rx+h*s.rz)/_,y=(o*s.ux+m*s.uy+h*s.uz)/_;c=Math.min(c,v),l=Math.max(l,v),u=Math.min(u,y),d=Math.max(d,y)}let m=e=>Math.min(sb,Math.max(-2.1,e));return c=m(c),l=m(l),u=m(u),d=m(d),{aim:n,left:c,right:l,bottom:u,top:d,near:Math.max(1.5,Math.min(p,o)*.8),far:f+2}}var db={color:`#e6eeff`,back:60,front:35,decay:1.1,distance:46,angle:1.1,penumbra:1,shadow:.92,radius:1.7,bias:-6e-4,normalBias:.045,reach:13,hazeSize:4.6,haze:.34},fb={minX:0,maxX:0,minY:0,maxY:0,minZ:0,maxZ:0},pb=new ke,mb=class{masts;casters=[];fills=[];haze;hazeMat;far=[];amount=0;enabled=!1;shadowLights=2;wide=!1;constructor(e,t=Po){this.masts=t;for(let t=0;t<4;t++){let n=new Ht(db.color,0,db.distance,db.angle,db.penumbra,db.decay);n.name=`flood${t}`,n.visible=!1,t<2?(n.castShadow=!0,this.setupShadow(n),this.casters.push(n)):this.fills.push(n),e.add(n,n.target)}this.hazeMat=gb(),this.haze=new V(hb(t),this.hazeMat),this.haze.name=`floodHaze`,this.haze.frustumCulled=!1,this.haze.renderOrder=6,this.haze.visible=!1,e.add(this.haze),this.assign(t.slice(0,2),t.slice(2,4))}setupShadow(e){let t=e.shadow;t.mapSize.set(1024,1024),t.bias=db.bias,t.normalBias=db.normalBias,t.radius=db.radius,t.intensity=db.shadow,t.camera.layers.set(4),t.updateMatrices=e=>{let n=e.position,r=ub(n,fb),i=r.near;t.camera.near=i,t.camera.far=r.far,t.camera.projectionMatrix.makePerspective(r.left*i,r.right*i,r.top*i,r.bottom*i,i,r.far),t.camera.projectionMatrixInverse.copy(t.camera.projectionMatrix).invert();let a=e,o=a.target;pb.position.set(r.aim.x,r.aim.y,r.aim.z),pb.updateMatrixWorld(),a.target=pb,pe.prototype.updateMatrices.call(t,a),a.target=o}}assign(e,t){this.far.splice(0,this.far.length,...e);let n=(e,t)=>{e.position.set(t.x,t.y,t.z),e.target.position.set(t.tx,0,t.tz),e.updateMatrixWorld(),e.target.updateMatrixWorld()};e.forEach((e,t)=>n(this.casters[t],e)),t.forEach((e,t)=>n(this.fills[t],e))}setEnabled(e){this.enabled=e,this.apply()}setAmount(e){e!==this.amount&&(this.amount=e,this.apply())}get on(){return this.enabled&&this.amount>.5}apply(){let e=this.on,t=e?Math.min(1,(this.amount-.5)*2):0;this.casters.forEach((n,r)=>{n.visible=e,n.intensity=db.back*t,n.castShadow=r<this.shadowLights});for(let n of this.fills)n.visible=e,n.intensity=db.front*t;this.haze.visible=e,this.hazeMat.uniforms.uAmount.value=t*db.haze}setQuality(e,t){let n=Math.min(1536,e);this.shadowLights=t;for(let e of this.casters)e.shadow.mapSize.x!==n&&(e.shadow.mapSize.set(n,n),e.shadow.map?.dispose(),e.shadow.map=null);this.apply()}update(e,t,n){if(!this.on)return;let{halfWidth:r,halfLength:i}=Y;cb(t,n,r,this.wide?i:db.reach,r,i,fb);let a=e.position,o=e=>X(e.x-a.x,e.z-a.z)+(this.far.includes(e)?3:0),s=[...this.masts].sort((e,t)=>o(t)-o(e));this.far.includes(s[0])&&this.far.includes(s[1])||this.assign(s.slice(0,2),s.slice(2,4))}};function hb(e){let t=new Ge(1,1),n=new Xe;n.index=t.index,n.setAttribute(`position`,t.getAttribute(`position`));let r=new Float32Array(e.length*3),i=new Float32Array(e.length*3),a=new J;return e.forEach((e,t)=>{r.set([e.x,e.y+.1,e.z],t*3),a.set(e.tx-e.x,-e.y,e.tz-e.z).normalize(),i.set([a.x,a.y,a.z],t*3)}),n.setAttribute(`aCenter`,new We(r,3)),n.setAttribute(`aAim`,new We(i,3)),n.instanceCount=e.length,n}function gb(){return new at({transparent:!0,depthWrite:!1,blending:2,fog:!1,uniforms:{uColor:{value:new L(db.color)},uAmount:{value:0},uSize:{value:db.hazeSize}},vertexShader:`
      attribute vec3 aCenter;
      attribute vec3 aAim;
      uniform float uSize;
      varying vec2 vP;
      varying float vFace;
      void main() {
        vP = position.xy * 2.0;
        vec4 c = viewMatrix * vec4(aCenter, 1.0);
        // сзади панель не светит — там почти ничего
        vFace = 0.25 + 0.75 * smoothstep(-0.3, 0.5, dot(normalize(cameraPosition - aCenter), aAim));
        c.xyz += normalize(-c.xyz) * 0.6;
        c.xy += position.xy * uSize;
        gl_Position = projectionMatrix * c;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uAmount;
      varying vec2 vP;
      varying float vFace;
      void main() {
        float d = length(vP);
        float k = clamp(1.0 - d, 0.0, 1.0);
        float glow = k * k * k * 0.55 + pow(k, 9.0) * 1.6;
        gl_FragColor = vec4(uColor * glow * uAmount * vFace, 1.0);
      }
    `})}var _b={uRimColor:{value:new L(0,0,0)},uRimDir:{value:new J(0,.4,-1)}},vb=new WeakSet;function yb(e){if(vb.has(e))return;vb.add(e);let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uRimColor=_b.uRimColor,n.uniforms.uRimDir=_b.uRimDir,n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uRimColor;
uniform vec3 uRimDir;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
if (!(dot(normal, normal) > 0.25)) normal = normalize(vViewPosition);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        {
          vec3 sfV = normalize(vViewPosition);
          float sfFace = dot(normal, sfV);
          // нормаль «от нас» (карты волос, складки) — не край силуэта, кромки там нет
          float sfEdge = (1.0 - clamp(sfFace, 0.0, 1.0)) * smoothstep(-0.15, 0.08, sfFace);
          float sfBack = clamp(dot(normal, uRimDir) * 0.65 + 0.35, 0.0, 1.0);
          // блик на самом краю силуэта бывает в сотни раз ярче соседей — рябил бы белыми точками
          reflectedLight.directSpecular = min(reflectedLight.directSpecular, vec3(0.9));
          reflectedLight.directDiffuse += uRimColor * (0.25 + 0.75 * diffuseColor.rgb) * sfEdge * sfEdge * sfEdge * sfBack;
        }`)};let n=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>`${n()}|sfrim2`,e.needsUpdate=!0}function bb(e){for(let t of e)t.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t]){let t=e;(t.isMeshStandardMaterial||t.isMeshLambertMaterial)&&yb(t)}})}var xb=new J;function Sb(e,t,n){_b.uRimColor.value.set(n).multiplyScalar(t),e.getWorldDirection(xb),xb.y=0,xb.lengthSq()<1e-4&&xb.set(0,0,-1),xb.normalize().multiplyScalar(.8),xb.y=.6,_b.uRimDir.value.copy(xb).transformDirection(e.matrixWorldInverse)}function Cb(e,t){let n=new Map,r=[],i=[],a=[],o=[],s=[],c=new Set;for(let l of e){let e=new Int32Array(l.position.count);for(let s=0;s<l.position.count;s++){let c=l.position.get(s,0),u=l.position.get(s,1),d=l.position.get(s,2),f=`${Math.floor(c/t)},${Math.floor(u/t)},${Math.floor(d/t)}`,p=n.get(f);if(p===void 0){p=i.length,n.set(f,p),r.push(0,0,0),i.push(0);for(let e=0;e<4;e++)a.push(l.skinIndex.get(s,e)),o.push(l.skinWeight.get(s,e))}r[p*3]+=c,r[p*3+1]+=u,r[p*3+2]+=d,i[p]++,e[s]=p}for(let t=0;t+2<l.index.count;t+=3){let n=e[l.index.get(t)],r=e[l.index.get(t+1)],i=e[l.index.get(t+2)];if(n===r||r===i||n===i)continue;let a=[n,r,i].sort((e,t)=>e-t).join();c.has(a)||(c.add(a),s.push(n,r,i))}}for(let e=0;e<i.length;e++)for(let t=0;t<3;t++)r[e*3+t]/=i[e];return{position:new Float32Array(r),skinIndex:new Uint16Array(a),skinWeight:new Float32Array(o),index:new Uint32Array(s)}}var wb=.042,Tb=new Map,Eb=new nn;Eb.side=2,Eb.userData.shared=!0;function Db(e){let t=e.geometry,n=t.getAttribute(`position`),r=t.getAttribute(`skinIndex`),i=t.getAttribute(`skinWeight`),a=t.getIndex(),[o,s]=t.userData.low??[0,a?a.count:n.count];return{position:{count:n.count,get:(e,t)=>n.getComponent(e,t)},skinIndex:{get:(e,t)=>r.getComponent(e,t)},skinWeight:{get:(e,t)=>i.getComponent(e,t)},index:{count:s,get:e=>a?a.getX(o+e):e}}}function Ob(e,t){let n=e.skeleton.bones,r=t.skeleton.bones;if(n.length!==r.length||!n.every((e,t)=>e===r[t]))return!1;let i=(e,t)=>e.every((e,n)=>Math.abs(e-t[n])<.001);return i(e.bindMatrix.elements,t.bindMatrix.elements)&&e.skeleton.boneInverses.every((e,n)=>i(e.elements,t.skeleton.boneInverses[n].elements))}function kb(e){if(e.userData.shadowProxy)return!0;let t=[];e.traverse(e=>{let n=e;n.isSkinnedMesh&&n.castShadow&&n.visible&&t.push(n)});let n=t[0];if(!n||!t.every(e=>Ob(n,e)))return!1;let r=t.map(e=>e.geometry.getAttribute(`position`).count+`:`+e.geometry.uuid).join(`|`),i=Tb.get(r);if(!i){let e=Cb(t.map(Db),wb);i=new f,i.setAttribute(`position`,new U(e.position,3)),i.setAttribute(`skinIndex`,new U(e.skinIndex,4)),i.setAttribute(`skinWeight`,new U(e.skinWeight,4)),i.setIndex(new U(e.index,1)),i.userData.shared=!0,Tb.set(r,i)}let a=new It(i,Eb);return a.name=`shadowProxy`,a.castShadow=!0,a.frustumCulled=!1,a.layers.set(4),a.position.copy(n.position),a.quaternion.copy(n.quaternion),a.scale.copy(n.scale),a.bindMode=n.bindMode,a.bind(n.skeleton,n.bindMatrix),n.parent.add(a),e.userData.shadowProxy=a,!0}function Ab(e){let t=e.userData.shadowProxy;t?.removeFromParent(),t?.geometry.dispose(),delete e.userData.shadowProxy}function jb(e,t){bb(t);let n=new Set;for(let e of t)kb(e)&&e.traverse(e=>n.add(e));for(let t of e.children){if(t.name===`cinemaProps`)continue;let e=t.name.startsWith(`world:`);t.traverse(t=>{let r=t;r.isMesh&&r.castShadow&&!n.has(r)&&(!e||/goal/i.test(r.name))&&r.layers.enable(4)})}}function Mb(e,t){for(let e of t)Ab(e);jb(e,t)}var Nb=[`balcony`,`top`,`fence`,`net`,`boots`,`low-side`,`behind-scorer`],Pb=new J(0,1,0),{halfWidth:Fb,halfLength:Ib}=Y,Lb=e=>e*e*(3-2*e),Rb=(e,t,n)=>new J(e,t,n),zb={balcony(e,t){let n=Lb(t);return{pos:Rb(25-.7*n,16.6-.5*n,19.5-.6*n),look:Rb(-3.5,3.4,-7.5-1.2*n),fov:48,minHFov:58,focus:32,dof:.1,sharp:[6,60],exposure:1.2,wide:!0}},top(e,t,n){let r=Math.tan(_.degToRad(23)),i=Math.max((Fb+1.8)/r,(Ib+2.2)/(r*n));return{pos:Rb(.02,i-1.6*Lb(t),0),look:Rb(0,0,0),fov:46,minHFov:1,focus:i,dof:0,exposure:1.45,wide:!0,up:Rb(-1,0,0)}},fence(e,t,n,r){let i=_.clamp(r.ball.z,-9,9),a=Lb(t)-.5;return{pos:Rb(Fb+.55,1.62,i-e.goalSide*2.6+a*.22),look:Rb(-1.5,1.05,i+e.goalSide*.9+_.clamp((e.ball.z-i)*.45,-2.2,2.2)),fov:34,minHFov:48,focus:Math.max(4,Fb+.5-e.ball.x),dof:.42,sharp:[2.6,17]}},net(e,t,n,r){let i=e.goalSide,a=Lb(t),o=r.ball.x>0?-1:1,s=Rb(o*(.8-.12*a),1.22+.05*a,i*(Y.goal.line+.975)),c=Rb(e.ball.x*.3+e.hero.x*.2-o*.2,.86,i*7),l=X(e.ball.x-s.x,e.ball.z-s.z);c.lerp(new J(e.ball.x,Math.min(.9,e.ball.y),i*(Y.goal.line+.3)),.45*(1-_.smoothstep(l,2,3.4))*_.smoothstep(i*e.ball.z,Y.goal.line-.6,Y.goal.line+.2));let u=_.smoothstep(l,8,18);return{pos:s,look:c,fov:42-12*u,minHFov:60-16*u,focus:_.clamp(l,3,18),dof:.3,sharp:[2,Math.max(l+4,15)]}},boots(e,t){let n=e.goalSide,r=Lb(t),i=e.ball.x>0?-1:1,a=Rb(e.ball.x+i*(.95-.25*r),.19+.04*r,e.ball.z-n*(1.25+.1*r));return{pos:a,look:Rb(e.ball.x-i*.12,.42,e.ball.z+n*.35),fov:34,minHFov:46,focus:Math.max(.6,X(a.x-e.ball.x,a.z-e.ball.z)),dof:.62}},"low-side"(e,t){let n=_.clamp(e.ball.z,-11,11),r=_.clamp(e.ball.x+7.6,6.6,Fb-.45),i=Lb(t)-.5;return{pos:Rb(r,1.28,n-e.goalSide*i*1.5),look:Rb(e.ball.x-3,1.12,n+e.goalSide*.6),fov:34,minHFov:52,focus:Math.max(2,r-e.ball.x),dof:.14,sharp:[1.5,16]}},"behind-scorer"(e,t){let n=Math.atan2(-e.hero.x,e.goalSide*Y.goal.line-e.hero.z),r=_.euclideanModulo(e.hero.heading-n+Math.PI,Math.PI*2)-Math.PI,i=n+_.clamp(r,-.35,.35)+_.lerp(-.32,.22,Lb(t)),a=Math.sin(i),o=Math.cos(i),s=Rb(e.hero.x-a*4.3+o*.7,1.75,e.hero.z-o*4.3-a*.7);return s.x=_.clamp(s.x,-Fb+.5,Fb-.5),s.z=_.clamp(s.z,-Ib+.6,Ib-.6),{pos:s,look:Rb(e.hero.x+a*3,.95,e.hero.z+o*3),fov:40,minHFov:54,focus:Math.max(1,X(s.x-e.hero.x,s.z-e.hero.z)),dof:.2,sharp:[2.2,15]}}},Bb=.08,Vb=class{props;active=null;time=0;seconds=1;started=!1;ctx={ball:{x:0,y:0,z:0},hero:{x:0,z:0,heading:0},goalSide:-1};start={ball:{x:0,y:0,z:0},hero:{x:0,z:0,heading:0},goalSide:-1};queue=[];constructor(e){this.props=e}play(e,t){this.active=e,this.seconds=Math.max(.1,t),this.time=0,this.started=!1}then(e,t){this.active?this.queue.push([e,t]):this.play(e,t)}stop(){this.active=null,this.queue.length=0,this.props?.hide(),Ic()}update(e,t,n){if(!this.active)return null;if(this.time+=Math.max(0,e),this.time>this.seconds){let e=this.queue.shift();if(!e)return this.stop(),null;this.play(...e)}let r=this.active;this.started&&!Number.isFinite(this.seconds)&&X(n.ball.x-this.start.ball.x,n.ball.z-this.start.ball.z)>7&&(this.started=!1),this.follow(e,n),this.started||(Object.assign(this.start.ball,this.ctx.ball),Object.assign(this.start.hero,this.ctx.hero),this.start.goalSide=this.ctx.goalSide);let i=Number.isFinite(this.seconds)?this.time/this.seconds:.5+.35*Math.sin(this.time*.25),a=zb[r](this.ctx,_.clamp(i,0,1),t.aspect,this.start);return t.up.copy(a.up??Pb),t.position.copy(a.pos),t.lookAt(a.look),t.near=Bb,Do(t,t.aspect,a.fov,a.minHFov,80),t.up.copy(Pb),t.updateMatrixWorld(),this.started||(this.started=!0,this.props?.show(r,t)),Fc.exposure=a.exposure??1,Fc.mirrorEvery=a.wide?3:1,Fc.mirrorPeople=!a.wide,Fc.people=r===`behind-scorer`?.35:.55,[Fc.near,Fc.far]=a.sharp??[0,0],{focus:a.focus,dof:a.dof,wide:a.wide??!1,mesh:r!==`fence`}}follow(e,t){let n=this.ctx,r=this.started?1-Math.exp(-Math.max(0,e)*5):1,i=(e,t)=>Number.isFinite(t)?e+(t-e)*r:e;n.ball.x=i(n.ball.x,t.ball.x),n.ball.y=i(n.ball.y,t.ball.y),n.ball.z=i(n.ball.z,t.ball.z),n.hero.x=i(n.hero.x,t.hero.x),n.hero.z=i(n.hero.z,t.hero.z);let a=_.euclideanModulo(t.hero.heading-n.hero.heading+Math.PI,Math.PI*2)-Math.PI;Number.isFinite(a)&&(n.hero.heading+=a*(this.started?r*.35:1)),this.started||(n.goalSide=t.goalSide)}},Hb=class{makeViewer;root=new Ct;made=new Map;constructor(e,t){this.makeViewer=t,this.root.name=`cinemaProps`,this.root.visible=!1,e.add(this.root)}show(e,t){for(let e of this.made.values())e&&(e.visible=!1);if(!this.made.has(e)){let t=this.build(e);this.made.set(e,t),t&&this.root.add(t)}let n=this.made.get(e);if(this.root.visible=!!n,!n)return;n.visible=!0;let r=new De().setFromQuaternion(t.quaternion,`YXZ`);this.root.position.copy(t.position),this.root.quaternion.setFromEuler(new De(e===`balcony`?0:r.x*.3,r.y,0,`YXZ`)),this.root.updateMatrixWorld(!0)}hide(){this.root.visible=!1}build(e){return e===`fence`?this.fence():e===`balcony`?Jb():null}fence(){let e=new Ct;return e.add(new V(qb(),new Ee({color:`#23262b`,roughness:.45,metalness:.6}))),[[-.53,-.98,.25],[.55,-.92,-.3]].forEach(([t,n,r],i)=>{let a=this.makeViewer(i);a&&(a.position.set(t,-1.66,n),a.rotation.y=Math.PI+r,e.add(a))}),e}},Ub=new F,Wb=new K,Gb=new J(1,1,1);function Kb(e){let t=sp(e,!1);for(let t of e)t.dispose();return t}function qb(){let e=[],t=.12;for(let n of[-1,1])for(let r=-14;r<=14;r++){let i=r*t,a=[];for(let e=-9;e<=9;e++){let r=e*t*.5,o=i+n*r*.92;Math.abs(o)>1.5||Math.abs(r)>.9||a.push(new J(o,r,-.46+(e%2?.004:-.004)*n))}a.length>2&&e.push(new Qe(new st(a),a.length*2,.0042,5))}return Kb(e)}function Jb(){let e=[],t=(t,n,r,i,a,o,s=0)=>{let c=new qt(t,n,r);c.applyMatrix4(Ub.compose(new J(i,a,o),Wb.setFromEuler(new De(0,s,0)),Gb)),e.push(c)},n=.95,r=Math.cos(n),i=-Math.sin(n),a=e=>[-1.62-r*e,-1.5-i*e];t(3.4,.06,.09,a(-.2)[0],-.98,a(-.2)[1],n);for(let e=-9;e<=9;e++)t(.02,1.2,.02,a(e*.15)[0],-1.6,a(e*.15)[1],n);t(.1,4,.14,-1.78,0,-1.7,.4),t(.04,4,.05,-1.56,0,-1.82,.4);let o=new Ct;return o.add(new V(Kb(e),new Ee({color:`#20242b`,roughness:.32,metalness:.55}))),o}var Yb=48,Xb=[[`LeftFoot`,`LeftToeBase`],[`RightFoot`,`RightToeBase`]],Zb=new J,Qb=new J;function $b(e){if(!Number.isFinite(e))return 0;let t=Math.min(1,Math.max(0,1-(e-.09)/.3));return t*t}var ex=class{mesh;place;shape;geometry;material;constructor(e){let t=new Ge(2,2),n=new Xe;n.index=t.index,n.setAttribute(`position`,t.getAttribute(`position`)),this.place=new We(new Float32Array(192),4),this.shape=new We(new Float32Array(144),3),this.place.setUsage(Ae),this.shape.setUsage(Ae),n.setAttribute(`aPlace`,this.place),n.setAttribute(`aShape`,this.shape),n.instanceCount=0,this.geometry=n,this.material=new at({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{uStrength:{value:.75}},vertexShader:`
        attribute vec4 aPlace;
        attribute vec3 aShape;
        varying vec2 vP;
        varying float vK;
        void main() {
          vP = position.xy;
          vK = aShape.z;
          vec2 p = position.xy * aShape.xy;
          vec3 w = vec3(aPlace.x + aPlace.z * p.x - aPlace.w * p.y, 0.013, aPlace.y + aPlace.w * p.x + aPlace.z * p.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
        }
      `,fragmentShader:`
        uniform float uStrength;
        varying vec2 vP;
        varying float vK;
        void main() {
          float k = clamp(1.0 - dot(vP, vP), 0.0, 1.0);
          gl_FragColor = vec4(0.004, 0.005, 0.008, k * k * vK * uStrength);
        }
      `,side:2}),this.mesh=new V(n,this.material),this.mesh.name=`contactShadows`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.layers.set(3),e.add(this.mesh)}setStrength(e){this.material.uniforms.uStrength.value=e}update(e){let t=0,n=(e,n,r,i,a,o,s)=>{t>=Yb||!(s>.01)||!Number.isFinite(e+n+r+i)||(this.place.setXYZW(t,e,n,r,i),this.shape.setXYZ(t,a,o,s),t++)};for(let{human:t}of e){for(let[e,r]of Xb){let i=t.byName[e],a=t.byName[r];if(!i||!a)continue;Zb.setFromMatrixPosition(i.matrixWorld),Qb.setFromMatrixPosition(a.matrixWorld);let o=Qb.x-Zb.x,s=Qb.z-Zb.z,c=X(o,s)||1,l=$b(Math.min(Zb.y-.05,Qb.y+.04));n((Zb.x+Qb.x)/2,(Zb.z+Qb.z)/2,o/c,s/c,.24,.13,l)}let e=t.root.position;n(e.x,e.z,1,0,.62,.62,.4)}this.geometry.instanceCount=t,this.place.needsUpdate=!0,this.shape.needsUpdate=!0}},tx={exposure:1.2,contrast:1.06,pivot:.36,saturation:.98,shadowTint:[-.004,.001,.014],lightTint:[.016,.006,-.012],lift:.013,vignette:.2,sharpen:.32,local:.24,grain:.006,bloom:.2,bloomThreshold:1.5,bloomSpread:.55},nx={exposure:1.95,contrast:1.06,pivot:.42,saturation:1.05,shadowTint:[-.006,0,.012],lightTint:[.01,.004,-.006],lift:.004,vignette:.16,sharpen:.36,local:.25,grain:.005,bloom:.05,bloomThreshold:1.6,bloomSpread:.6},rx={...nx,exposure:1,saturation:1.1,vignette:.6,sharpen:0,local:0,grain:.012,bloom:.05,bloomThreshold:1.6,bloomSpread:1},ix={mode:`noir`,day:rx,night:{...rx,bloom:.35}},ax={mode:`filmic`,day:nx,night:tx,light:{day:{pano:{name:`moscow_overcast_sky`,gain:.44},skyHorizon:`#8d9aa8`,envIntensity:2.5,keyIntensity:.95},night:{pano:{name:`moscow_dusk_sky`,gain:.62},skyHorizon:`#33466a`,hemiIntensity:.2,envIntensity:2}}},ox={...nx,contrast:1.1,saturation:1,lift:-.004,vignette:.24,sharpen:.5},sx={...tx,contrast:1.12,lift:0,vignette:.28},cx={mode:`filmic`,day:{...ox,exposure:1.22,contrast:1.08,sharpen:.3,bloom:.06},night:{...sx,exposure:1.15}};function lx(e,t,n){let r=_.clamp(Number.isFinite(n)?n:0,0,1),i={};for(let n of Object.keys(e)){let a=e[n],o=t[n];i[n]=typeof a==`number`?_.lerp(a,o,r):a.map((e,t)=>_.lerp(e,o[t],r))}return i}var ux=new Map;function dx(e,t){let n=ux.get(e);return n?n.image&&t():(n=new gt().load(`hdri/${e}.webp`,t),n.colorSpace=zt,n.wrapS=k,n.wrapT=I,n.generateMipmaps=!1,n.minFilter=d,n.userData.shared=!0,ux.set(e,n)),n}var fx=class{mesh;top=new L;horizon=new L;glowColor=new L;glowDir=new J(0,1,0);material;want=``;constructor(){this.material=new at({side:1,depthWrite:!1,fog:!1,uniforms:{uTop:{value:this.top},uHorizon:{value:this.horizon},uGlowColor:{value:this.glowColor},uGlowDir:{value:this.glowDir},uGlow:{value:1},tDay:{value:null},tNight:{value:null},uPano:{value:new z(0,0)},uGain:{value:new z(1,1)},uNight:{value:0}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_Position = p.xyww; // всегда на дальней плоскости
        }
      `,fragmentShader:`
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        uniform vec3 uGlowColor;
        uniform vec3 uGlowDir;
        uniform float uGlow;
        uniform sampler2D tDay;
        uniform sampler2D tNight;
        uniform vec2 uPano;
        uniform vec2 uGain;
        uniform float uNight;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uTop, pow(h, 0.55));
          float s = max(dot(d, normalize(uGlowDir)), 0.0);
          col += uGlowColor * uGlow * (pow(s, 24.0) * 0.9 + pow(s, 4.0) * 0.18);
          if (uPano.x + uPano.y > 0.0) {
            // середина картинки — направление на дальние ворота (−z)
            vec2 uv = vec2(0.5 + atan(d.x, -d.z) * 0.15915494, asin(clamp(d.y, 0.0, 1.0)) * 0.63661977);
            vec3 day = mix(col, texture2D(tDay, uv).rgb * uGain.x, uPano.x);
            vec3 night = mix(col, texture2D(tNight, uv).rgb * uGain.y, uPano.y);
            vec3 sky = mix(day, night, uNight);
            // ниже горизонта и в самой дымке — цвет тумана, чтобы даль не «резалась»
            col = mix(uHorizon, sky, smoothstep(-0.01, 0.06, d.y));
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.mesh=new V(new pt(300,32,16),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1}setPanoramas(e,t){let n=this.material.uniforms,r=n.uPano.value,i=n.uGain.value;r.set(0,0),i.set(e?.gain??1,t?.gain??1);let a=`${e?.name}|${t?.name}`;this.want=a,n.tDay.value=e?dx(e.name,()=>this.want===a&&(r.x=1)):null,n.tNight.value=t?dx(t.name,()=>this.want===a&&(r.y=1)):null}set night(e){this.material.uniforms.uNight.value=e}set glow(e){this.material.uniforms.uGlow.value=e}},px=Math.PI;function mx(e,t){return{...e,envIntensity:e.envIntensity??(t?.16:.7),keyShadow:e.keyShadow??1,rim:e.rim??{color:`#000000`,strength:0},contact:e.contact??.5,skyTop:new L(e.skyTop),skyHorizon:new L(e.skyHorizon),key:new L(e.key),keyDir:new J(...e.keyDir).normalize(),hemiSky:new L(e.hemiSky),hemiGround:new L(e.hemiGround)}}var hx=class{key=new O;hemi=new Ve;sky=new fx;fog=new bt(`#000`,30,150);floods;mood;day;night;amount=0;target=0;drama=0;noEnv=!1;focus=new J;dir=new J;constructor(e,t){e.background=null,e.fog=this.fog,this.floods=new mb(e);let n=this.key.shadow;this.key.castShadow=!0,n.mapSize.set(2048,2048),n.bias=-4e-4,n.normalBias=.03,n.radius=4,this.setShadowArea(26,19),e.add(this.key,this.key.target,this.hemi,this.sky.mesh),this.setMood(t)}setNoEnvironment(){this.noEnv||(this.noEnv=!0,this.apply())}setDrama(e){this.drama=e,this.apply()}setMood(e){this.mood=e;let t={...e.day,...e.grade?.light?.day},n={...e.night,...e.grade?.light?.night};this.day=mx(t,!1),this.night=mx(n,!0),this.sky.setPanoramas(t.pano,n.pano),this.floods.setEnabled(e.floods??!1),this.key.shadow.camera.layers.set(e.floods?4:0),this.apply()}get grade(){return this.mood.grade??ix}get envIntensity(){return this.day.envIntensity+(this.night.envIntensity-this.day.envIntensity)*this.amount}get contact(){return this.day.contact+(this.night.contact-this.day.contact)*this.amount}get nightAmount(){return this.amount}get isNight(){return this.target>.5}setNight(e,t=!1){this.target=+!!e,t&&(this.amount=this.target,this.apply())}setShadowFocus(e,t){this.focus.set(e,0,t),this.apply()}setShadowArea(e,t){let n=this.key.shadow.camera;n.left=-e,n.right=e,n.top=t,n.bottom=-t,n.near=1,n.far=140,n.updateProjectionMatrix()}setShadowMapSize(e,t=2){this.floods.setQuality(e,t);let n=this.key.shadow;n.mapSize.x!==e&&(n.mapSize.set(e,e),n.map?.dispose(),n.map=null)}update(e,t,n=0,r=0){this.sky.mesh.position.copy(t.position),this.floods.update(t,n,r);let i=this.amount>.5?this.night.rim:this.day.rim;if(Sb(t,i.strength*(this.amount>.5?this.amount*2-1:1-this.amount*2),i.color),this.amount===this.target)return;let a=e/1.6;this.amount=this.target>this.amount?Math.min(this.target,this.amount+a):Math.max(this.target,this.amount-a),this.apply()}apply(){let e=this.day,t=this.night,n=this.amount*this.amount*(3-2*this.amount),r=(e,t)=>e+(t-e)*n;this.sky.top.lerpColors(e.skyTop,t.skyTop,n),this.sky.horizon.lerpColors(e.skyHorizon,t.skyHorizon,n),this.fog.color.copy(this.sky.horizon);let i=this.drama;this.fog.near=r(e.fogNear,t.fogNear)*(1-.35*i),this.fog.far=r(e.fogFar,t.fogFar)*(1-.2*i),this.key.color.lerpColors(e.key,t.key,n),this.key.intensity=r(e.keyIntensity,t.keyIntensity)*px*(1+.12*i),this.dir.copy(e.keyDir).lerp(t.keyDir,n),this.dir.y*=1-.15*i,this.dir.normalize(),this.key.target.position.copy(this.focus),this.key.position.copy(this.focus).addScaledVector(this.dir,60),this.sky.glowDir.copy(this.dir),this.sky.glowColor.copy(this.key.color),this.sky.glow=r(e.skyGlow,t.skyGlow),this.sky.night=n,this.floods.setAmount(this.amount);let a=this.mood.floods?Math.abs(this.amount-.5)*2:1;this.key.castShadow=!this.floods.on,this.key.intensity*=a,this.key.shadow.intensity=r(e.keyShadow,t.keyShadow),this.hemi.color.lerpColors(e.hemiSky,t.hemiSky,n),this.hemi.groundColor.lerpColors(e.hemiGround,t.hemiGround,n),this.hemi.intensity=r(e.hemiIntensity,t.hemiIntensity)*px*(1-.15*i)*(this.noEnv&&this.mood.grade?4:1)}},gx=[{name:`high`,maxPixelRatio:2,renderScale:1,maxMegapixels:3,shadowMapSize:2048,msaa:4,shadowLights:2,reflectionHeight:512,reflectionEvery:1,dofSamples:40,fine:!0},{name:`medium`,maxPixelRatio:2,renderScale:.9,maxMegapixels:2.4,shadowMapSize:1024,msaa:4,shadowLights:2,reflectionHeight:384,reflectionEvery:1,dofSamples:32,fine:!0},{name:`low`,maxPixelRatio:1.75,renderScale:.9,maxMegapixels:2.1,shadowMapSize:1024,msaa:2,shadowLights:2,reflectionHeight:288,reflectionEvery:2,dofSamples:24,fine:!0},{name:`minimal`,maxPixelRatio:1.5,renderScale:.9,maxMegapixels:1.8,shadowMapSize:1024,msaa:2,shadowLights:1,reflectionHeight:224,reflectionEvery:2,dofSamples:16,fine:!1}],_x={name:`max`,maxPixelRatio:2.5,renderScale:1,maxMegapixels:4,shadowMapSize:2048,msaa:4,shadowLights:2,reflectionHeight:720,reflectionEvery:1,dofSamples:56,fine:!0};function vx(e,t,n){let r=e*t;return r>0?Math.min(1,Math.max(.75,Math.sqrt(n*1e6/r))):1}var yx={downFps:42,upFps:54,window:2,upWindows:4,cooldown:3},bx=27,xx=1.1,Sx=class{opts;index;ceiling;elapsed=0;frames=0;fastWindows=0;cooldown;before=0;capped=!1;constructor(e,t={}){this.opts={...yx,...t},this.index=Math.min(Math.max(e,0),gx.length-1),this.ceiling=this.index,this.cooldown=this.opts.cooldown}get tier(){return gx[this.index]}get tierIndex(){return this.index}reset(){this.before=0,this.elapsed=0,this.frames=0,this.fastWindows=0,this.cooldown=this.opts.cooldown}sample(e){if(!(e>0)||e>.25)return null;if(this.cooldown>0)return this.cooldown-=e,null;if(this.elapsed+=e,this.frames+=1,this.elapsed<this.opts.window)return null;let t=this.frames/this.elapsed;this.elapsed=0,this.frames=0;let{before:n}=this;if(this.before=0,n>bx&&t<n*xx)return this.capped=!0,this.change(this.index-1);if(t<(this.capped?bx:this.opts.downFps)&&this.index<gx.length-1)return this.before=t,this.change(this.index+1);if(t>this.opts.upFps&&this.index>this.ceiling){if(this.fastWindows+=1,this.fastWindows>=this.opts.upWindows)return this.change(this.index-1)}else this.fastWindows=0;return null}change(e){return this.index=e,this.fastWindows=0,this.cooldown=this.opts.cooldown,this.tier}};function Cx(e){return e.coarsePointer?e.cores>=6?0:1:e.cores>=4?0:1}var wx=200,Tx=60,Ex=.25,Dx=class{bins=new Float64Array(wx);time=0;frames=0;code=0;add(e,t){if(!(!(e>0)||e>Ex)){if(this.time>Tx){let t=1-e/Tx;for(let e=0;e<wx;e++)this.bins[e]*=t;this.time*=t,this.frames*=t,this.code*=t}this.time+=e,this.frames++,this.code+=Math.max(0,t),this.bins[Math.min(199,Math.round(e*1e3))]++}}reset(){this.bins.fill(0),this.time=this.frames=this.code=0}get fps(){return this.time>0?this.frames/this.time:0}get slow(){let e=this.frames*.01;for(let t=199;t>=0;t--)if((e-=this.bins[t])<0)return t;return 0}get codeMs(){return this.frames>0?this.code/this.frames:0}text(e){return this.time<5?`Скорость: сыграй полминуты и загляни сюда снова.`:`Скорость: ${Math.round(this.fps)} кадров в секунду, один кадр из ста дольше ${this.slow} мс, код ${this.codeMs.toFixed(1)} мс; качество ${e}.`}},Ox=[{id:`low`,title:`Низкое`,hint:`Дольше держит батарею`},{id:`medium`,title:`Среднее`,hint:`Для большинства телефонов`},{id:`high`,title:`Высокое`,hint:`Чёткие отражения и тени`},{id:`max`,title:`Максимальное`,hint:`Для мощных телефонов и планшетов`},{id:`auto`,title:`Авто`,hint:`Подбирает само`}],kx=`sf.quality.v1`,Ax=e=>Ox.some(t=>t.id===e),jx=null,Mx=new Set;function Nx(){return jx||=ao(kx,e=>Ax(e)?e:`auto`)}function Px(e){if(!Ax(e))return;let t=e!==Nx();if(jx=e,oo(kx,e),t)for(let t of[...Mx])t(e)}function Fx(e){return Mx.add(e),()=>Mx.delete(e)}function Ix(e){return e===`max`?_x:e===`high`?gx[0]:e===`medium`?gx[1]:e===`low`?gx[gx.length-1]:null}var Lx=class{governor;apply;current;off;constructor(e,t){this.governor=e,this.apply=t,this.current=this.tier,this.off=Fx(()=>{this.governor.reset(),this.use(this.tier)})}get tier(){return Ix(Nx())??this.governor.tier}sample(e){Nx()===`auto`&&(this.governor.sample(e),this.use(this.governor.tier))}reset(){this.governor.reset()}dispose(){this.off()}use(e){e!==this.current&&(this.current=e,this.apply(e))}},Rx=[[`low-side`,7],[`balcony`,6],[`fence`,7],[`behind-scorer`,6],[`top`,5]],zx=class{cinema;onCut;looping=!1;next=0;was=!1;held;constructor(e,t,n){this.cinema=e,this.onCut=t,this.held=Nb.includes(n),this.held&&e.play(n,1/0)}get active(){return!!this.cinema.active}loop(){this.held||(this.looping=!0,this.next=0)}stop(){this.held||(this.looping=!1,this.cinema.stop())}replay(e,t){this.held||this.looping||(e?this.cinema.play(e,t+.1):this.cinema.stop())}update(e,t,n){if(this.looping&&!this.cinema.active){let[e,t]=Rx[this.next++%Rx.length];this.cinema.play(e,t)}let r=this.cinema.update(e,t,n);return!r&&this.looping&&(r=this.update(0,t,n)),!!r!==this.was&&(this.was=!!r,this.onCut(this.was)),r}},Bx={scale:{phone:1,small:.88,tablet:1.28},controls:{stick:{d:130,x:95.5,y:119.3},main:{d:95.5,x:86.2,y:90.7},second:{d:71,x:185.3,y:93.4},sprint:{d:70,x:78,y:184.4},safeGap:6,knob:.315},top:{pauseX:20,pauseY:16,pause:46,scoreY:17,scoreH:39,strip:68},panel:{radius:49,w:694,h:296,lift:14,subH:352,lookH:236,controlsW:480,cameraW:404,cameraH:322,pill:30},card:{radius:44},lens:{button:{bezel:15,bend:14,zoom:.05,blur:1.8},base:{bezel:15,bend:8,zoom:.02,blur:.55},knob:{bezel:12,bend:9,zoom:.12,blur:1.9},pill:{bezel:12,bend:12,zoom:.02,blur:2.5},panel:{bezel:24,bend:22,zoom:0,blur:4}},light:{x:-.68,y:.73,line:1.2,dispersion:.13,warm:[1,.86,.7]},tint:{grey:{button:.165,base:.1,knob:.3,pill:.115,panel:.175},mix:{button:.52,base:.38,knob:.3,pill:.62,panel:.5},colour:.72,milk:.21,iconCeil:.47,textCeil:.4},shadow:{size:9,drop:3,alpha:.2},scrim:{dim:.12},motion:{press:{speed:28,damp:.5},panel:{speed:17,damp:.8},fade:11,grow:.07},idle:{after:3.5,fade:.9,glass:.5,icon:.82},thin:{glass:.5,icon:.7},color:{ink:`#f6f5f4`,dark:`#0b0b0d`,red:`#e2402f`,white:`#f4f4f4`,tired:[1,.52,.4]}},Vx=(e,t,n)=>n?Bx.scale.tablet:Math.min(e,t)<=360?Bx.scale.small:Bx.scale.phone;function Hx(e){let{color:t,panel:n,top:r,idle:i,thin:a,card:o,scrim:s}=Bx,c={"--g-ink":t.ink,"--g-dark":t.dark,"--g-red":t.red,"--g-white":t.white,"--g-panel-r":n.radius,"--g-panel-w":n.w,"--g-panel-h":n.h,"--g-panel-lift":n.lift,"--g-sub-h":n.subH,"--g-look-h":n.lookH,"--g-controls-w":n.controlsW,"--g-camera-w":n.cameraW,"--g-camera-h":n.cameraH,"--g-pill-r":n.pill,"--g-card-r":o.radius,"--g-pause-x":r.pauseX,"--g-pause-y":r.pauseY,"--g-pause":r.pause,"--g-score-y":r.scoreY,"--g-score-h":r.scoreH,"--g-strip":r.strip,"--g-idle-icon":i.icon,"--g-thin-icon":a.icon,"--g-dim":s.dim};for(let[t,n]of Object.entries(c))e.style.setProperty(t,String(n))}var Ux={button:0,base:1,knob:2,pill:3,panel:4,silver:5,ghost:6,scrim:7},Wx=class{o;x=0;y=0;w=0;h=0;placed=!1;on=!1;thin=!1;down=!1;tx=0;ty=0;ring=0;tired=!1;show=0;press=0;pressV=0;clear=0;cx=0;cy=0;cw=0;ch=0;v=[0,0,0,0];constructor(e){this.o=e}put(e,t,n,r=n){this.x=e,this.y=t,this.w=n,this.h=r,this.placed=!0}hold(e,t){this.down=!0,this.tx=e,this.ty=t}free(){this.down=!1}};function Gx(e,t,n,r,i,a,o){let s=Math.min(i,.1);for(;s>1e-6;){let i=Math.min(s,1/120);n[r]=n[r]+((t-e)*a*a-2*o*a*n[r])*i,e+=n[r]*i,s-=i}return e}var Kx=class{shapes=[];data=new Float32Array(448);count=0;dirty=!0;scrim=0;scrimOn=!1;width=1;height=1;unit=1;strength=1;idle=1;solid=!1;still=!1;onStep=null;stale=!0;jump=!1;gl=!1;hidden=!1;root;watch;press=[0];constructor(e){this.root=e,this.watch=typeof ResizeObserver>`u`?null:new ResizeObserver(()=>this.invalidate()),this.follow(`(prefers-reduced-transparency: reduce)`,e=>this.solid=e),this.follow(`(prefers-reduced-motion: reduce)`,e=>this.still=e)}follow(e,t){let n=window.matchMedia?.(e);if(!n)return;let r=()=>{t(n.matches),this.dirty=!0};n.addEventListener?.(`change`,r),r()}add(e){if(this.shapes.length>=27)throw Error(`Слишком много стёкол`);let t=new Wx(e);return this.shapes.push(t),e.el&&(e.el.classList.add(`g`),this.watch?.observe(e.el)),this.stale=!0,t}button(e){let t=this.add(e);e.el.addEventListener(`pointerdown`,()=>t.hold(0,0));for(let n of[`pointerup`,`pointercancel`,`pointerleave`])e.el.addEventListener(n,()=>t.free());return t}invalidate(){this.stale=!0}resize(){this.stale=this.jump=!0}free(){for(let e of this.shapes)e.free()}setGl(e){e!==this.gl&&(this.gl=e,this.apply())}cover(e){e!==this.hidden&&(this.hidden=e,this.apply())}apply(){document.documentElement.classList.toggle(`glass-gl`,this.gl&&!this.hidden),this.dirty=!0}measure(){this.stale=!1,this.dirty=!0;let e=this.root.getBoundingClientRect();this.width=Math.max(1,e.width),this.height=Math.max(1,e.height),this.unit=Vx(this.width,this.height,document.documentElement.classList.contains(`tablet`));let t=this.root.style?.visibility===`hidden`;for(let n of this.shapes){n.on=!t&&(!n.o.when||n.o.when());let r=n.o.el;if(!r||!n.on)continue;let i=r.getBoundingClientRect();!i.width||!i.height?n.on=!1:n.put(i.left-e.left+i.width/2,i.top-e.top+i.height/2,i.width,i.height)}}step(e){this.onStep?.(e),this.stale&&this.measure();let t=Bx.motion,n=this.still||this.hidden?1:1-Math.exp(-t.fade*e),r=!1,i=(e,t)=>{if(e===t)return t;r=!0;let i=e+(t-e)*n;return Math.abs(i-t)<.004?t:i};this.scrim=i(this.scrim,+!!this.scrimOn);let a=0;this.scrim>0&&this.pack(a++,Ux.scrim,this.width/2,this.height/2,this.width,this.height,0,this.scrim,0,0,null);for(let n of this.shapes){if(n.show=i(n.show,n.on&&n.placed?1:0),n.show<=0){n.cw=0,n.press=n.pressV=0;continue}n.clear=i(n.clear,n.thin&&!n.down?1:0);let o=+!!n.down;if(this.still?n.press=o:Math.abs(n.press-o)>.001||Math.abs(n.pressV)>.01?(this.press[0]=n.pressV,n.press=Gx(n.press,o,this.press,0,e,t.press.speed,t.press.damp),n.pressV=this.press[0],r=!0):(n.press=o,n.pressV=0),n.o.morph&&n.cw>0&&!this.still&&!this.jump){let{speed:i,damp:a}=t.panel;(Math.abs(n.cw-n.w)+Math.abs(n.ch-n.h)+Math.abs(n.cx-n.x)+Math.abs(n.cy-n.y)>.2||Math.abs(n.v[2])>1)&&(n.cx=Gx(n.cx,n.x,n.v,0,e,i,a),n.cy=Gx(n.cy,n.y,n.v,1,e,i,a),n.cw=Gx(n.cw,n.w,n.v,2,e,i,a),n.ch=Gx(n.ch,n.h,n.v,3,e,i,a),r=!0)}else(n.cx!==n.x||n.cy!==n.y||n.cw!==n.w||n.ch!==n.h)&&(r=!0),n.cx=n.x,n.cy=n.y,n.cw=n.w,n.ch=n.h;let s=!!n.o.control,c=1;if(s){let e=Bx.idle.glass+(1-Bx.idle.glass)*this.idle;c=this.strength*e*(1-n.clear*(1-Bx.thin.glass)),c<1&&(c+=(1-c)*Math.min(1,Math.max(0,n.press))*.8)}let l=1+(n.o.control?t.grow:t.grow*.35)*n.press,u=n.o.radius?n.o.radius*this.unit:1e4;this.pack(a++,Ux[n.o.kind],n.cx,n.cy,n.cw*l,n.ch*l,u,n.show,c,n.press,n)}return this.jump=!1,a!==this.count&&(r=!0),this.count=a,r&&(this.dirty=!0),this.dirty}touch(){this.dirty=!0}pack(e,t,n,r,i,a,o,s,c,l,u){let d=this.data,f=e*16;d[f]=n,d[f+1]=r,d[f+2]=i/2,d[f+3]=a/2,d[f+4]=Math.min(o,i/2,a/2),d[f+5]=t,d[f+6]=s,d[f+7]=c,d[f+8]=l,d[f+9]=u?u.tx:0,d[f+10]=u?u.ty:0,d[f+11]=u?u.clear:0,d[f+12]=u?u.ring:0,d[f+13]=+!!u?.tired,d[f+14]=0,d[f+15]=0}},qx=26,Jx=`
  attribute vec4 aRect;   // центр x, y (вниз), полуширина, полувысота
  attribute vec4 aForm;   // скругление, вид, видимость, сила
  attribute vec4 aTouch;  // нажатие, палец x, y, «чистое»
  attribute vec4 aRing;   // кольцо, устал
  uniform vec2 uSize;
  uniform sampler2D tFrame;
  uniform float uExposure;
  varying vec2 vP;
  varying vec2 vCenter;
  flat varying vec2 vHalf;
  flat varying vec4 vForm;
  flat varying vec4 vTouch;
  flat varying vec4 vRing;
  flat varying float vAvg;

  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  float look(vec2 at) {
    vec2 uv = clamp(vec2(at.x, uSize.y - at.y) / uSize, 0.0, 1.0);
  #ifdef LITE
    float l = luma(textureLod(tFrame, uv, 0.0).rgb) * uExposure;
    return sqrt(clamp(l / (0.25 + l), 0.0, 1.0)); // «на глаз»: сырой кадр без цветокоррекции
  #else
    return luma(textureLod(tFrame, uv, min(4.0, log2(max(2.0, min(aRect.z, aRect.w) * 0.5)))).rgb);
  #endif
  }

  void main() {
    vHalf = aRect.zw;
    vForm = aForm;
    vTouch = aTouch;
    vRing = aRing;
    vCenter = aRect.xy;
    bool scrim = aForm.y > 6.5;
    vec2 e = scrim ? vHalf : vHalf + ${qx.toFixed(1)};
    vP = position.xy * e;
    vec2 q = vHalf * 0.5;
    vAvg = scrim ? 0.0 : look(aRect.xy) * 0.32 + (look(aRect.xy + q) + look(aRect.xy - q) + look(aRect.xy + vec2(q.x, -q.y)) + look(aRect.xy + vec2(-q.x, q.y))) * 0.17;
    vec2 at = aRect.xy + vec2(vP.x, -vP.y);
    gl_Position = vec4(at.x / uSize.x * 2.0 - 1.0, 1.0 - at.y / uSize.y * 2.0, 0.0, 1.0);
  }
`,Yx=e=>e.toFixed(4),Xx=Bx.lens,Zx=Bx.tint,Qx=(e,t,n,r,i)=>`(k < 0.5 ? ${Yx(e)} : k < 1.5 ? ${Yx(t)} : k < 2.5 ? ${Yx(n)} : k < 3.5 ? ${Yx(r)} : ${Yx(i)})`,$x=e=>Qx(Xx.button[e],Xx.base[e],Xx.knob[e],Xx.pill[e],Xx.panel[e]),eS=`
  precision highp float;
  uniform sampler2D tFrame;
  uniform vec2 uSize;
  uniform float uPx;      // точка экрана в точках интерфейса
  uniform float uSolid;
  uniform float uUnit;    // крупнее макета телефона
  varying vec2 vP;
  varying vec2 vCenter;
  flat varying vec2 vHalf;
  flat varying vec4 vForm;
  flat varying vec4 vTouch;
  flat varying vec4 vRing;
  flat varying float vAvg;

  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  float box(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }
  vec2 facing(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    vec2 s = vec2(p.x < 0.0 ? -1.0 : 1.0, p.y < 0.0 ? -1.0 : 1.0);
    if (q.x > 0.0 && q.y > 0.0) return normalize(q + 1e-4) * s;
    return q.x > q.y ? vec2(s.x, 0.0) : vec2(0.0, s.y);
  }
  vec3 frame(vec2 p, float lod) {
    return textureLod(tFrame, vec2(vCenter.x + p.x, uSize.y - vCenter.y + p.y) / uSize, lod).rgb;
  }
  // размытие: девять точек на уровне мельче — без квадратов от mipmap
  vec3 soft(vec2 p, float lod) {
    if (lod < 0.4) return frame(p, lod);
    float r = exp2(lod) * 0.7;
    float m = max(0.0, lod - 0.5);
    vec3 c = frame(p, m) * 1.6 + frame(p + r * vec2(0.92, 0.38), m) + frame(p + r * vec2(-0.38, 0.92), m) +
             frame(p + r * vec2(-0.92, -0.38), m) + frame(p + r * vec2(0.38, -0.92), m);
    if (lod < 3.0) return c / 5.6;
    r *= 1.9;
    c += (frame(p + r * vec2(0.71, -0.71), m) + frame(p + r * vec2(0.71, 0.71), m) + frame(p + r * vec2(-0.71, 0.71), m) + frame(p + r * vec2(-0.71, -0.71), m)) * 0.6;
    return c / 8.0;
  }

  void main() {
    float k = vForm.y;
    float show = vForm.z;
    if (k > 6.5) { // кадр за меню чуть темнее
      gl_FragColor = vec4(vec3(0.0), ${Yx(Bx.scrim.dim)} * show);
      return;
    }
    float knob = step(1.5, k) * step(k, 2.5);
    float base = step(0.5, k) * step(k, 1.5);
    float panel = step(3.5, k) * step(k, 4.5);
    float silver = step(4.5, k) * step(k, 5.5);
    float ghost = step(5.5, k);
    float inside = silver + ghost; // лежат на панели
    float r = vForm.x;
    float strength = vForm.w;
    float press = clamp(vTouch.x, 0.0, 1.2);
    float d = box(vP, vHalf, r);
    vec2 n = facing(vP, vHalf, r);
    float body = clamp(0.5 - d / uPx, 0.0, 1.0);
    float small = min(vHalf.x, vHalf.y);
    // на светлом дворе стекло плотнее: белый значок должен читаться
    float bright = smoothstep(0.36, 0.6, vAvg);
    float solid = min(1.0, mix(strength, max(strength, 0.9), bright));
    float dense = max(0.0, strength - 1.0);

    // блик: свет сверху-слева, отсвет снизу-справа; палец чуть поворачивает его
    vec2 light = normalize(vec2(${Yx(Bx.light.x)}, ${Yx(Bx.light.y)}) + 0.010 * vec2(vTouch.y, -vTouch.z) * press);
    float lit = dot(n, light);
    float sideways = dot(n, vec2(light.x, -light.y));
    float lobe = smoothstep(0.72, 1.0, abs(lit)) + 0.42 * smoothstep(0.7, 1.0, sideways);
    // у длинных стёкол блик живёт на углах, а не по всей прямой кромке
    vec2 corner = abs(vP) - vHalf + r;
    float bend1 = smoothstep(-r * 0.75, r * 0.3, min(corner.x, corner.y));
    lobe *= mix(1.0, bend1, step(1.1, max(vHalf.x, vHalf.y) / small));
    lobe = mix(lobe, lobe * lobe, 0.8 * panel);

    // тень снаружи: мягкая, чуть ниже стекла
    float ds = box(vP + vec2(0.0, ${Yx(Bx.shadow.drop)}), vHalf, r);
    float shade = ${Yx(Bx.shadow.alpha)} * exp(-max(ds, 0.0) / ${Yx(Bx.shadow.size)} * 1.6) * smoothstep(${qx.toFixed(1)}, ${(qx*.5).toFixed(1)}, d);
    shade *= (1.0 - body) * mix(0.4, 1.0, solid) * (1.0 - 0.6 * ghost);

    float bezel = min(small, uUnit * ${$x(`bezel`)});
    float t = clamp(-d / bezel, 0.0, 1.0);
  #ifndef LITE
    // выпуклый край: наклон поверхности растёт к кромке — там картинка сжимается и загибается
    float slope = pow(1.0 - t, 2.4);
    float bend = min(small * 0.9, uUnit * ${$x(`bend`)}) * slope * (1.0 + 0.3 * press) * (1.0 - 0.8 * inside);
    vec2 at = vP * (1.0 - ${$x(`zoom`)}) - n * bend;
    float lod = ${$x(`blur`)} * (1.0 - 0.6 * vTouch.w);
    lod *= mix(1.0, mix(0.45, 1.0, smoothstep(0.0, 0.8, t)), 1.0 - 0.75 * max(panel, inside));
    vec3 c = soft(at, lod);
    // радуга на самом краю: красный гнётся меньше, синий — больше
    float split = bend * ${Yx(Bx.light.dispersion)};
    if (split > 0.4) {
      c.r = mix(c.r, frame(at + n * split, lod).r, 0.7);
      c.b = mix(c.b, frame(at - n * split, lod).b, 0.7);
    }
    vec3 around = frame(vP + n * 7.0, 3.6);
  #else
    vec3 c = vec3(vAvg * 0.8);
    vec3 around = c;
  #endif

    // тело: ровная тёплая серая дымка, в ней тонет фактура, но видны огни и линии
    float mixTo = ${Qx(Zx.mix.button,Zx.mix.base,Zx.mix.knob,Zx.mix.pill,Zx.mix.panel)} * (1.0 - 0.35 * vTouch.w);
    mixTo = min(0.92, mixTo + dense * 0.45);
    c = mix(vec3(luma(c)), c, ${Yx(Zx.colour)} + 0.5 * panel);
    vec3 grey = ${Qx(Zx.grey.button,Zx.grey.base,Zx.grey.knob,Zx.grey.pill,Zx.grey.panel)} * vec3(1.03, 0.99, 1.0);
    // светлый двор: дымка легче и светлее, а сам кадр притушен целиком — снег виден сквозь стекло
    float day = bright * (1.0 - max(panel, inside));
    float level = k > 2.5 ? ${Yx(Zx.textCeil)} : ${Yx(Zx.iconCeil)};
    c *= mix(1.0, min(1.0, level / max(vAvg, 0.05)), day);
    c = mix(c, mix(grey, vec3(level * 0.92), day), mixTo * (1.0 - 0.6 * day));

    // потолок яркости под значками и текстом: снег не слепит
    float ceilTo = level;
    float g = luma(c);
    float over = max(g, ceilTo);
    c *= mix(1.0, (ceilTo + (over - ceilTo) * mix(0.1, 0.35, day)) / over, 1.0 - 0.35 * base * (1.0 - bright));
    c = mix(c, vec3(0.15, 0.155, 0.165), uSolid * 0.88);

    // молочный свет у края: сильнее там, где блик
    vec3 warm = mix(vec3(1.0), clamp(around / max(max(around.r, max(around.g, around.b)), 0.08), 0.0, 1.0), 0.55) * mix(vec3(1.0), vec3(${Bx.light.warm.map(Yx).join(`, `)}), 0.45);
    float edge = pow(1.0 - t, 2.2);
    float milk = ${Yx(Zx.milk)} * edge * (0.34 + 1.5 * lobe) * (1.0 - 0.45 * inside);
    c += warm * milk * (1.0 - 0.5 * bright);

    // ручка джойстика и светлая кнопка — матовое серебро
    float sheen = dot(vP / small, light);
    c = mix(c, vec3(0.86, 0.86, 0.88), knob * (0.24 + 0.30 * bright + 0.10 * sheen + 0.06 * press));
    float y = vP.y / vHalf.y;
    vec3 metal = vec3(0.625, 0.61, 0.605) + 0.13 * smoothstep(0.15, 1.0, y) + 0.05 * smoothstep(0.2, 1.0, -y) + 0.20 * edge;
    metal *= mix(vec3(1.0), warm, 0.12);
    c = mix(c, metal + (c - 0.18) * 0.07, silver * 0.97);
    c += ghost * vec3(0.066, 0.060, 0.058);

    // тонкая линия: ровный ободок и яркие дуги бликов
    float w = ${Yx(Bx.light.line)} * mix(1.0 - 0.2 * max(panel, inside), 1.3, clamp(lobe, 0.0, 1.0));
    float line = smoothstep(w * 0.5 + uPx * 0.7, w * 0.5 - uPx * 0.3, abs(d + w * 0.55));
    float rim = line * clamp(0.26 + 0.16 * panel + 0.10 * n.x + 0.75 * lobe + 0.25 * press, 0.0, 1.0);
    vec3 glint = mix(vec3(1.0, 0.985, 0.965), vec3(1.0, 0.915, 0.80), panel);
    c = mix(c, mix(warm, glint, clamp(lobe * 0.8, 0.0, 1.0)), rim);

    // нажатие: свет расходится из-под пальца
    vec2 from = vP - vec2(vTouch.y, -vTouch.z);
    c += vec3(1.0, 0.985, 0.96) * press * (1.0 - 0.9 * (knob + base)) * (0.26 * exp(-dot(from, from) / (small * small * 0.6)) + 0.05);

    float a = body * show * solid;
    a = max(a, body * show * rim * 0.8); // ободок остаётся и у бледного стекла
  #ifdef LITE
    a *= mix(0.62, 0.86, max(max(panel, inside), bright));
    a = max(a, body * show * rim * 0.8);
  #endif
    vec3 rgb = c * a;
    float alpha = a + shade * show * (1.0 - a);
    // свечение блика наружу — прибавляем к кадру
    rgb += warm * exp(-max(d, 0.0) / 2.6) * (1.0 - body) * lobe * (0.30 + 0.16 * panel) * show * solid * (1.0 - 0.4 * inside);

    // кольцо: сила удара или запас сил
    if (vRing.x > 0.001) {
      float turn = fract(atan(vP.x, vP.y) / 6.2831853);
      float on = vRing.x > 0.995 ? 1.0 : smoothstep(0.004, -0.004, turn - vRing.x);
      float off = abs(d - 5.5);
      float band = smoothstep(1.5 + uPx, 1.5, off);
      float halo = exp(-off / 3.0) * 0.25;
      vec3 tone = mix(vec3(1.0), vec3(${Bx.color.tired.map(Yx).join(`, `)}), vRing.y);
      float ra = clamp((band * mix(0.16, 1.0, on) + halo * on * (1.0 - body)) * show, 0.0, 1.0);
      rgb = mix(rgb, tone, ra);
      alpha = mix(alpha, 1.0, ra);
    }
    gl_FragColor = vec4(rgb, alpha);
  }
`,tS=class{layer;scene=new Nt;camera=new R;geometry=new Xe;buffers=[];material;mesh;spots=new f;spotAt=new U(new Float32Array(504),3);spotScene=new Nt;spotMesh;target;tier=`full`;forced=null;constructor(e,t){this.layer=e,this.geometry.setAttribute(`position`,new U(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));for(let e of[`aRect`,`aForm`,`aTouch`,`aRing`]){let t=new We(new Float32Array(112),4);t.setUsage(Ae),this.buffers.push(t),this.geometry.setAttribute(e,t)}this.material=new at({name:`Glass`,vertexShader:Jx,fragmentShader:eS,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:205,uniforms:{tFrame:{value:null},uSize:{value:new z(1,1)},uPx:{value:1},uSolid:{value:0},uExposure:{value:1},uUnit:{value:1}}}),this.mesh=new V(this.geometry,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.spotAt.setUsage(Ae),this.spots.setAttribute(`position`,this.spotAt),this.spotMesh=new V(this.spots,this.material),this.spotMesh.frustumCulled=!1,this.spotScene.add(this.spotMesh),this.target=new re(1,1,{type:Ie,depthBuffer:!1,generateMipmaps:!0,minFilter:ae,magFilter:d}),t.domElement.addEventListener(`webglcontextlost`,()=>e.setGl(!1))}setTier(e){this.use(this.forced??e)}force(e){this.forced=e,this.use(e)}use(e){if(e!==this.tier){if(this.tier=e,this.layer.dirty=!0,e===`off`)return this.layer.setGl(!1);this.material.defines=e===`lite`?{LITE:``}:{},this.material.needsUpdate=!0}}owns(e){return!!e&&e.includes(`aTouch`)}setSize(e,t,n){let r=Math.min(1,1366/Math.max(e,t));this.target.setSize(Math.max(1,Math.round(e*r)),Math.max(1,Math.round(t*r))),this.material.uniforms.uPx.value=1/Math.max(.5,n),this.material.uniforms.uSize.value.set(e,t),this.layer.invalidate()}capture(e,t){if(this.tier!==`full`||!this.layer.count)return;let{data:n,count:r}=this.layer,{x:i,y:a}=this.material.uniforms.uSize.value,o=this.spotAt.array,s=0;for(let e=0;e<r;e++){let t=e*16,r=n[t+5];if(r===Ux.knob||r===Ux.scrim||r===Ux.silver||r===Ux.ghost)continue;let c=n[t+2]+qx,l=n[t+3]+qx,u=Math.max(-1,(n[t]-c)/i*2-1),d=Math.min(1,(n[t]+c)/i*2-1),f=Math.min(1,1-(n[t+1]-l)/a*2),p=Math.max(-1,1-(n[t+1]+l)/a*2);for(let e=0;e<6;e++)o[s++]=e===1||e===2||e===4?d:u,o[s++]=e===2||e===4||e===5?f:p,o[s++]=0}s&&(this.spotAt.clearUpdateRanges(),this.spotAt.addUpdateRange(0,s),this.spotAt.needsUpdate=!0,this.spots.setDrawRange(0,s/3),this.spotMesh.material=t,e.setRenderTarget(this.target),e.render(this.spotScene,this.camera))}draw(e,t,n){let{layer:r}=this;if(r.dirty=!1,this.tier===`off`||(r.setGl(!0),!r.count))return;let{data:i,count:a}=r;for(let e=0;e<4;e++){let t=this.buffers[e],n=t.array;for(let t=0;t<a;t++)for(let r=0;r<4;r++)n[t*4+r]=i[t*16+e*4+r];t.clearUpdateRanges(),t.addUpdateRange(0,a*4),t.needsUpdate=!0}this.geometry.instanceCount=a;let o=this.material.uniforms;o.tFrame.value=this.tier===`lite`?t:this.target.texture,o.uExposure.value=n,o.uSolid.value=+!!r.solid,o.uUnit.value=r.unit;let s=e.autoClear;e.autoClear=!1,e.setRenderTarget(null),e.render(this.scene,this.camera),e.autoClear=s}dispose(){this.target.dispose(),this.material.dispose(),this.geometry.dispose(),this.spots.dispose()}},nS=`
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,rS=`
  precision highp float;
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  uniform float uThreshold;
  uniform float uKnee;
  uniform float uExposure;
  varying vec2 vUv;

  vec3 tap(vec2 o) { return texture2D(tSrc, vUv + o * uTexel).rgb; }

  vec3 pick(vec3 c) {
    c *= uExposure;
    float br = max(c.r, max(c.g, c.b));
    if (!(br >= 0.0)) return vec3(0.0); // испорченная точка не должна засветить пол-экрана
    float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
    soft = soft * soft / (4.0 * uKnee + 1e-4);
    float w = max(soft, br - uThreshold) / max(br, 1e-4);
    return c * w;
  }

  void main() {
    vec3 a = tap(vec2(-2.0, -2.0)), b = tap(vec2(0.0, -2.0)), c = tap(vec2(2.0, -2.0));
    vec3 d = tap(vec2(-1.0, -1.0)), e = tap(vec2(1.0, -1.0));
    vec3 f = tap(vec2(-2.0, 0.0)), g = tap(vec2(0.0, 0.0)), h = tap(vec2(2.0, 0.0));
    vec3 i = tap(vec2(-1.0, 1.0)), j = tap(vec2(1.0, 1.0));
    vec3 k = tap(vec2(-2.0, 2.0)), l = tap(vec2(0.0, 2.0)), m = tap(vec2(2.0, 2.0));
    vec3 sum = (d + e + i + j) * 0.125 + (a + c + k + m) * 0.03125 + (b + f + h + l) * 0.0625 + g * 0.125;
    // одиночные пиксели-светлячки (блик на снегу) не раздуваем в пятна
    gl_FragColor = vec4(min(pick(sum), vec3(24.0)), 1.0);
  }
`,iS=`
  precision highp float;
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  varying vec2 vUv;
  vec3 tap(vec2 o) { return texture2D(tSrc, vUv + o * uTexel).rgb; }
  void main() {
    vec3 a = tap(vec2(-2.0, -2.0)), b = tap(vec2(0.0, -2.0)), c = tap(vec2(2.0, -2.0));
    vec3 d = tap(vec2(-1.0, -1.0)), e = tap(vec2(1.0, -1.0));
    vec3 f = tap(vec2(-2.0, 0.0)), g = tap(vec2(0.0, 0.0)), h = tap(vec2(2.0, 0.0));
    vec3 i = tap(vec2(-1.0, 1.0)), j = tap(vec2(1.0, 1.0));
    vec3 k = tap(vec2(-2.0, 2.0)), l = tap(vec2(0.0, 2.0)), m = tap(vec2(2.0, 2.0));
    vec3 sum = (d + e + i + j) * 0.125 + (a + c + k + m) * 0.03125 + (b + f + h + l) * 0.0625 + g * 0.125;
    gl_FragColor = vec4(sum, 1.0);
  }
`,aS=`
  precision highp float;
  uniform sampler2D tSrc;
  uniform sampler2D tBase;
  uniform vec2 uTexel;
  uniform float uRadius;
  uniform float uSpread;
  varying vec2 vUv;
  vec3 tap(vec2 o) { return texture2D(tSrc, vUv + o * uTexel * uRadius).rgb; }
  void main() {
    vec3 s = tap(vec2(0.0)) * 4.0;
    s += (tap(vec2(-1.0, 0.0)) + tap(vec2(1.0, 0.0)) + tap(vec2(0.0, -1.0)) + tap(vec2(0.0, 1.0))) * 2.0;
    s += tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0));
    gl_FragColor = vec4(texture2D(tBase, vUv).rgb + s / 16.0 * uSpread, 1.0);
  }
`;function oS(e,t){return new at({vertexShader:nS,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1})}var sS=class{levels;down=[];up=[];scene=new Nt;camera=new R;quad;prefilter=oS(rS,{tSrc:{value:null},uTexel:{value:new z},uThreshold:{value:1.6},uKnee:{value:.6},uExposure:{value:1}});downMat=oS(iS,{tSrc:{value:null},uTexel:{value:new z}});upMat=oS(aS,{tSrc:{value:null},tBase:{value:null},uTexel:{value:new z},uRadius:{value:1},uSpread:{value:1}});enabled=!0;constructor(e,t=4){this.levels=t;let n=e?Lt:Ie;for(let e=0;e<5;e++){let e={type:n,depthBuffer:!1,minFilter:d,magFilter:d};this.down.push(new re(1,1,e)),this.up.push(new re(1,1,e))}let r=new f;r.setAttribute(`position`,new U(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new V(r,this.prefilter),this.quad.frustumCulled=!1,this.scene.add(this.quad)}get texture(){return this.up[0].texture}setLevels(e){this.levels=Math.max(2,Math.min(5,e))}setThreshold(e,t=.6){this.prefilter.uniforms.uThreshold.value=e,this.prefilter.uniforms.uKnee.value=t}setSpread(e){this.upMat.uniforms.uSpread.value=e}setExposure(e){this.prefilter.uniforms.uExposure.value=e}setSize(e,t){let n=Math.max(1,Math.round(e/2)),r=Math.max(1,Math.round(t/2));for(let e=0;e<5;e++)this.down[e].setSize(n,r),this.up[e].setSize(n,r),n=Math.max(1,Math.round(n/2)),r=Math.max(1,Math.round(r/2))}draw(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.scene,this.camera)}render(e,t,n,r){if(!this.enabled)return;let i=this.levels,a=this.prefilter.uniforms;a.tSrc.value=t,a.uTexel.value.set(1/n,1/r),this.draw(e,this.prefilter,this.down[0]);for(let t=1;t<i;t++){let n=this.down[t-1];this.downMat.uniforms.tSrc.value=n.texture,this.downMat.uniforms.uTexel.value.set(1/n.width,1/n.height),this.draw(e,this.downMat,this.down[t])}let o=this.down[i-1];for(let t=i-2;t>=0;t--){let n=this.upMat.uniforms;n.tSrc.value=o.texture,n.tBase.value=this.down[t].texture,n.uTexel.value.set(1/o.width,1/o.height),this.draw(e,this.upMat,this.up[t]),o=this.up[t]}}dispose(){for(let e of[...this.down,...this.up])e.dispose();this.prefilter.dispose(),this.downMat.dispose(),this.upMat.dispose()}},cS=`
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,lS=`
  precision highp float;
  uniform sampler2D tColor;
  uniform sampler2D tDepth;
  uniform vec2 uTexel;
  uniform float uNear;
  uniform float uFar;
  uniform vec2 uSharp; // отрезок полной резкости, м
  uniform float uAperture;
  varying vec2 vUv;
  float dist(vec2 uv) {
    float d = texture2D(tDepth, uv).x;
    return (uNear * uFar) / (uFar - (uFar - uNear) * d);
  }
  void main() {
    vec3 c = vec3(0.0);
    c += min(texture2D(tColor, vUv + uTexel * vec2(-0.5, -0.5)).rgb, vec3(10.0));
    c += min(texture2D(tColor, vUv + uTexel * vec2(0.5, -0.5)).rgb, vec3(10.0));
    c += min(texture2D(tColor, vUv + uTexel * vec2(-0.5, 0.5)).rgb, vec3(10.0));
    c += min(texture2D(tColor, vUv + uTexel * vec2(0.5, 0.5)).rgb, vec3(10.0));
    // ближайшая из четырёх точек: тонкая проволока на переднем плане не теряется
    float close = min(min(dist(vUv + uTexel * vec2(-0.5, -0.5)), dist(vUv + uTexel * vec2(0.5, 0.5))),
                  min(dist(vUv + uTexel * vec2(0.5, -0.5)), dist(vUv + uTexel * vec2(-0.5, 0.5))));
    float z = close < uSharp.x * 0.85 ? close : dist(vUv + uTexel * 0.5);
    // тонкая линза: кружок ~ |1 − фокус / расстояние|, ближний и дальний край резкости — uSharp; около фокуса — полоса полной резкости
    float k = 1.0 - clamp(z, uSharp.x, uSharp.y) / max(z, 0.05);
    k = sign(k) * max(abs(k) - 0.06, 0.0);
    gl_FragColor = vec4(c * 0.25, clamp(k * uAperture, -1.0, 0.75));
  }
`,uS=`
  precision highp float;
  uniform sampler2D tSrc;
  uniform vec2 uRadius;
  uniform float uPixels;
  varying vec2 vUv;
  void main() {
    vec4 c = texture2D(tSrc, vUv);
    float own = abs(c.a);
    vec3 acc = c.rgb;
    float total = 1.0;
    float front = 0.0;
    float soft = 1.5 / uPixels;
    for (int i = 0; i < SAMPLES; i++) {
      float t = (float(i) + 0.5) / float(SAMPLES);
      float r = sqrt(t);
      float a = float(i) * 2.39996323;
      vec4 s = texture2D(tSrc, vUv + vec2(cos(a), sin(a)) * r * uRadius);
      float size = abs(s.a);
      // то, что дальше нас, не наползает на нас шире нашей собственной нерезкости
      if (s.a > c.a) size = min(size, own * 1.6);
      float w = smoothstep(r - soft, r + soft, size);
      acc += mix(acc / total, s.rgb, w);
      total += 1.0;
      front += w * step(s.a, -0.04);
    }
    float cover = clamp(front / float(SAMPLES) * 2.2, 0.0, 1.0);
    gl_FragColor = vec4(acc / total, max(smoothstep(0.02, 0.22, own), cover));
  }
`,dS=`
  precision highp float;
  uniform sampler2D tSrc;
  uniform vec2 uStep;
  varying vec2 vUv;
  void main() {
    vec4 c = texture2D(tSrc, vUv);
    vec2 r = uStep * smoothstep(0.1, 0.9, c.a);
    vec4 s = c * 2.0;
    s += texture2D(tSrc, vUv + r * vec2(1.0, 0.0)) + texture2D(tSrc, vUv - r * vec2(1.0, 0.0));
    s += texture2D(tSrc, vUv + r * vec2(0.0, 1.0)) + texture2D(tSrc, vUv - r * vec2(0.0, 1.0));
    s += texture2D(tSrc, vUv + r * vec2(0.7, 0.7)) + texture2D(tSrc, vUv - r * vec2(0.7, 0.7));
    s += texture2D(tSrc, vUv + r * vec2(-0.7, 0.7)) + texture2D(tSrc, vUv - r * vec2(-0.7, 0.7));
    gl_FragColor = s * 0.1;
  }
`,fS=class{pre;out;scene=new Nt;camera=new R;quad;preMat;gatherMat;smoothMat;width=2;height=2;constructor(e){let t={type:e?Lt:Ie,depthBuffer:!1,minFilter:d,magFilter:d};this.pre=new re(1,1,t),this.out=new re(1,1,t),this.preMat=new at({vertexShader:cS,fragmentShader:lS,depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:null},tDepth:{value:null},uTexel:{value:new z},uNear:{value:.1},uFar:{value:400},uSharp:{value:new z(10,10)},uAperture:{value:0}}}),this.gatherMat=new at({vertexShader:cS,fragmentShader:uS,depthTest:!1,depthWrite:!1,defines:{SAMPLES:40},uniforms:{tSrc:{value:null},uRadius:{value:new z},uPixels:{value:10}}}),this.smoothMat=new at({vertexShader:cS,fragmentShader:dS,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},uStep:{value:new z}}});let n=new f;n.setAttribute(`position`,new U(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new V(n,this.preMat),this.quad.frustumCulled=!1,this.scene.add(this.quad)}get texture(){return this.pre.texture}setSamples(e){e>0&&this.gatherMat.defines.SAMPLES!==e&&(this.gatherMat.defines.SAMPLES=e,this.gatherMat.needsUpdate=!0)}setSize(e,t){this.width=e,this.height=t}render(e,t,n,r,i,a,o){let s=Math.max(1,this.width>>1),c=Math.max(1,this.height>>1);(this.pre.width!==s||this.pre.height!==c)&&(this.pre.setSize(s,c),this.out.setSize(s,c));let l=this.preMat.uniforms;l.tColor.value=t,l.tDepth.value=n,l.uTexel.value.set(1/this.width,1/this.height),l.uNear.value=r.near,l.uFar.value=r.far,l.uSharp.value.set(Math.max(.2,i),Math.max(.2,i,a)),l.uAperture.value=Math.max(0,o),this.quad.material=this.preMat,e.setRenderTarget(this.pre),e.render(this.scene,this.camera);let u=this.gatherMat.uniforms;u.tSrc.value=this.pre.texture;let d=c*.045;u.uRadius.value.set(d/s,d/c),u.uPixels.value=Math.max(2,d),this.quad.material=this.gatherMat,e.setRenderTarget(this.out),e.render(this.scene,this.camera);let f=this.smoothMat.uniforms;f.tSrc.value=this.out.texture;let p=d*.2;f.uStep.value.set(p/s,p/c),this.quad.material=this.smoothMat,e.setRenderTarget(this.pre),e.render(this.scene,this.camera)}release(){this.pre.width!==1&&(this.pre.setSize(1,1),this.out.setSize(1,1))}};function pS(e){let t=parseInt(e.slice(1),16);return new J((t>>16&255)/255,(t>>8&255)/255,(t&255)/255)}var mS=`
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,hS=`
  precision highp float;

  uniform sampler2D tColor;
  uniform sampler2D tDepth;
  uniform sampler2D tBloom;
  uniform float uBloom;
  uniform vec2 uTexel;
  uniform float uNear;
  uniform float uFar;
  uniform float uThickness;
  uniform float uLines;
  uniform vec3 uInk;
  uniform float uFadeNear;
  uniform float uFadeFar;
  uniform float uExposure;
  uniform float uSaturation;
  uniform float uGrain;
  uniform float uFrame;
  uniform float uNoir;
  uniform vec3 uShadowTint;
  uniform vec3 uLightTint;
  uniform sampler2D tDof;
  uniform float uDof;
  uniform float uContrast;
  uniform float uPivot;
  uniform float uLift;
  uniform float uVignette;
  uniform float uSharpen;
  uniform float uLocal;
  uniform float uScale;
  varying vec2 vUv;

  float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

  vec3 neutralTonemap(vec3 color) {
    const float startCompression = 0.8 - 0.04;
    const float desaturation = 0.15;
    float x = min(color.r, min(color.g, color.b));
    float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
    color -= offset;
    float peak = max(color.r, max(color.g, color.b));
    if (peak < startCompression) return color;
    float d = 1.0 - startCompression;
    float newPeak = 1.0 - d * d / (peak + d - startCompression);
    color *= newPeak / peak;
    float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
    return mix(color, vec3(newPeak), g);
  }

  vec3 linearToSRGB(vec3 c) {
    c = max(c, vec3(0.0));
    return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
  }

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  // 1 / расстояние до камеры: для плоскостей меняется по экрану линейно
  float invDepth(vec2 uv) {
    float d = texture2D(tDepth, uv).x;
    float viewZ = (uNear * uFar) / ((uFar - uNear) * d - uFar);
    return -1.0 / viewZ;
  }

  // --- гамма 'filmic' ---------------------------------------------------------
#ifdef FILMIC
  // кривая ACES (подгонка Стивена Хилла): плёночное плечо в светах, плотные тени
  vec3 aces(vec3 c) {
    c *= 1.0 / 0.6;
    const mat3 inM = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
    const mat3 outM = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
    c = inM * c;
    vec3 a = c * (c + 0.0245786) - 0.000090537;
    vec3 b = c * (0.983729 * c + 0.4329510) + 0.238081;
    return clamp(outM * (a / b), 0.0, 1.0);
  }

  // яркость «на глаз» для сравнения соседних точек HDR-буфера
  float seen(vec3 c) {
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722)) * uExposure;
    return sqrt(max(l, 0.0) / (0.35 + max(l, 0.0)));
  }

  vec3 filmic() {
    vec3 c0 = texture2D(tColor, vUv).rgb;
    float l0 = seen(c0);
    vec3 hdr = c0;
    float detail = 0.0;
    float amp = 0.0;
  #ifdef FINE
    vec3 cNW = texture2D(tColor, vUv + uTexel * vec2(-1.0, 1.0)).rgb;
    vec3 cNE = texture2D(tColor, vUv + uTexel * vec2(1.0, 1.0)).rgb;
    vec3 cSW = texture2D(tColor, vUv + uTexel * vec2(-1.0, -1.0)).rgb;
    vec3 cSE = texture2D(tColor, vUv + uTexel * vec2(1.0, -1.0)).rgb;
    float nw = seen(cNW), ne = seen(cNE), sw = seen(cSW), se = seen(cSE);
    float lo = min(l0, min(min(nw, ne), min(sw, se)));
    float hi = max(l0, max(max(nw, ne), max(sw, se)));
    float mean = (nw + ne + sw + se) * 0.25;
    if (hi - lo > max(0.09, hi * 0.22)) {
      // «лесенка» на листве, сетках и ярких линиях: сгладить вдоль края (идея FXAA)
      vec2 dir = vec2((sw + se) - (nw + ne), (nw + sw) - (ne + se));
      float k = max((nw + ne + sw + se) * 0.03, 0.008);
      float inv = 1.0 / (min(abs(dir.x), abs(dir.y)) + k);
      dir = clamp(dir * inv, -4.0, 4.0) * uTexel;
      vec3 a = texture2D(tColor, vUv - dir * 0.1667).rgb;
      vec3 b = texture2D(tColor, vUv + dir * 0.1667).rgb;
      float wa = 1.0 / (1.0 + seen(a) * 3.0), wb = 1.0 / (1.0 + seen(b) * 3.0);
      vec3 ab = (a * wa + b * wb) / (wa + wb);
      float lab = seen(ab);
      if (lab >= lo - 0.02 && lab <= hi + 0.02) {
        hdr = ab;
        l0 = lab;
      }
    }
    // резкость с оглядкой на контраст: у сильных краёв — слабее, ореолов нет
    amp = sqrt(clamp(min(lo, 1.0 - hi) / max(hi, 1e-3), 0.0, 1.0));
    detail = (l0 - mean) * amp * uSharpen;
    // местный контраст: крупнее фактуры, мельче игрока
    vec2 w = uTexel * 9.0 * uScale;
    float wide = (seen(texture2D(tColor, vUv + w * vec2(0.9, 0.4)).rgb) + seen(texture2D(tColor, vUv + w * vec2(-0.4, 0.9)).rgb) +
                  seen(texture2D(tColor, vUv + w * vec2(-0.9, -0.4)).rgb) + seen(texture2D(tColor, vUv + w * vec2(0.4, -0.9)).rgb)) * 0.25;
    detail += clamp(l0 - wide, -0.12, 0.12) * uLocal;
  #endif
    hdr *= uExposure;

    if (uDof > 0.0) {
      vec4 soft = texture2D(tDof, vUv);
      float m = soft.a * uDof;
      hdr = mix(hdr, soft.rgb * uExposure, m);
      detail *= 1.0 - m;
    }
    if (uBloom > 0.0) hdr += texture2D(tBloom, vUv).rgb * uBloom;

    vec3 c = linearToSRGB(aces(hdr));
    c *= 1.0 + detail / max(l0, 0.12);

    float l = luma(c);
    // S-кривая вокруг серого
    vec3 t = max(c + uLift, vec3(0.0));
    vec3 lowPart = uPivot * pow(t / uPivot, vec3(uContrast));
    vec3 highPart = 1.0 - (1.0 - uPivot) * pow(max((1.0 - t) / (1.0 - uPivot), vec3(0.0)), vec3(uContrast));
    vec3 curved = mix(lowPart, highPart, step(vec3(uPivot), t));
    // кнопка «нуар» выключена — гамма мягче и светлее
    c = mix(mix(c, curved, 0.35) * 1.06, curved, uNoir);
    l = luma(c);
    // насыщенность: блёклое — чуть сильнее, уже сочное — не трогаем
    float chroma = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
    c = mix(vec3(l), c, mix(uSaturation, 1.0, smoothstep(0.35, 0.8, chroma)));
    // синие тени, тёплый свет
    float dark = 1.0 - smoothstep(0.0, 0.42, l);
    float light = smoothstep(0.45, 0.95, l);
    c += uShadowTint * dark * smoothstep(0.0, 0.05, l) + uLightTint * light;
    // мягкая виньетка — умножением: угол темнеет, но не «заливается» тушью
    vec2 q = (vUv - 0.5) * vec2(1.0, 0.92);
    float v = smoothstep(0.12, 0.62, dot(q, q) * 1.65);
    c *= 1.0 - v * uVignette;
    float n = hash12(floor(gl_FragCoord.xy) + uFrame * 13.0) - 0.5;
    c += n * (uGrain + 0.004); // полшага 8 бит — чтобы ночное небо не шло полосами
    return clamp(c, 0.0, 1.0);
  }
#endif

  void main() {
#ifdef FILMIC
    gl_FragColor = vec4(filmic(), 1.0);
#else
    vec3 hdr = texture2D(tColor, vUv).rgb * uExposure * (1.0 - 0.18 * uNoir); // в нуаре чуть темнее — снег не слепит

    // свечение огней (render/bloom.ts): только то, что ярче порога, — окна, фонари, фары
    if (uDof > 0.0) {
      vec4 soft = texture2D(tDof, vUv);
      hdr = mix(hdr, soft.rgb * uExposure * (1.0 - 0.18 * uNoir), soft.a * uDof);
    }
    if (uBloom > 0.0) hdr += texture2D(tBloom, vUv).rgb * uBloom;
    vec3 c = linearToSRGB(neutralTonemap(hdr));
    float l = luma(c);

    // Нуар: цвет уходит, но красное и тёплые огни остаются — главные акценты кадра
    float red = smoothstep(0.1, 0.32, c.r - max(c.g, c.b));
    float warmLight = smoothstep(0.72, 0.95, max(c.r, max(c.g, c.b))) * step(c.b, c.r - 0.08);
    float keep = max(red, warmLight);
    float sat = mix(uSaturation, mix(0.22, 1.1, keep), uNoir); // нуар: почти ч/б, живут только красное и тёплые огни
    c = clamp(mix(vec3(l), c, sat), 0.0, 1.0);
    // глубокий контраст (S-кривая): тени гуще, свет чище
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.5 * uNoir);
    // холодные тени, тёплый свет
    l = luma(c);
    c += mix(uShadowTint, uLightTint, smoothstep(0.15, 0.85, l)) * uNoir;
    // виньетка — края кадра уходят в тушь
    vec2 q = vUv - 0.5;
    float v = smoothstep(0.3, 1.05, length(q * vec2(1.0, 0.9)) * 1.4142);
    c = mix(c, vec3(0.07, 0.06, 0.06), v * 0.6 * uNoir); // виньетка

    if (uLines > 0.01) { // контур выключен — глубину не читаем вовсе (дешевле на телефоне)
      vec2 o = uTexel * uThickness;
      float wc = invDepth(vUv);
      float lap = (invDepth(vUv - vec2(o.x, 0.0)) + invDepth(vUv + vec2(o.x, 0.0)) +
                   invDepth(vUv - vec2(0.0, o.y)) + invDepth(vUv + vec2(0.0, o.y)) - 4.0 * wc) / wc;
      float silhouette = smoothstep(0.015, 0.06, -lap);
      float crease = smoothstep(0.03, 0.12, lap) * 0.45;
      float fade = mix(1.0, 0.35, smoothstep(uFadeNear, uFadeFar, 1.0 / wc));
      float edge = max(silhouette, crease) * fade * uLines;
      c = mix(c, uInk, edge * 0.72);
    }

    float n = hash12(floor(gl_FragCoord.xy) + uFrame * 13.0) - 0.5;
    c += n * (uGrain + 0.028 * uNoir);
    gl_FragColor = vec4(c, 1.0);
#endif
  }
`,gS=new J(-.012,-.012,.035),_S=new J(.055,.03,-.02),vS=class{material;scene=new Nt;camera=new R;target=0;value=0;noirTarget=1;noirValue=1;constructor(){let e=new f;e.setAttribute(`position`,new U(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.material=new at({vertexShader:mS,fragmentShader:hS,depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:null},tDepth:{value:null},tBloom:{value:null},uBloom:{value:0},uTexel:{value:new z(1,1)},uNear:{value:.5},uFar:{value:400},uThickness:{value:1},uLines:{value:1},uInk:{value:pS(`#2b2f3b`)},uFadeNear:{value:25},uFadeFar:{value:120},uExposure:{value:1},uSaturation:{value:1.1},uGrain:{value:.012},uFrame:{value:0},uNoir:{value:1},uShadowTint:{value:gS.clone()},uLightTint:{value:_S.clone()},tDof:{value:null},uDof:{value:0},uContrast:{value:1},uPivot:{value:.4},uLift:{value:0},uVignette:{value:.3},uSharpen:{value:0},uLocal:{value:0},uScale:{value:1}}});let t=new V(e,this.material);t.frustumCulled=!1,this.scene.add(t),this.define(),this.setGrade(ix.night)}get needsDepth(){return this.mode===`noir`&&this.value>.01}get linesEnabled(){return this.target>.5}setLines(e){this.target=+!!e}get noirEnabled(){return this.noirTarget>.5}setNoir(e){this.noirTarget=+!!e}mode=`noir`;fine=!0;setMode(e){e!==this.mode&&(this.mode=e,this.define())}setFine(e){e!==this.fine&&(this.fine=e,this.define())}define(){let e={};this.mode===`filmic`&&(e.FILMIC=``),this.fine&&(e.FINE=``),this.material.defines=e,this.material.needsUpdate=!0}exposure=1;setTrim(e){this.material.uniforms.uExposure.value=this.exposure*e}setGrade(e){let t=this.material.uniforms;this.exposure=t.uExposure.value=e.exposure,t.uSaturation.value=e.saturation,t.uGrain.value=e.grain;let n=this.mode===`filmic`;t.uShadowTint.value.copy(gS),t.uLightTint.value.copy(_S),n&&(t.uShadowTint.value.fromArray(e.shadowTint),t.uLightTint.value.fromArray(e.lightTint),t.uContrast.value=e.contrast,t.uPivot.value=e.pivot,t.uLift.value=e.lift,t.uVignette.value=e.vignette,t.uSharpen.value=e.sharpen,t.uLocal.value=e.local)}setDof(e){let t=this.material.uniforms;t.tDof.value=e,t.uDof.value=+!!e}setInk(e,t,n){let r=this.material.uniforms;r.uInk.value.copy(pS(e)),r.uFadeNear.value=t,r.uFadeFar.value=n}setSize(e,t,n){let r=this.material.uniforms;r.uTexel.value.set(1/e,1/t),r.uThickness.value=Math.max(1.1,n*.8),r.uScale.value=Math.max(.6,t/900)}update(e,t,n){this.value+=(this.target-this.value)*Math.min(1,e*6);let r=this.material.uniforms;r.uLines.value=this.value,this.noirValue+=(this.noirTarget-this.noirValue)*Math.min(1,e*4),r.uNoir.value=this.noirValue,r.uNear.value=n.near,r.uFar.value=n.far,r.uFrame.value=Math.floor(t*12)%1e3}setBloom(e,t){let n=this.material.uniforms;n.tBloom.value=e,n.uBloom.value=e?t:0}render(e,t,n){let r=this.material.uniforms;r.tColor.value=t,r.tDepth.value=n,e.setRenderTarget(null),e.render(this.scene,this.camera)}},yS=.06,bS=class{canvas;renderer;ink=new vS;bloom;reflection=new rl;dof={focus:10,strength:0};glass=null;hold=!1;fresh=!1;dofPass;city=ix;night=-1;hdr;bloomStrength=.1;target;tier;pixelRatio=1;space={width:1,height:1,dpr:1};frames=0;msaaAllowed=!0;constructor(e,t){this.canvas=e,this.tier=t,this.renderer=new Ka({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:`high-performance`}),this.renderer.toneMapping=0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1;let n=this.renderer.extensions,r=n.has(`EXT_color_buffer_half_float`)||n.has(`EXT_color_buffer_float`);this.hdr=r,this.target=new re(1,1,{type:r?Lt:Ie,samples:t.msaa,depthBuffer:!0}),this.target.depthTexture=new Ot(1,1,Jt),r||(this.target.texture.colorSpace=zt),this.bloom=new sS(r),this.dofPass=new fS(r),this.applyTier()}get quality(){return this.tier}get sceneSize(){return{width:this.target.width,height:this.target.height}}get msaa(){return this.msaaAllowed?this.tier.msaa:0}disableMsaa(){this.msaaAllowed=!1,this.setQuality(this.tier)}setCityGrade(e){this.city=e,this.ink.setMode(e.mode),this.night=-1,this.setNight(0)}setNight(e){if(e===this.night)return;this.night=e;let t=lx(this.city.day,this.city.night,e);this.ink.setGrade(t),this.bloomStrength=t.bloom,this.bloom.setSpread(t.bloomSpread),this.bloom.setThreshold(this.hdr?t.bloomThreshold:.92,this.hdr?.6:.08)}applyTier(){this.reflection.setQuality(this.tier.reflectionHeight,this.tier.reflectionEvery),this.dofPass.setSamples(this.tier.dofSamples),this.ink.setFine(this.tier.fine),this.glass?.setTier(this.tier.name===`minimal`?`lite`:`full`),this.bloom.setLevels(this.tier.msaa>=4?4:3)}setQuality(e){this.tier=e,this.applyTier();let t=this.msaa;t!==this.target.samples&&(this.target.samples=t,this.target.dispose()),this.fit()}resize(e,t,n){this.space={width:Math.max(1,e),height:Math.max(1,t),dpr:n},this.fit()}repaint(){this.fresh=!1}fit(){let{width:e,height:t,dpr:n}=this.space;this.pixelRatio=Math.min(n||1,this.tier.maxPixelRatio),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(e,t,!1);let r=this.pixelRatio*this.tier.renderScale,i=r*vx(e*r,t*r,this.tier.maxMegapixels),a=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(t*i));this.target.setSize(a,o),this.bloom.setSize(a,o),this.dofPass.setSize(a,o),this.ink.setSize(a,o,i),this.glass?.setSize(e,t,this.pixelRatio),this.fresh=!1}render(e,t){if(this.hold&&this.fresh){this.glass?.layer.dirty&&this.finish();return}if(this.frames++,this.reflection.enabled){let n=this.renderer.shadowMap;n.autoUpdate=!1,this.reflection.render(this.renderer,e,t),n.autoUpdate=!0}this.ink.setTrim(1+(Fc.exposure-1)*Math.max(0,this.night));let n=this.dof.strength>.01&&this.tier.dofSamples>0;this.target.resolveDepthBuffer=n||this.ink.needsDepth,this.renderer.setRenderTarget(this.target),this.renderer.render(e,t),n?(this.dofPass.render(this.renderer,this.target.texture,this.target.depthTexture,t,Fc.near||this.dof.focus,Fc.far||this.dof.focus,this.dof.strength),this.ink.setDof(this.dofPass.texture)):(this.dofPass.release(),this.ink.setDof(null)),this.bloom.enabled&&this.bloomStrength>yS?(this.bloom.setExposure(this.ink.material.uniforms.uExposure.value),this.bloom.render(this.renderer,this.target.texture,this.target.width,this.target.height),this.ink.setBloom(this.bloom.texture,this.bloomStrength)):this.ink.setBloom(null,0),this.finish(),this.fresh=!0}finish(){let e=this.ink.material.uniforms;e.tColor.value=this.target.texture,e.tDepth.value=this.target.depthTexture,this.glass?.capture(this.renderer,this.ink.material),this.ink.render(this.renderer,this.target.texture,this.target.depthTexture),this.glass?.draw(this.renderer,this.target.texture,e.uExposure.value)}},xS=`
  attribute float aSize;
  attribute float aAlpha;
  attribute float aTone;
  uniform float uScale;
  uniform vec3 uLight;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vAlpha = aAlpha;
    vColor = uLight * aTone;
    gl_PointSize = aSize * uScale / max(-mv.z, 0.5);
    gl_Position = projectionMatrix * mv;
  }
`,SS=`
  precision mediump float;
  varying float vAlpha;
  varying vec3 vColor;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec2 q = gl_PointCoord - 0.5;
    float r = length(q) * 2.0;
    // мягкий клуб с рваным краем
    float edge = 0.75 + 0.25 * hash(floor(gl_PointCoord * 6.0));
    float a = smoothstep(1.0, 0.1, r / edge) * vAlpha;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor * a, a);
  }
`,CS={snow:{life:.75,size0:.07,size1:.16,alpha:.85,gravity:5.5,drag:2.2,tone:1},breath:{life:1.5,size0:.08,size1:.42,alpha:.2,gravity:-.12,drag:1.6,tone:1},dust:{life:.6,size0:.08,size1:.3,alpha:.3,gravity:.6,drag:3,tone:.55}},wS=class e{points;n;pos;vel;age;kind;size;alpha;tone;material;next=0;live=0;static KINDS=[`snow`,`breath`,`dust`];constructor(e,t=700){this.n=t,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.age=new Float32Array(t).fill(1e9),this.kind=new Uint8Array(t),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.tone=new Float32Array(t).fill(1);let n=new f;n.setAttribute(`position`,new U(this.pos,3)),n.setAttribute(`aSize`,new U(this.size,1)),n.setAttribute(`aAlpha`,new U(this.alpha,1)),n.setAttribute(`aTone`,new U(this.tone,1)),this.material=new at({vertexShader:xS,fragmentShader:SS,uniforms:{uScale:{value:600},uLight:{value:new L(.9,.92,.95)}},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}),this.points=new vt(n,this.material),this.points.frustumCulled=!1,this.points.renderOrder=4,e.add(this.points)}setViewport(e,t){this.material.uniforms.uScale.value=e/(2*Math.tan(t*Math.PI/360))}setNight(e){this.material.uniforms.uLight.value.setRGB(.9,.92,.95).multiplyScalar(1-e*.62)}emit(t,n,r,i,a,o,s,c,l){let u=e.KINDS.indexOf(t),d=CS[t];for(let e=0;e<c;e++){let e=this.next;this.next=(this.next+1)%this.n,this.pos[e*3]=n+(Math.random()-.5)*.08,this.pos[e*3+1]=r,this.pos[e*3+2]=i+(Math.random()-.5)*.08,this.vel[e*3]=a+(Math.random()-.5)*2*l,this.vel[e*3+1]=o+Math.random()*l,this.vel[e*3+2]=s+(Math.random()-.5)*2*l,this.age[e]=-Math.random()*.04,this.kind[e]=u,this.tone[e]=d.tone*(.85+Math.random()*.3)}this.live=this.n}update(t){if(this.live===0)return;let n=0;for(let r=0;r<this.n;r++){let i=CS[e.KINDS[this.kind[r]]],a=this.age[r]+=t;if(a>=i.life){this.size[r]!==0&&(this.size[r]=0,this.alpha[r]=0);continue}if(n++,a<0)continue;let o=r*3,s=Math.exp(-i.drag*t);this.vel[o]*=s,this.vel[o+2]*=s,this.vel[o+1]=this.vel[o+1]*s-i.gravity*t,this.pos[o]+=this.vel[o]*t,this.pos[o+1]=Math.max(.03,this.pos[o+1]+this.vel[o+1]*t),this.pos[o+2]+=this.vel[o+2]*t;let c=a/i.life;this.size[r]=i.size0+(i.size1-i.size0)*Math.sqrt(c),this.alpha[r]=i.alpha*(1-c)*(1-c)*Math.min(1,a*20)}this.live=n;let r=this.points.geometry;r.getAttribute(`position`).needsUpdate=!0,r.getAttribute(`aSize`).needsUpdate=!0,r.getAttribute(`aAlpha`).needsUpdate=!0,r.getAttribute(`aTone`).needsUpdate=!0}},TS={shot:6,pass:6,touch:6,chip:4,sole:4,bounce:6,board:4,fence:5,post:4,net:3,step:8,tack:4,snow:12,skid:3,splash:5,squeak:4,slide:3,bump:4,bodywall:3,fall:4,glove:3,breath:4,grunt:3,calla:2,callb:3,shout:3,ooh:4,cheer:4,claps:3,murmur:3,whistle:4,city:1,cityw:1,cityny:1,leaves:3,drip:6,car:2,cardoor:2,carshut:2,carstop:1,dog:3,wind:2,crow:2,siren:2,horn:3,yard:1},ES={city:{pad:.25,length:16},cityw:{pad:.25,length:14},cityny:{pad:.25,length:18}},DS=`pass.shot.touch.bounce.board.whistle.step.snow.tack.chip.sole.post.net.fence.glove.yard.bump.fall.bodywall.slide.skid.splash.cheer.ooh.city.cityw.cityny.calla.callb.shout.grunt.claps.breath.squeak.drip.murmur.leaves.wind.car.cardoor.carshut.carstop.horn.siren.crow.dog`.split(`.`),OS=4,kS=25e3,AS=[3e3,1e4,3e4,6e4],jS=class{clips=new Map;ctx=null;onKind=()=>{};queue=[];missed=[];running=0;tries=0;timer;broken=0;asked=new Set;wanted=0;loaded=0;total=Object.values(TS).reduce((e,t)=>e+t,0);base;constructor(e){this.base=e}get failed(){return this.missed.length+this.broken}get(e){return this.clips.get(e)}load(e,t,n){this.ctx?(this.ctx=e,this.retry()):(this.ctx=e,this.onKind=t,this.want(n??Object.keys(TS)))}want(e){if(!this.ctx)return;let t=e=>(DS.indexOf(e)+1||99)-1;for(let n of[...e].sort((e,n)=>t(e)-t(n)))if(!this.asked.has(n)){this.asked.add(n);for(let e=0;e<TS[n];e++)this.add({key:n,index:e,url:`${this.base}sfx/${n}${e+1}.mp3`})}this.pump()}wantVoices(e){if(this.ctx){for(let t of e)this.asked.has(t)||(this.asked.add(t),this.add({key:t,index:0,url:`${this.base}voices/${t}.mp3`}));this.pump()}}early=new Map;async ahead(e){for(let t of e)for(let e=1;e<=TS[t];e++){let n=`${this.base}sfx/${t}${e}.mp3`;if(!(this.ctx||this.early.has(n)))try{let e=await fetch(n,{priority:`low`});e.ok&&this.early.set(n,await e.arrayBuffer())}catch{return}}}add(e){this.queue.push(e),this.wanted++}retry(){this.ctx&&this.missed.length&&(clearTimeout(this.timer),this.timer=void 0,this.queue.push(...this.missed.splice(0)),this.pump())}pump(){for(;this.running<OS&&this.queue.length;)this.running++,this.work()}async work(){for(let e=this.queue.shift();e;e=this.queue.shift())await this.fetchOne(e)===`offline`&&this.missed.push(e,...this.queue.splice(0)),await new Promise(e=>setTimeout(e,8));this.running--,this.running||!this.missed.length||this.timer!==void 0||this.tries>=AS.length||(this.timer=setTimeout(()=>this.retry(),AS[this.tries++]))}async fetchOne({key:e,index:t,url:n}){let r=this.early.get(n);if(this.early.delete(n),!r){let e=await this.download(n);if(typeof e==`string`)return e;r=e}try{let n=await MS(this.ctx,r),i=e,a=this.clips.get(e)??[];return a.push({buffer:n,index:t,offset:ES[i]?0:Td(n.getChannelData(0),n.sampleRate)}),this.clips.set(e,a),this.loaded++,this.tries=0,a.length===1&&this.onKind(i),`ok`}catch{return this.broken++,`broken`}}async download(e){let t=typeof AbortController>`u`?null:new AbortController,n=setTimeout(()=>t?.abort(),kS);try{let n=await fetch(e,t?{signal:t.signal}:void 0);return n.ok?await n.arrayBuffer():n.status>=500||n.status===429||n.status===408?`offline`:(this.broken++,`broken`)}catch{return`offline`}finally{clearTimeout(n)}}};function MS(e,t){return new Promise((n,r)=>{e.decodeAudioData(t,n,r)?.catch(r)})}var NS={},PS=class{shelf;rnd;last=-1e9;lastLine=null;lastTake=``;constructor(e=NS,t=Math.random){this.shelf=e,this.rnd=t}files(e){let t=[];for(let[n,r]of Object.entries(this.shelf[e]??{}))for(let[i,a]of Object.entries(r))for(let r=1;r<=a;r++)t.push(`${e}/${n}_${i}${r}`);return t}pick(e,t,n,r,i){if(i>=this.last&&i-this.last<4)return null;let a=this.shelf[r]??{},o=Object.keys(a);if(o.length){let t=o[e%o.length],s=a[t],c=n.filter(e=>s[e]&&e!==this.lastLine);if(!c.length)return null;let l=c[Math.min(c.length-1,Math.floor(this.rnd()*c.length))],u=``;for(let e=0;e<4&&(!u||u===this.lastTake);e++)u=`${r}/${t}_${l}${1+Math.floor(this.rnd()*s[l]*.999)}`;return this.last=i,this.lastLine=l,this.lastTake=u,{file:u}}return n.some(e=>e===`give`||e===`here`||e===`pass`||e===`goal`)?(this.last=i,{wordless:n[0]===`goal`?`shout`:t===0?`calla`:`callb`}):null}},FS=[`world`,`players`,`ball`,`crowd`,`music`],IS={on:!0,world:80,players:80,ball:80,crowd:80,music:80},LS={world:`Окружение`,players:`Футболисты`,ball:`Мяч`,crowd:`Зрители`,music:`Музыка`},RS=`sf.sound.v2`,zS=`sf.sound.v1`,BS=`sf.sound.silent`,VS=(e,t)=>typeof e==`number`&&Number.isFinite(e)?Math.round(Math.min(100,Math.max(0,e))):t;function HS(e,t=IS){let n=typeof e==`object`&&e?e:{};return{on:typeof n.on==`boolean`?n.on:t.on,world:VS(n.world,t.world),players:VS(n.players,t.players),ball:VS(n.ball,t.ball),crowd:VS(n.crowd,t.crowd),music:VS(n.music,t.music)}}var US=e=>(Math.max(0,Math.min(100,e))/80)**2,WS=()=>ao(RS,e=>e===void 0?{...IS,on:ao(zS,e=>e!==`0`)}:HS(e)),GS=e=>oo(RS,e),KS=()=>ao(BS,e=>e!==`0`),qS=()=>typeof navigator<`u`&&`audioSession`in navigator,JS=e=>oo(BS,e?`1`:`0`),YS={menu:{file:`music/menu.mp3`,from:28.7257,to:70.4648,level:1,rise:.5},moscow:{file:`music/moscow.mp3`,from:5.3391,to:47.9295,level:.5,rise:3,fall:3,rate:24e3}},XS={moscow:`moscow`,"moscow-winter":`moscow`},ZS=class{url;rate;onReady;file=null;busy=!1;tries=0;timer;constructor(e,t,n){this.url=e,this.rate=t,this.onReady=n}async fetch(){if(this.file)return!0;if(this.busy)return!1;this.busy=!0,clearTimeout(this.timer);try{let e=await fetch(this.url,{priority:`low`});e.ok?this.file=await e.arrayBuffer():e.status<500&&(this.tries=AS.length)}catch{}return this.busy=!1,this.file?(this.onReady(),!0):(this.tries<AS.length&&(this.timer=setTimeout(()=>void this.fetch(),AS[this.tries++])),!1)}async decode(e){if(!this.file)return this.fetch(),null;if(this.busy)return null;this.busy=!0;let t=null;try{t=await MS(this.rate?new OfflineAudioContext(1,1,this.rate):e,this.file.slice(0))}catch{this.file=null,this.tries=AS.length}return this.busy=!1,t}},QS=class{track;ctx=null;out=null;wanted=!1;file;voice=null;constructor(e,t){this.track=t,this.file=new ZS(e+t.file,t.rate,()=>void(this.wanted&&this.go()))}get playing(){return!!this.voice}attach(e,t){this.voice=null,this.ctx=e,this.out=t,this.go()}want(e){e!==this.wanted&&(this.wanted=e,e?this.go():this.leave())}fetch(){return this.file.fetch()}async go(){let{ctx:e}=this;if(!this.wanted||!e||this.voice)return;let t=await this.file.decode(e);t&&e===this.ctx&&this.wanted&&!this.voice?this.start(e,t):t&&this.wanted&&this.go()}start(e,t){let n=e.createBufferSource();n.buffer=t,n.loop=!0;let{from:r,to:i,level:a,rise:o}=this.track;n.loopStart=r,n.loopEnd=i;let s=e.createGain(),c=e.currentTime;s.gain.setValueAtTime(0,c),s.gain.linearRampToValueAtTime(a,c+o),n.connect(s).connect(this.out),n.start(),this.voice={src:n,gain:s}}leave(){if(!this.voice||!this.ctx)return;let{src:e,gain:t}=this.voice;this.voice=null;let n=this.ctx.currentTime;t.gain.cancelScheduledValues(n);let r=this.track.fall??1.1;t.gain.setTargetAtTime(0,n,r/4),e.onended=()=>{e.disconnect(),t.disconnect(),e.buffer=null},e.stop(n+r)}},$S={file:`music/car.mp3`,length:61.4,rate:24e3},eC=[620,9e3],tC=[1.3,2.8],nC=.8,rC=class{ctx=null;out=null;now=null;file;voice=null;busy=!1;constructor(e){this.file=new ZS(e+$S.file,$S.rate,()=>void this.go())}get playing(){return!!this.voice}get at(){return this.voice&&this.ctx?this.ctx.currentTime-this.voice.zero:null}attach(e,t){this.voice=null,this.ctx=e,this.out=t}fetch(){return this.file.fetch()}set(e,t){if(this.now=e,!e||!t)return this.stop();if(!this.voice)return void this.go();this.tune(this.voice,e,t,.06)}tune(e,t,n,r){let i=this.ctx.currentTime,a=Math.min(eC[0]*(eC[1]/eC[0])**gd(t.open,0,1),n.cutoff),o=Math.min(nC,n.gain*(tC[0]+(tC[1]-tC[0])*gd(t.open,0,1)));e.tone.frequency.setTargetAtTime(a,i,r),e.gain.gain.setTargetAtTime(o,i,r),e.side?.pan.setTargetAtTime(n.pan*.8,i,r)}async go(){let{ctx:e}=this;if(!e||!this.now||this.voice||this.busy||e.state!==`running`)return;this.busy=!0;let t=await this.file.decode(e);this.busy=!1;let{now:n}=this;if(!t||e!==this.ctx||!n||this.voice||n.at>t.duration-.2)return;let r=e.createBufferSource();r.buffer=t;let i=e.createBiquadFilter();i.type=`lowpass`,i.Q.value=.8,i.frequency.value=eC[0];let a=e.createGain();a.gain.value=0;let o=e.createStereoPanner?e.createStereoPanner():null;r.connect(i).connect(a),(o?a.connect(o):a).connect(this.out),r.start(e.currentTime,n.at);let s={src:r,tone:i,gain:a,side:o,zero:e.currentTime-n.at};this.voice=s,r.onended=()=>{this.voice===s&&(this.voice=null),r.disconnect(),i.disconnect(),a.disconnect(),o?.disconnect(),r.buffer=null}}stop(){if(!this.voice||!this.ctx)return;let{src:e,gain:t}=this.voice;this.voice=null;let n=this.ctx.currentTime;t.gain.cancelScheduledValues(n),t.gain.setTargetAtTime(0,n,.1),e.stop(n+.5)}},iC=1.2,aC=class{time=-1;still=0;nudged=!1;beat(e,t,n){return t===`running`?n===this.time?(this.still+=Math.min(e,.1),this.still<iC?`ok`:(this.still=0,this.nudged?`rebuild`:(this.nudged=!0,`nudge`))):(this.time=n,this.still=0,this.nudged=!1,`ok`):(this.still=0,this.time=n,`ok`)}reset(){this.time=-1,this.still=0,this.nudged=!1}},oC=24,sC={ball:9,feet:6,people:5,referee:3,crowd:4,world:5,music:0},cC={ball:{gain:1.5,echo:.42,group:`ball`},feet:{gain:.275,echo:.08,group:`players`},people:{gain:1.1,echo:.4,group:`players`},referee:{gain:.6,echo:.4,group:`world`},crowd:{gain:.5,echo:.4,group:`crowd`},world:{gain:1,echo:0,group:`world`},music:{gain:.6,echo:0,group:`music`}},lC=Object.keys(YS),uC=.08;function dC(e,t,n,r){e.cancelScheduledValues(n),e.setValueAtTime(e.value,n).linearRampToValueAtTime(t,n+r)}var fC=Object.keys(cC),pC=`pass.shot.touch.chip.sole.bounce.board.fence.post.net.glove.whistle.yard.bump.fall.bodywall.slide.skid.cheer.ooh.claps.murmur.calla.callb.shout.grunt.breath`.split(`.`),mC={moscow:{bed:`city`,level:.15,feet:[`step`,`tack`,`splash`,`squeak`],guest:[`car`,`carstop`,`cardoor`,`carshut`],rare:[{kind:`drip`,min:2,max:7,far:14,y:.2,gain:.1},{kind:`leaves`,min:12,max:30,far:22,y:6,gain:.3},{kind:`car`,min:24,max:60,far:45,y:1,gain:.32},{kind:`dog`,min:45,max:120,far:60,y:1,gain:.16,night:!0,dull:1800}]},"moscow-winter":{bed:`cityw`,level:.2,feet:[`snow`],guest:[`car`,`carstop`,`cardoor`,`carshut`],rare:[{kind:`wind`,min:12,max:30,far:24,y:8,gain:.34},{kind:`crow`,min:25,max:70,far:40,y:12,gain:.3},{kind:`dog`,min:60,max:150,far:60,y:1,gain:.12,night:!0,dull:1300}]},newyork:{bed:`cityny`,level:.17,feet:[`step`,`tack`,`splash`,`squeak`],rare:[{kind:`horn`,min:14,max:40,far:50,y:1,gain:.26,dull:1500},{kind:`siren`,min:40,max:110,far:70,y:1,gain:.3},{kind:`car`,min:10,max:26,far:35,y:1,gain:.36},{kind:`drip`,min:4,max:12,far:14,y:.2,gain:.08}]}},hC=[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`];function gC(e){try{let t=navigator;t.audioSession&&t.audioSession.type!==e&&(t.audioSession.type=e)}catch{}}var _C=class{state;loud=KS();listener={x:0,y:8,z:20};ahead={x:0,y:0,z:0};forward=null;ctx=null;master=null;buses={};muffles=[];reverb=null;bed=null;bank=new jS(`./audio/`);music={menu:new QS(`./audio/`,YS.menu),moscow:new QS(`./audio/`,YS.moscow)};radio=new rC(`./audio/`);song=!1;menu=null;picker=new vd;gate=new Sd;voices=new Cd(oC,sC);fans=new Ad;calls=new PS;heart=new aC;scene={place:`moscow`,ground:`wet`,crowd:1};night=1;slow=wd(1);slowK=1;rest;quiet=!1;dead=!1;due=new Float64Array(4);murmurAt=20;constructor(e){this.state=HS(e.mix),this.arm(),document.addEventListener(`visibilitychange`,()=>document.visibilityState===`hidden`?this.sleep():this.wake()),window.addEventListener(`pagehide`,()=>this.sleep()),window.addEventListener(`pageshow`,()=>this.wake()),window.addEventListener(`focus`,()=>this.wake()),window.addEventListener(`online`,()=>this.bank.retry()),this.resetAir(0)}get mix(){return this.state}get enabled(){return this.state.on}setMix(e){let t=HS({...this.state,...e},this.state),n=t.on!==this.state.on;if(Object.assign(this.state,t),GS(this.state),n&&this.power(),this.tune(),this.ctx)for(let e of fC)this.settle(e,1,0)}setEnabled(e){this.setMix({on:e})}get loudInSilent(){return this.loud}setLoudInSilent(e){this.loud=e,JS(e),this.state.on&&this.ctx&&this.claim()}setMenu(e){e!==this.menu&&(this.menu=e,this.tune())}async fetchMusic(){if(!this.state.on||!this.state.music)return;await this.music.menu.fetch();let e=XS[this.scene.place];e&&(await this.music[e].fetch(),await this.radio.fetch())}setRadio(e){let t=e&&!this.menu&&this.state.on&&this.state.music>0?e:null;this.radio.set(t,t&&xd(this.listener,this.forward,t)),this.radio.playing!==this.song&&(this.song=this.radio.playing,this.tune())}get songAt(){return this.radio.at}car(e,t){if(!this.ready(`car:${e}`,1))return;let[n,r]={drive:[`car`,1.5],stop:[`carstop`,1],open:[`cardoor`,1.2],shut:[`carshut`,1.6]}[e];this.play(n,{at:t,gain:r,bus:`world`,prio:3,spread:.02})}tune(){let e=this.menu===null||!this.state.on||!this.state.music?null:this.menu?`menu`:this.song?null:XS[this.scene.place];for(let t of lC)this.music[t].want(t===e)}get asleep(){return this.state.on&&this.ctx?.state!==`running`}preview(e){if(e===`music`||!this.ready(`preview`,.4))return;let t=.1;if(e===`ball`)this.play(`shot`,{gain:.45,bus:`ball`,prio:5,delay:t});else if(e===`players`){let e=this.scene.ground===`snow`?`snow`:`step`;this.play(e,{gain:.6,bus:`feet`,prio:5,pan:-.1,delay:t}),this.play(e,{gain:.6,bus:`feet`,prio:5,pan:.1,delay:.4})}else e===`crowd`?this.play(`claps`,{gain:.35,bus:`crowd`,prio:5,delay:t}):this.play(`whistle`,{gain:.4,bus:`referee`,prio:5,delay:t},1)}claim(){gC(this.loud?`playback`:`ambient`)}power(){let{on:e}=this.state;clearTimeout(this.rest),e&&(this.arm(),this.start()),this.master&&this.ctx&&(this.master.gain.setTargetAtTime(e?this.loudness:0,this.ctx.currentTime,.05),e||(this.rest=setTimeout(()=>{this.voices.each(e=>e.stop()),this.sleep(),gC(`auto`)},350)))}hush(e){e!==this.quiet&&(this.quiet=e,this.heart.reset(),this.master&&this.ctx&&this.state.on&&this.master.gain.setTargetAtTime(this.loudness,this.ctx.currentTime,e?.08:.25))}get loudness(){return this.quiet?.03:1}fetchAhead(){this.state.on&&!this.ctx&&this.bank.ahead(this.kinds())}arm(){for(let e of hC)window.addEventListener(e,this.unlock,!0)}unlock=()=>{this.start(),this.ctx?.state===`running`&&!this.dead&&this.disarm()};disarm(){for(let e of hC)window.removeEventListener(e,this.unlock,!0)}sleep(){this.ctx?.state===`running`&&this.ctx.suspend().catch(()=>{})}wake(){this.ctx&&this.state.on&&document.visibilityState!==`hidden`&&(this.ctx.state!==`running`&&(this.arm(),this.ctx.resume().catch(()=>{})),this.heart.reset(),this.bank.retry())}onState=()=>{this.ctx?.state===`running`&&(!this.state.on||document.visibilityState===`hidden`)?this.sleep():this.ctx?.state===`running`?this.disarm():this.state.on&&this.arm()};get stats(){let{loaded:e,failed:t,total:n,wanted:r}=this.bank;return{voices:this.voices.size,loaded:e,failed:t,total:n,wanted:r,state:this.ctx?.state??`none`,place:this.scene.place,bed:this.bed?.kind??null,music:lC.find(e=>this.music[e].playing)??(this.radio.playing?`car`:null)}}start(){if(!this.state.on)return;if(this.claim(),this.dead&&this.scrap(),!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;try{this.build(new e)}catch{return}let t=this.ctx,n=t.createBufferSource();n.buffer=t.createBuffer(1,1,t.sampleRate),n.connect(t.destination),n.start()}let e=this.ctx;e.state!==`running`&&e.resume().catch(()=>{}),this.bank.load(e,this.onKind,this.kinds()),this.bank.wantVoices(this.calls.files(this.lang))}scrap(){let e=this.ctx;this.dead=!1,this.voices.each(e=>e.stop()),this.voices.clear(),this.bed=null,this.reverb=null,this.muffles.length=0,this.ctx=null,this.heart.reset(),e&&(e.removeEventListener(`statechange`,this.onState),e.close().catch(()=>{}))}onKind=e=>{e===`yard`&&this.openYard(),e===mC[this.scene.place].bed&&this.startBed()};kinds(){let e=mC[this.scene.place];return[...new Set([...pC,...e.feet,e.bed,...e.rare.map(e=>e.kind),...e.guest??[]])]}get lang(){return this.scene.place===`newyork`?`en`:`ru`}setListener(e,t){this.listener.x=e.x,this.listener.y=e.y,this.listener.z=e.z,t?(this.ahead.x=t.x,this.ahead.y=t.y,this.ahead.z=t.z,this.forward=this.ahead):this.forward=null}setScene(e){let t=e.place!==this.scene.place;this.scene={...e},t&&this.tune(),this.ctx&&(this.bank.want(this.kinds()),this.bank.wantVoices(this.calls.files(this.lang)),t&&(this.resetAir(this.ctx.currentTime),this.startBed()))}setNight(e){this.night=e}setTimeScale(e){if(e=_d(e,1),e===this.slowK||e!==1&&Math.abs(e-this.slowK)<.02||(this.slowK=e,this.slow=wd(e),!this.ctx))return;let t=this.ctx.currentTime,n=Math.min(this.slow.cutoff,this.ctx.sampleRate*.45);for(let e of this.muffles)dC(e.frequency,n,t,.2);this.voices.each(e=>{let n=e;n.src.playbackRate.setTargetAtTime(n.rate*this.slow.rate,t,.08)})}update(e){let t=this.ctx;if(!t||!this.state.on)return;let n=this.heart.beat(e,t.state,t.currentTime);if(n!==`ok`&&this.revive(n===`rebuild`),t.state!==`running`)return;let r=t.currentTime,{rare:i}=mC[this.scene.place];for(let e=0;e<i.length;e++){if(r<this.due[e])continue;let t=i[e];if(this.due[e]=r+t.min+Math.random()*(t.max-t.min),t.night&&this.night<.4)continue;let n=Math.random()*Math.PI*2;this.play(t.kind,{at:{x:Math.cos(n)*t.far,y:t.y,z:Math.sin(n)*t.far},gain:t.gain*(.75+Math.random()*.5),bus:`world`,prio:0,spread:.08,cutoff:t.dull})}r<this.murmurAt||(this.murmurAt=r+35+Math.random()*45,this.scene.crowd>.3&&this.play(`murmur`,{at:Dd[Math.floor(Math.random()*Dd.length)],gain:.12,bus:`crowd`,prio:0,spread:.05}))}revive(e){let t=this.ctx;this.dead=e,this.arm(),e||t.suspend().then(()=>t.resume()).catch(()=>{})}resetAir(e){this.murmurAt=e+20;let{rare:t}=mC[this.scene.place];for(let n=0;n<t.length;n++)this.due[n]=e+1+t[n].min*(.3+Math.random()*.7)}kick(e,t,n){let r=Fd(t,n);if(r.gain<=0||!this.ready(`kick`,.05))return;let i=r.kind;this.play(i,{at:e,gain:r.gain,bus:`ball`,prio:5,rate:r.rate,spread:r.spread,cutoff:r.cutoff}),i===`shot`&&t>19&&Math.random()<.3&&this.play(`grunt`,{at:e,gain:.14,bus:`people`,prio:2,spread:.06,delay:.02})}ball(e,t,n,r=!1,i=!1){let a=yd(t,.8,15);if(a<=0||!this.ready(e,.045))return;let{ground:o}=this.scene,s={bounce:.55,board:.85,fence:.6,post:.8,net:.7}[e],c=e===`bounce`&&i,l=c?.3:e===`bounce`&&o===`rubber`?.75:1;this.play(e,{at:n,gain:s*(c?.6:1)*bd(a,.12),bus:`ball`,prio:e===`bounce`?3:4,rate:.96+.08*a,spread:.05,cutoff:(3200+15e3*Math.sqrt(a))*l}),e===`bounce`&&(c?this.play(`snow`,{at:n,gain:.35*bd(a),bus:`ball`,prio:1,spread:.1}):r&&this.splash(n,a,!0))}splash(e,t,n=!1){(n?this.ready(`splash`,.12):this.ready(`splash:foot`,.6))&&this.play(`splash`,{at:e,gain:.1+.3*gd(t,0,1),bus:n?`ball`:`feet`,prio:2,spread:.12,rate:1.05})}glove(e,t=.7){this.ready(`glove`,.1)&&this.play(`glove`,{at:e,gain:bd(t,.3),bus:`ball`,prio:5,spread:.05,cutoff:3500+14e3*gd(t,0,1)})}step(e){if(!this.ready(`step`,.02))return;let t={x:e.x,y:.05,z:e.z},n=e.foot?.03:-.03,r=e.ground===`snow`,i=e.gain*(.88+Math.random()*.24),a=e.gain>.6?2:0;e.scuff&&!r?this.play(`skid`,{at:t,gain:i*.9,bus:`feet`,prio:a,spread:.08}):this.play(r?`snow`:`step`,{at:t,gain:i*(r?.85:1),bus:`feet`,prio:a,rate:1+n/2,pan:n,spread:.06,cutoff:2600+6e3*gd(e.gain,0,1)}),e.ground===`puddle`?this.splash(t,.35*e.gain):e.ground===`wet`?this.play(`tack`,{at:t,gain:i*.4,bus:`feet`,prio:0,spread:.12,delay:.035}):e.ground===`rubber`&&e.scuff&&Math.random()<.3&&this.play(`squeak`,{at:t,gain:i*.35,bus:`feet`,prio:1,spread:.1})}slip(e,t=.5,n=!1){if(!this.ready(`slip`,.18))return;let r=this.scene.ground===`snow`;this.play(`skid`,{at:e,gain:.55+.4*t,bus:`feet`,prio:3,spread:.07,rate:r?1.3:.85}),r?this.play(`snow`,{at:e,gain:.6,bus:`feet`,prio:2,rate:.75,spread:.08}):n&&this.splash(e,.6)}slide(e,t=!1){this.ready(`slide`,.25)&&(this.play(`slide`,{at:e,gain:.9,bus:`feet`,prio:3,spread:.06}),this.scene.ground===`snow`?this.play(`snow`,{at:e,gain:.9,bus:`feet`,prio:2,rate:.7}):t&&this.splash(e,1))}bump(e,t=.5){this.ready(`bump`,.12)&&(this.play(`bump`,{at:e,gain:.75*bd(t*t,.12),bus:`people`,prio:3,spread:.07,cutoff:2500+9e3*gd(t,0,1)}),t>.6&&Math.random()<.4&&this.play(`grunt`,{at:e,gain:.2,bus:`people`,prio:2,spread:.07,delay:.03}))}wall(e,t=.5){this.ready(`wall`,.3)&&this.play(`bodywall`,{at:e,gain:.8*bd(t,.15),bus:`people`,prio:3,spread:.06})}fall(e,t=1,n=!1){this.ready(`fall`,.2)&&(this.play(`fall`,{at:e,gain:.7*gd(t,.2,1),bus:`people`,prio:3,spread:.06}),n&&this.splash(e,.8),Math.random()<.4*t&&this.play(`grunt`,{at:e,gain:.2,bus:`people`,prio:2,spread:.07,delay:.05}))}breath(e,t=.5){t>.45&&this.ready(`breath`,.9)&&this.play(`breath`,{at:e,gain:.05+.16*gd(t,0,1),bus:`people`,prio:0,rate:.95+.12*t,spread:.05})}call(e,t,n,r,i=0){if(!this.ready(`call`,.5))return;let a=this.calls.pick(e,t,n,this.lang,this.ctx.currentTime);a&&this.play(`file`in a?a.file:a.wordless,{at:r,gain:.34,bus:`people`,prio:2,spread:`file`in a?.01:.05,delay:i})}crowd(e,t=1){if(this.scene.crowd<=.02||!this.ready(`crowd`,.1))return;let n=this.fans.react(e,t,this.ctx.currentTime),r={ooh:.42,cheer:.24,claps:.28,murmur:.12};for(let e of n)this.play(e.sound,{at:Dd[e.seat],gain:r[e.sound]*e.gain*(.5+.5*gd(this.scene.crowd,0,1)),bus:`crowd`,prio:4,spread:.05,delay:e.delay})}whistle(e){if(!this.ready(`whistle`,.3))return;let t={x:-4,y:1.7,z:0},n=e===`start`?[[0,0,.45]]:e===`goal`?[[1,0,.42],[0,.3,.4]]:e===`foul`?[[2,0,.42]]:[[1,0,.42],[1,.38,.42],[0,.76,.45]];for(let[e,r,i]of n)this.play(`whistle`,{at:t,gain:i,bus:`referee`,prio:6,delay:r},e);this.duck(.6,.9)}goal(e){e?(this.crowd(`goal`,1),this.call(0,0,[`goal`],void 0,.5)):this.crowd(`goal`,.55),this.duck(.55,1.6)}ready(e,t){return!!this.ctx&&this.state.on&&this.ctx.state===`running`&&this.gate.pass(e,this.ctx.currentTime,t)}settle(e,t,n){if(!this.ctx)return;let r=this.ctx.currentTime,{gain:i,group:a}=cC[e],o=i*US(this.state[a]),s=this.buses[e].gain;dC(s,o*t,r,uC),n&&s.setValueAtTime(o*t,r+n).linearRampToValueAtTime(o,r+n+1.2)}duck(e,t){this.settle(`feet`,e,t),this.settle(`world`,e,t)}play(e,t,n){let r=this.ctx,i=this.bank.get(e);if(!r||!i?.length||!this.state.on||this.state[cC[t.bus].group]===0)return;let a=t.at?xd(this.listener,this.forward,t.at):{gain:.6,pan:0,cutoff:18e3},o=t.gain*a.gain;if(!(o>.002)||!this.voices.admit(t.bus,t.prio,o))return;let s=(n===void 0?void 0:i.find(e=>e.index===n))??i[this.picker.pick(e,i.length)],c=t.spread??0,l=gd(_d(t.rate,1),.25,4)*(1+(Math.random()*2-1)*c),u=r.createBufferSource();u.buffer=s.buffer,u.playbackRate.value=l*this.slow.rate;let d=r.createGain();d.gain.value=o*(.93+Math.random()*.14);let f=r.createBiquadFilter();f.type=`lowpass`,f.Q.value=.3,f.frequency.value=Math.max(60,Math.min(a.cutoff,_d(t.cutoff,2e4),r.sampleRate*.45)),u.connect(f).connect(d);let p=gd(_d(a.pan+(t.pan??0),0),-1,1),m=d;if(r.createStereoPanner){let e=r.createStereoPanner();e.pan.value=p,m=d.connect(e)}m.connect(this.buses[t.bus]);let h=r.currentTime+Math.max(0,_d(t.delay,0)),g={bus:t.bus,prio:t.prio,gain:o,start:h,src:u,rate:l,stop:()=>{let e=r.currentTime;d.gain.setTargetAtTime(0,e,.005);try{u.stop(e+.03)}catch{}}};u.onended=()=>{this.voices.remove(g),u.disconnect(),f.disconnect(),d.disconnect(),m!==d&&m.disconnect()},this.voices.add(g),u.start(h,s.offset)}build(e){this.ctx=e,e.addEventListener(`statechange`,this.onState);let t=e.createGain();t.gain.value=this.loudness,t.connect(e.destination),this.master=t;let n=e.createDynamicsCompressor();n.threshold.value=-7,n.knee.value=6,n.ratio.value=10,n.attack.value=.002,n.release.value=.12,n.connect(t);let r=t=>{let n=e.createBiquadFilter();return n.type=`lowpass`,n.Q.value=.3,n.frequency.value=Math.min(this.slow.cutoff,e.sampleRate*.45),n.connect(t),this.muffles.push(n),n},i=r(n),a=r(t);for(let n of fC){let r=e.createGain();r.gain.value=cC[n].gain*US(this.state[cC[n].group]),r.connect(n===`music`?t:n===`world`?a:i),this.buses[n]=r}this.reverb=e.createConvolver(),this.reverb.connect(i),this.openYard(),this.startBed(),this.resetAir(e.currentTime);for(let t of Object.values(this.music))t.attach(e,this.buses.music);this.radio.attach(e,this.buses.music)}openYard(){let e=this.bank.get(`yard`)?.[0];if(e&&this.reverb&&!this.reverb.buffer&&this.ctx){this.reverb.buffer=e.buffer;for(let e of fC){if(!cC[e].echo)continue;let t=this.ctx.createGain();t.gain.value=cC[e].echo,this.buses[e].connect(t).connect(this.reverb)}}}startBed(){let{bed:e,level:t}=mC[this.scene.place],n=this.bank.get(e)?.[0],r=ES[e];if(!this.ctx||this.bed?.kind===e)return;let i=this.ctx.currentTime;if(this.bed&&=(this.bed.gain.gain.setTargetAtTime(0,i,.5),this.bed.src.stop(i+3),null),!n||!r)return;let a=this.ctx.createBufferSource();a.buffer=n.buffer,a.loop=!0,a.loopStart=r.pad,a.loopEnd=r.pad+r.length;let o=this.ctx.createGain();o.gain.value=0,o.gain.setTargetAtTime(t,i,1.5),a.connect(o).connect(this.buses.world),a.start(0,r.pad+Math.random()*r.length*.9),this.bed={kind:e,src:a,gain:o}}},vC={uSnowCover:{value:0},uGrime:{value:0}};function yC(e,t){vC.uSnowCover.value=e,vC.uGrime.value=t}var bC=`
  varying vec3 vSfWorld;
  uniform float uSnowCover;
  uniform float uGrime;
  float sfHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float sfNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(sfHash(i), sfHash(i + vec2(1.0, 0.0)), f.x), mix(sfHash(i + vec2(0.0, 1.0)), sfHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
`,xC=new WeakSet;function SC(e){if(xC.has(e))return e;xC.add(e);let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uSnowCover=vC.uSnowCover,n.uniforms.uGrime=vC.uGrime,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSfWorld;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 sfW = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          sfW = instanceMatrix * sfW;
        #endif
        #ifdef USE_BATCHING
          sfW = batchingMatrix * sfW;
        #endif
        vSfWorld = (modelMatrix * sfW).xyz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>\n${bC}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 sfN = inverseTransformDirection(normal, viewMatrix);
          // снег на том, что смотрит вверх, — пятнами
          float patchy = sfNoise(vSfWorld.xz * 1.9) * 0.6 + sfNoise(vSfWorld.xz * 7.0) * 0.4;
          float snow = smoothstep(0.55, 0.85, sfN.y) * smoothstep(0.28, 0.5, patchy + 0.22 * uSnowCover) * uSnowCover;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.8, 0.83, 0.88), snow);
          roughnessFactor = mix(roughnessFactor, 0.6, snow);
          // низ стен: грязная сырая полоса с рваным краем
          float edge = 0.9 + 0.5 * sfNoise(vec2(vSfWorld.x + vSfWorld.z, 0.0) * 2.3);
          float grime = (1.0 - smoothstep(0.05, edge, vSfWorld.y)) * (1.0 - abs(sfN.y)) * uGrime;
          grime *= 0.65 + 0.35 * sfNoise(vec2(vSfWorld.x + vSfWorld.z, vSfWorld.y) * 4.0);
          diffuseColor.rgb *= 1.0 - 0.42 * grime;
          roughnessFactor = mix(roughnessFactor, 0.45, grime * 0.6); // мокрое блестит
        }`)};let n=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>`${n()}|sfweather`,e.needsUpdate=!0,e}var CC=(e,t=2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,wC=`<circle cx="12" cy="12" r="10.7"/><path d="M12 7.7l4.1 3-1.56 4.8H9.46L7.9 10.7z" fill="currentColor" stroke-width="1"/><path d="M12 7.7V1.6M16.1 10.7l5.9-1.9M14.54 15.5l3.7 5M9.46 15.5l-3.7 5M7.9 10.7L2 8.8"/>`,TC=`<path d="M1.6 5.4h4.6l.8 4.3 4.1 1.6c1.5.6 2.2 1.7 2.2 3.2v3H1.6z" fill="currentColor" stroke-width="1"/>`,$={pause:CC(`<path d="M7.3 5.4v13.2M16.7 5.4v13.2"/>`,3.9),play:`<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" aria-hidden="true"><path d="M2.6 1.7v20.6L22 12z"/></svg>`,close:CC(`<path d="M6 6l12 12M18 6L6 18"/>`,2.4),back:CC(`<path d="M15 4.5L7.5 12l7.5 7.5"/>`,2.7),next:CC(`<path d="M9 4.5l7.5 7.5L9 19.5"/>`,2.7),ball:CC(wC,1.7),shoot:CC(wC,1.9),pass:CC(`<path d="M1.8 12h19.8M12.6 2.6L22 12l-9.4 9.4"/>`,2.9),sprint:CC(`<path d="M2 2.8L11.2 12 2 21.2M12.8 2.8L22 12l-9.2 9.2"/>`,2.9),hand:CC(`<path d="M7 12V6.4M10.6 11V3.4M14.2 11V3.8M17.8 12V6.6"/><path d="M7 12v2.6L3.6 11.4M7 14.6c.3 4.4 2.5 6.9 5.6 6.9s5.2-2.4 5.2-6.3V12"/>`,2.6),kickOut:CC(`<g transform="rotate(-30 8 13) translate(0.2 4)">${TC}</g><circle cx="18.4" cy="5.6" r="4.2"/>`,2.2),toFeet:CC(`${TC}<circle cx="19.2" cy="14" r="3.4"/><path d="M1.6 21.8h20.8"/>`,2.2),shield:CC(`<path d="M12 2.2c2.8 1.8 5.8 2.7 8.9 2.8v7.2c0 5.2-3.4 8.2-8.9 10-5.5-1.8-8.9-4.8-8.9-10V5C6.2 4.9 9.2 4 12 2.2z"/>`,2.5),swap:CC(`<path d="M18 2.6l3.9 3.9L18 10.4"/><path d="M21.5 6.5H8.2A5.6 5.6 0 0 0 2.6 12"/><path d="M6 21.4l-3.9-3.9L6 13.6"/><path d="M2.5 17.5h13.3a5.6 5.6 0 0 0 5.6-5.5"/>`,2.1),restart:CC(`<path d="M3 13.2a9.2 9.2 0 1 0 5.3-8.4"/><path d="M12.3 1.3L7.6 4.9l3.6 4.7"/>`,2.2),control:CC(`<path d="M7.1 5.6c1.3 0 1.7.9 3 .9h3.8c1.3 0 1.7-.9 3-.9 2.2 0 3.4 1.3 4.2 4.1l1.3 5c.7 2.6 0 4-1.5 4-1.3 0-2.1-1-3.1-2.3-.8-1-1.5-1.3-2.6-1.3H8.8c-1.1 0-1.8.3-2.6 1.3-1 1.3-1.8 2.3-3.1 2.3-1.5 0-2.2-1.4-1.5-4l1.3-5c.8-2.8 2-4.1 4.2-4.1z"/><path d="M7.7 9v3.2M6.1 10.6h3.2" stroke-width="1.3"/><path d="M16.5 9.1h.01M16.5 12.1h.01M15 10.6h.01M18 10.6h.01" stroke-width="1.6"/>`,1.5),look:CC(`<path d="M2.8 4.5h7M15 4.5h6.2M1 12h16.5M3 19.5h4.6M12.8 19.5h8.4"/><circle cx="12.4" cy="4.5" r="2.3"/><circle cx="20" cy="12" r="2.3"/><circle cx="10.2" cy="19.5" r="2.3"/>`,1.7),camera:CC(`<path d="M3.6 6.6h3.3l1.7-2.7h6.8l1.7 2.7h3.3a1.9 1.9 0 0 1 1.9 1.9v9.4a1.9 1.9 0 0 1-1.9 1.9H3.6a1.9 1.9 0 0 1-1.9-1.9V8.5a1.9 1.9 0 0 1 1.9-1.9z"/><circle cx="12" cy="12.9" r="4"/>`,1.7),help:CC(`<path d="M7.7 8.3a4.4 4.4 0 1 1 6.4 3.9c-1.5.8-2.1 1.6-2.1 3.1M12 19.5h.01"/>`,2.4),info:CC(`<path d="M12 10.6v8.2M12 5.3h.01"/>`,2.8),orbit:CC(`<path d="M3 8.7C3 6.5 7 4.8 12 4.8s9 1.7 9 3.9-4 3.9-9 3.9"/><path d="M14.9 9.4L12 12.6l2.9 3.2"/><path d="M3 8.7v6.6c0 2.2 4 3.9 9 3.9s9-1.7 9-3.9V8.7"/>`,1.9),film:CC(`<rect x="2" y="4.4" width="20" height="15.2" rx="3.4"/><path d="M10 9v6l5-3z" fill="currentColor"/>`,1.9),move:CC(`<path d="M12 2.2v19.6M2.2 12h19.6M9 5.2l3-3 3 3M9 18.8l3 3 3-3M5.2 9l-3 3 3 3M18.8 9l3 3-3 3"/>`,1.9),wide:CC(`<path d="M14.5 3.5h6v6M9.5 20.5h-6v-6M20.5 3.5l-7 7M3.5 20.5l7-7"/>`,2.2),narrow:CC(`<path d="M19.5 10.5h-6v-6M4.5 13.5h6v6M13.5 10.5l7-7M10.5 13.5l-7 7"/>`,2.2),note:CC(`<path d="M9 18.2V5.4l11-2.2v12.6"/><circle cx="6.2" cy="18.2" r="2.8" fill="currentColor"/><circle cx="17.2" cy="15.8" r="2.8" fill="currentColor"/>`,2.1),noteOff:CC(`<path d="M9 18.2V10.2M9 5.6l11-2.4v9.6"/><circle cx="6.2" cy="18.2" r="2.8"/><path d="M2.8 3l18.4 18.4"/>`,2.1),mirror:CC(`<path d="M12 2.5v19" stroke-dasharray="2.4 3.2"/><path d="M8.6 6.5L2 17.5h6.6zM15.4 6.5L22 17.5h-6.6z"/>`,1.9),check:CC(`<path d="M3.5 12.8l5.5 5.5L20.5 6"/>`,2.7)};function EC(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r}function DC(e,t,n,r=``){let i=EC(`button`,t,r?`<span class="ic">${r}</span>`:``);i.type=`button`;let a=EC(`span`,`tx`);return a.textContent=e,i.append(a),ps(i,n),i}function OC(e){let t=EC(`div`,`g-score ${e}`,`<i class="dot red"></i><b>0</b><span>:</span><b>0</b><i class="dot white"></i><i class="bar"></i><time>3:00</time>`),n=[...t.querySelectorAll(`b`)],r=t.querySelector(`time`);return{el:t,score(e,t=!1){n.forEach((n,r)=>{let i=String(e[r]);n.textContent!==i&&(n.textContent=i,n.classList.remove(`pop`),t&&(n.offsetWidth,n.classList.add(`pop`)))})},time(e){r.textContent=e}}}function kC(e,t,n){let r=EC(`div`,`g-row`),i=EC(`div`,`g-label`);if(i.textContent=e,n){let e=EC(`small`);e.textContent=n,i.append(e)}return r.append(i,t),r}function AC(e,t,n,r=``){let i=EC(`div`,`g-seg ${r}`);i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,e);let a=t.map(e=>{let t=EC(`button`);return t.type=`button`,t.textContent=e.ru,t.dataset.id=e.id,ps(t,()=>n(e.id)),i.append(t),t});return{el:i,set(e){for(let t of a)t.setAttribute(`aria-pressed`,String(t.dataset.id===e))}}}function jC(e,t,n){let r=AC(e,t,n);return{el:kC(e,r.el),set:r.set}}function MC(e){let t=EC(`div`,`g-slider`,`<i class="fill"></i><i class="thumb"></i>`),n=EC(`output`,`g-value`);t.tabIndex=0,t.setAttribute(`role`,`slider`),t.setAttribute(`aria-label`,e.label),t.setAttribute(`aria-valuemin`,String(e.min)),t.setAttribute(`aria-valuemax`,String(e.max));let r=e.min,i=i=>{r=i,t.style.setProperty(`--v`,String((i-e.min)/(e.max-e.min))),t.setAttribute(`aria-valuenow`,String(i)),t.setAttribute(`aria-valuetext`,e.text(i)),n.textContent=e.text(i)},a=t=>{let n=Math.round((t-e.min)/e.step)*e.step+e.min,a=Math.min(e.max,Math.max(e.min,+n.toFixed(4)));a!==r&&(i(a),e.change(a))},o=null,s=0,c=1,l=t=>a(e.min+(t.clientX-s-14)/Math.max(1,c-28)*(e.max-e.min));t.addEventListener(`touchstart`,e=>e.preventDefault(),{passive:!1}),t.addEventListener(`pointerdown`,n=>{if(o!==null)return;o=n.pointerId;let r=t.getBoundingClientRect();s=r.left,c=r.width;try{t.setPointerCapture(n.pointerId)}catch{}e.hold?.(!0),l(n)}),t.addEventListener(`pointermove`,e=>e.pointerId===o&&l(e));let u=()=>{o!==null&&(o=null,e.hold?.(!1))};for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(e,e=>e.pointerId===o&&u());ls(u),t.addEventListener(`keydown`,t=>{let n=t.code===`ArrowRight`||t.code===`ArrowUp`?1:t.code===`ArrowLeft`||t.code===`ArrowDown`?-1:0;n&&(t.preventDefault(),a(r+n*e.step))});let d=EC(`div`,`g-slide`);return d.append(t,n),{el:kC(e.label,d),set:i}}function NC(e,t,n){let r=EC(`input`,`g-switch`);r.type=`checkbox`,r.setAttribute(`switch`,``),r.setAttribute(`role`,`switch`),r.setAttribute(`aria-label`,e),r.classList.toggle(`native`,`switch`in HTMLInputElement.prototype),r.addEventListener(`change`,()=>t(r.checked));let i=EC(`label`,`g-hit`);return i.append(r),{el:kC(e,i,n),set:e=>void(r.checked=e),disable:()=>void(r.disabled=!0)}}var PC=(e=document)=>!!(e.fullscreenEnabled||e.webkitFullscreenEnabled);function FC(e,t){return Math.min(t.w,t.h)>=700&&e.w*e.h<.45*t.w*t.h}function IC(e){return/iPhone/.test(e.agent)&&!e.standalone&&!e.framed}var LC=`Окно маленькое? Открой эту ссылку в Safari или Chrome — игра будет во весь экран.`,RC=`Во весь экран: «Поделиться» → «На экран „Домой“», потом открой игру с иконки.`;function zC(e){if(PC()||!navigator.maxTouchPoints)return null;if(FC(e,e.device))return LC;let t=!!navigator.standalone||matchMedia(`(display-mode: standalone), (display-mode: fullscreen)`).matches;return IC({agent:navigator.userAgent,standalone:t,framed:window.top!==window.self})?RC:null}async function BC(){let e=document,t=document.documentElement;try{e.fullscreenElement??e.webkitFullscreenElement?await(e.exitFullscreen?e.exitFullscreen():e.webkitExitFullscreen?.()):(await(t.requestFullscreen?t.requestFullscreen({navigationUI:`hide`}):t.webkitRequestFullscreen?.()),await window.screen.orientation?.lock?.(`landscape`))}catch{}}function VC(){let e=EC(`button`,`g-round g-wide`);e.type=`button`,e.hidden=!PC();let t=()=>{let t=document,n=!!(t.fullscreenElement??t.webkitFullscreenElement);e.innerHTML=n?$.narrow:$.wide,e.setAttribute(`aria-label`,n?`Обычный размер`:`На весь экран`)};for(let e of[`fullscreenchange`,`webkitfullscreenchange`])document.addEventListener(e,t);return ps(e,()=>void BC()),t(),e}function HC(e,t,n,r){let i=(t,r)=>{let i=EC(`section`,`g-card ${t}`);return i.setAttribute(`aria-label`,r),e.append(i),n.add({kind:`panel`,el:i,radius:Bx.card.radius,when:()=>i.classList.contains(`show`)}),i},a=(e,...t)=>{let r=EC(`div`,`g-two`);return r.classList.toggle(`one`,t.length===1),r.append(...t),t.forEach((t,r)=>n.button({kind:r?`ghost`:`silver`,el:t,radius:Bx.panel.pill,when:()=>e.classList.contains(`show`)})),r},o=i(`start`,`Начало игры`);o.innerHTML=`<h1>Двор на двор</h1><p>Трое на трое. Ты играешь за красных.</p>`;let s=o.querySelector(`p`),c=s.textContent;o.append(VC());let l=EC(`button`,`g-round g-tune`);l.type=`button`;let u=!1;l.addEventListener(`pointerdown`,()=>u=l.classList.contains(`wait`)),ps(l,()=>r.onMusic(u)),o.append(l);let d=jC(`Сложность`,Sn,e=>r.onLevel(e)),f=jC(`Двор`,t.map(e=>({id:e.id,ru:e.cityRu})),e=>r.onCity(e)),p=!0,m=!1,h=DC(`Играть`,`g-main`,()=>{if(p)return r.onPlay();m=!0,y()},$.play),g=DC(`Показать момент`,`g-ghost`,()=>r.onDemo()),_=1,v=h.querySelector(`.tx`),y=()=>{h.classList.toggle(`loading`,!p),h.style.setProperty(`--p`,String(_));let e=p?`Играть`:_>.96?`Почти готово…`:`${m?`Сейчас начнём`:`Двор грузится`}… ${Math.floor(_*100)} %`;v.textContent!==e&&(v.textContent=e),g.disabled=!p};o.append(d.el,f.el,a(o,h,g));let b=e=>{let t=EC(`h2`),n=EC(`div`,`g-final`,`<i class="dot red"></i><span></span><b>:</b><span></span><i class="dot white"></i>`),r=EC(`p`),i=n.querySelectorAll(`span`);return e.append(t,n,r),(n,a,o=``)=>{t.textContent=n,i.forEach((e,t)=>e.textContent=String(a[t])),r.textContent=o,r.hidden=!o,T(e)}},x=i(`half`,`Перерыв`),S=b(x);x.append(a(x,DC(`Второй тайм`,`g-main`,()=>r.onHalf(),$.play)));let C=i(`end`,`Конец матча`),w=b(C);C.append(a(C,DC(`Ещё раз`,`g-main`,()=>r.onAgain(),$.play),DC(`Настроить`,`g-ghost`,()=>T(o))));function T(e){for(let t of[o,x,C])t.classList.toggle(`show`,t===e);n.invalidate()}return{start:()=>T(o),resize:e=>void(s.textContent=zC(e)??c),loading(e){p=e===null,_=e??1,y(),p&&m&&(m=!1,r.onPlay())},half:e=>S(`Перерыв`,e),end(e){e[0]>e[1]?w(`Победа!`,e,`Двор ваш — соперник просит ещё матч.`):e[0]<e[1]?w(`Хорошая игра!`,e,`Чуть-чуть не хватило. Отыграемся?`):w(`Ничья`,e,`Никто не уступил. Решим в новом матче?`)},hide:()=>T(null),get startOpen(){return o.classList.contains(`show`)},waiting(e){l.classList.toggle(`wait`,e)},get open(){return[o,x,C].some(e=>e.classList.contains(`show`))},state(e,t,n){l.getAttribute(`aria-pressed`)!==String(n)&&(l.innerHTML=n?$.note:$.noteOff,l.classList.toggle(`off`,!n),l.setAttribute(`aria-pressed`,String(n)),l.setAttribute(`aria-label`,n?`Выключить музыку`:`Включить музыку`),e&&d.set(e),f.set(t))}}}function UC(e,t,n=t.length,r=8){for(let i=0;i<n;i++){let n=t[i];if(Math.hypot(n.x-e.x,n.y-e.y)<e.r+r)return!0}return!1}var WC=class{hold;thin=!1;wait=0;constructor(e=.45){this.hold=e}update(e,t){t?this.wait=this.hold:this.wait-=e;let n=t||this.thin&&this.wait>0;return n!==this.thin&&(this.thin=n,!0)}},GC=class{after;fade;quiet=0;fingers=0;level=1;constructor(e,t){this.after=e,this.fade=t}touch(){this.fingers++,this.wake()}lift(){this.fingers=Math.max(0,this.fingers-1),this.quiet=0}wake(){this.quiet=0,this.level=1}reset(){this.fingers=0,this.wake()}get idle(){return this.quiet>this.after}update(e,t=!1){return e>0?t||this.fingers>0?(this.quiet=0,this.level=1,1):(this.quiet+=e,this.level=Math.min(1,Math.max(0,1-(this.quiet-this.after)/this.fade)),this.level):this.level}},KC=[`stick`,`main`,`second`,`sprint`],qC={transparency:{min:0,max:.8,step:.05},size:{min:.8,max:1.35,step:.05},sensitivity:{min:.6,max:1.6,step:.1},aimHelp:{min:0,max:1,step:.05}},JC={transparency:.3,size:1,sensitivity:1,aimHelp:1,pass:`power`,vibration:!0,mirror:!1,spots:{}},YC=`sf.controls.v1`,XC=(e,t,n)=>typeof e==`number`&&Number.isFinite(e)?Math.min(t.max,Math.max(t.min,e)):n,ZC=(e,t)=>typeof e==`boolean`?e:t;function QC(e){let t=e&&typeof e==`object`?e:{},n=JC,r={},i=t.spots&&typeof t.spots==`object`?t.spots:{};for(let e of KC){let t=i[e];if(!t||typeof t!=`object`)continue;let{x:n,y:a}=t;typeof n==`number`&&typeof a==`number`&&Number.isFinite(n)&&Number.isFinite(a)&&(r[e]={x:Math.min(1,Math.max(0,n)),y:Math.min(1,Math.max(0,a))})}return{transparency:XC(t.transparency,qC.transparency,n.transparency),size:XC(t.size,qC.size,n.size),sensitivity:XC(t.sensitivity,qC.sensitivity,n.sensitivity),aimHelp:XC(t.aimHelp,qC.aimHelp,n.aimHelp),pass:t.pass===`classic`?`classic`:n.pass,vibration:ZC(t.vibration,n.vibration),mirror:ZC(t.mirror,n.mirror),spots:r}}var $C=e=>(1-e)/(1-JC.transparency),ew=()=>ao(YC,QC),tw=e=>oo(YC,e),nw=Bx.controls,rw=e=>Vx(e.w,e.h,e.tablet),iw=e=>e.safe.t+Bx.top.strip*rw(e);function aw(e,t){let n=rw(e)*t,r=e=>Math.max(48,Math.floor(e*n)),i=Math.min(e.h-e.safe.b-iw(e)-8,e.w/2-e.safe.l-8);return{stick:Math.max(90,Math.min(i,Math.round(nw.stick.d*n))),main:r(nw.main.d),second:r(nw.second.d),sprint:r(nw.sprint.d)}}function ow(e,t,n){let r=n/2,i=e.w/2,a=t===`stick`?e.safe.l+4+r:i+4+r,o=t===`stick`?i-4-r:e.w-e.safe.r-4-r,s=iw(e)+r,c=e.h-e.safe.b-4-r;return{left:a,right:Math.max(a,o),top:Math.min(s,c),bottom:c}}var sw=(e,t,n)=>{let r=ow(e,t,n.d);return{d:n.d,x:Math.min(r.right,Math.max(r.left,n.x)),y:Math.min(r.bottom,Math.max(r.top,n.y))}},cw=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y)<(e.d+t.d)/2+10-.01;function lw(e,t,n,r){let i=sw(e,t,n);if(!r.some(e=>cw(i,e)))return i;let a=null,o=1/0,s=(i,s)=>{let c=sw(e,t,{x:i,y:s,d:n.d}),l=Math.hypot(c.x-n.x,c.y-n.y);l<o&&!r.some(e=>cw(c,e))&&(a=c,o=l)};for(let e of r){let t=(e.d+n.d)/2+10,r=Math.atan2(i.y-e.y,i.x-e.x);for(let n=0;n<72;n++)s(e.x+Math.cos(r+n*Math.PI/36)*t,e.y+Math.sin(r+n*Math.PI/36)*t)}return a}function uw(e,t){let n=aw(e,t),r=rw(e)*t,i=nw.safeGap,a=[`main`,`second`,`sprint`],o=Math.max(0,...a.map(t=>e.safe.r+i+n[t]/2-nw[t].x*r)),s=Math.max(0,...a.map(t=>e.safe.b+i+n[t]/2-nw[t].y*r)),c={stick:{d:n.stick,x:Math.max(nw.stick.x*r,e.safe.l+i+n.stick/2),y:e.h-Math.max(nw.stick.y*r,e.safe.b+i+n.stick/2)}};for(let t of a)c[t]={d:n[t],x:e.w-nw[t].x*r-o,y:e.h-nw[t].y*r-s};for(let t of KC)c[t]=sw(e,t,c[t]);return c}var dw=e=>({x:e.safe.l,y:e.safe.t,w:Math.max(1,e.w-e.safe.l-e.safe.r),h:Math.max(1,e.h-e.safe.t-e.safe.b)}),fw=(e,t)=>({...t,x:e.safe.l+(e.w-e.safe.r)-t.x});function pw(e,t){let n=uw(e,t.size),r=dw(e),i={...n},a=[],o=!0;for(let s of KC){let c=t.spots[s],l=lw(e,s,c?{d:n[s].d,x:r.x+c.x*r.w,y:r.y+c.y*r.h}:n[s],a);l?(i[s]=l,a.push(l)):o=!1}let s=o?i:n;if(t.mirror)for(let t of KC)s[t]=fw(e,s[t]);return s}function mw(e,t,n,r,i){let a=pw(e,{...t,mirror:!1}),o={d:a[n].d,x:r,y:i},s=KC.filter(e=>e!==n).map(e=>a[e]),c=lw(e,n,t.mirror?fw(e,o):o,s)??a[n],l=dw(e);return{x:(c.x-l.x)/l.w,y:(c.y-l.y)/l.h}}function hw(e,t){let n=pw(e,{...t,mirror:!1}),r=dw(e),i={};for(let e of KC)i[e]={x:(n[e].x-r.x)/r.w,y:(n[e].y-r.y)/r.h};return i}function gw(e){let t=EC(`section`,`g-place`);t.setAttribute(`aria-label`,`Расположение кнопок`);let n=EC(`div`,`g-place-bar`),r=EC(`span`,`g-place-hint`);r.textContent=`Перетащи кнопки, как удобно`,n.append(r,DC(`Для левши`,`g-chip`,()=>e.change({mirror:!e.settings().mirror}),$.mirror),DC(`Сбросить`,`g-chip`,()=>e.change({mirror:!1,spots:{}}),$.restart),DC(`Готово`,`g-chip strong`,()=>e.done(),$.check)),t.append(n);let i=!1;e.glass.add({kind:`pill`,el:n,when:()=>i}),e.glass.add({kind:`pill`,el:r,when:()=>i});let a=null,o=null,s={x:0,y:0},c=(t,n)=>{let r=null,i=14,a=e.discs();for(let e of KC){let o=a[e],s=Math.hypot(t-o.x,n-o.y)-o.d/2;s<i&&(i=s,r=e)}return r};t.addEventListener(`pointerdown`,n=>{if(a!==null||n.target.closest(`button`))return;n.preventDefault();let r={x:n.clientX,y:n.clientY};if(o=c(r.x,r.y),!o)return;a=n.pointerId;let i=e.discs()[o];s={x:i.x-r.x,y:i.y-r.y},e.change({spots:hw(e.screen(),e.settings())}),e.hold(o);try{t.setPointerCapture(n.pointerId)}catch{}}),t.addEventListener(`pointermove`,t=>{if(t.pointerId!==a||!o)return;let n={x:t.clientX,y:t.clientY},r=e.settings();e.change({spots:{...r.spots,[o]:mw(e.screen(),r,o,n.x+s.x,n.y+s.y)}})});let l=()=>{a!==null&&(a=o=null,e.hold(null))};for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(e,e=>e.pointerId===a&&l());return ls(l),{el:t,set(n){i=n,t.classList.toggle(`show`,n),t.toggleAttribute(`inert`,!n),a=o=null,e.hold(null),e.glass.invalidate()},get open(){return i}}}var _w={replay:{tag:`ПОВТОР`,hint:`Коснись — дальше. Проведи пальцем — покрутить`,button:``},"replay-free":{tag:`ПОВТОР`,hint:``,button:`Дальше`},inspect:{tag:`ДВОР`,hint:`Крути пальцем. Двумя — ближе и дальше`,button:`Готово`},demo:{tag:`ПОКАЗ`,hint:`Коснись, чтобы вернуться`,button:``}};function vw(e,t,n){let r=document.createElement(`div`);r.id=`film`,r.innerHTML=`<div class="tag"><i></i><span data-tag></span></div><div class="caption" data-caption role="status"></div><div class="skip" data-hint></div><button type="button" class="done" data-done></button>`,e.append(r);let i=e=>r.querySelector(e),[a,o,s,c]=[i(`[data-tag]`),i(`[data-hint]`),i(`[data-done]`),i(`[data-caption]`)],l=`off`,u=t.add({kind:`pill`,el:s,when:()=>l!==`off`&&!s.hidden});t.add({kind:`pill`,el:o,when:()=>l===`inspect`&&!o.classList.contains(`gone`)}),s.addEventListener(`pointerdown`,()=>u.hold(0,0));for(let e of[`pointerup`,`pointercancel`,`pointerleave`])s.addEventListener(e,()=>u.free());let d=()=>l===`inspect`||l===`replay-free`,f=gs(r,{tap(){(l===`replay`||l===`demo`)&&n.onSkip()},start(){if(l===`demo`)return n.onSkip();l===`replay`&&n.onFree(),o.classList.add(`gone`),t.invalidate(),n.onGrab()},rotate:(e,t,r)=>void(d()&&n.onRotate(e,t,r)),zoom:e=>void(d()&&n.onZoom(e)),end:e=>void(d()&&n.onRelease(e))});return ps(s,()=>d()&&n.onSkip()),window.addEventListener(`keydown`,e=>{l===`off`||e.code!==`Space`&&e.code!==`Enter`&&e.code!==`Escape`||(e.preventDefault(),n.onSkip())}),{get mode(){return l},show(e){if(e===l)return;let n=l!==`off`&&e===`replay-free`;if(l=e,r.classList.toggle(`show`,e!==`off`),r.dataset.mode=e,n||f.reset(),c.textContent=``,t.invalidate(),e===`off`)return;let i=_w[e];a.textContent=i.tag,o.textContent=i.hint,o.classList.remove(`gone`),s.textContent=i.button,s.hidden=!i.button,t.invalidate()},caption(e){c.textContent!==e&&(c.textContent=e,c.classList.remove(`in`),c.offsetWidth,e&&c.classList.add(`in`))}}}function yw(e,t,n,r=30){let i=Math.hypot(e,t);return i<r||n>420?null:{x:e/i,y:-t/i}}var bw=class{gap;last=-1/0;constructor(e=320){this.gap=e}tap(e){let t=e-this.last<this.gap;return this.last=t?-1/0:e,t}},xw=e=>Math.min(1,.18+Math.max(0,e)/750*.82),Sw=14,Cw=42;function ww(e,t){if(t>Cw&&t>Math.abs(e))return`chip`;let n=Math.abs(e);return n<Sw||n<Math.abs(t)?0:Math.sign(e)*Math.min(1,.4+.6*(n-Sw)/46)}var Tw=160,Ew=560,Dw=e=>Math.max(0,Math.min(1,(e-Tw)/Ew)),Ow=(e,t)=>t>Cw&&t>Math.abs(e)?`through`:`pass`,kw={ball:{main:[$.shoot,`Удар: держи, чтобы сильнее`],second:[$.pass,`Пас: держи — сильнее, смахни вверх — на ход`],sprint:[$.sprint,`Рывок`]},hands:{main:[$.kickOut,`Выбить: держи, чтобы дальше`],second:[$.hand,`Бросить партнёру: держи — дальнему`],sprint:[$.toFeet,`Мяч на землю и играть ногами`]},none:{main:[$.swap,`Сменить игрока`],second:[$.shield,`Отбор`],sprint:[$.sprint,`Рывок`]}},Aw=180;function jw(e,t,n){let r=`ball`,i=!0,a=-1/0,o=0,s=0,c=0,l=0,u=0,d={x:0,y:0},f={x:0,y:0},p=`power`,m=()=>performance.now(),h=()=>{for(let t of[`main`,`second`,`sprint`]){let[n,i]=kw[r][t];e[t].querySelector(`.ic`).innerHTML=n,e[t].setAttribute(`aria-label`,i)}e.main.classList.toggle(`attack`,i)};h();let g=[],_=(e,t,n,r)=>{let i=null;e.addEventListener(`pointerdown`,r=>{if(i!==null)return;r.preventDefault(),i=r.pointerId;try{e.setPointerCapture(r.pointerId)}catch{}e.classList.add(`down`);let a={x:r.clientX,y:r.clientY};t.hold(a.x-t.x,a.y-t.y),n(r)});let a=n=>a=>{a.pointerId===i&&(i=null,e.classList.remove(`down`),t.free(),r(a,n))};e.addEventListener(`pointerup`,a(!1)),e.addEventListener(`pointercancel`,a(!0)),e.addEventListener(`lostpointercapture`,a(!0)),g.push(()=>{i=null,e.classList.remove(`down`),t.free()})},v=()=>{if(!o)return;let t=xw(m()-o);t>=1&&!y&&(y=!0,ld(`full`)),e.glass.main.ring=t,e.main.style.setProperty(`--p`,String(t)),n.onCharge(t),u=requestAnimationFrame(v)},y=!1,b=()=>{y=!1,o=m(),n.onReady(`shoot`),v()},x=()=>{let t=o?xw(m()-o):0;return o=0,cancelAnimationFrame(u),e.glass.main.ring=0,e.main.style.setProperty(`--p`,`0`),n.onCharge(null),t};_(e.main,e.glass.main,e=>{if(i)d={x:e.clientX,y:e.clientY},ld(`press`),b();else{if(m()-a<Aw)return;ld(`tap`),n.onSwitch()}},(e,t)=>{if(!o)return;let r=x();if(t)return n.onReady(null);let i={x:e.clientX,y:e.clientY},a=ww(i.x-d.x,d.y-i.y);a===`chip`?n.onChip():n.onShoot(r,a)});let S=()=>{if(!s)return;let t=Dw(m()-s);t>=1&&!y&&(y=!0,ld(`full`)),e.glass.second.ring=t,e.second.style.setProperty(`--p`,String(t)),l=requestAnimationFrame(S)},C=(e={x:0,y:0})=>{if(ld(`press`),s=m(),f=e,y=!1,n.onReady(`pass`),p===`power`)return S();c=window.setTimeout(()=>{s&&(s=0,ld(`tap`),n.onThrough(0))},260)},w=e=>{if(!s)return;let t=p===`power`?Dw(m()-s):0;T(),e?p===`power`&&Ow(e.x-f.x,f.y-e.y)===`through`?n.onThrough(t):n.onPass(t):n.onReady(null)},T=()=>{clearTimeout(c),cancelAnimationFrame(l),s=0,e.glass.second.ring=0,e.second.style.setProperty(`--p`,`0`)},E=()=>{t.press=!0,n.onTackle(!1)};_(e.second,e.glass.second,e=>i?C({x:e.clientX,y:e.clientY}):E(),(e,n)=>{t.press=!1,w(n?null:{x:e.clientX,y:e.clientY})});let D=new bw,O=()=>{t.sprint=!0,D.tap(m())&&r===`ball`&&(ld(`tap`),n.onFeint(null))};_(e.sprint,e.glass.sprint,O,()=>t.sprint=!1);let k=0,A=0,j=0,M=null;e.swipe.addEventListener(`pointerdown`,e=>{M===null&&(M=e.pointerId,k=e.clientX,A=e.clientY,j=m())});let N=(e,t)=>{if(e.pointerId!==M)return;let i={x:e.clientX,y:e.clientY},a=yw(i.x-k,i.y-A,m()-j,t?26:46);a&&(ld(`tap`),r===`ball`?n.onFeint(a):r===`none`&&n.onTackle(!0)),(a||t)&&(M=null)};return e.swipe.addEventListener(`pointermove`,e=>N(e,!1)),e.swipe.addEventListener(`pointerup`,e=>N(e,!0)),e.swipe.addEventListener(`pointercancel`,()=>M=null),{setPass(e){s&&T(),p=e},setContext(e){e===r||o||s||(r=e,i&&e===`none`&&(a=m()),i=e!==`none`,h())},reset:()=>{o&&x(),n.onReady(null),T(),t.sprint=t.press=!1,M=null;for(let e of g)e()},key(e,a){e===`Space`?a&&i?b():!a&&o&&n.onShoot(x(),0):e===`KeyE`?a?i?C():E():(t.press=!1,w({x:0,y:0})):e===`ShiftLeft`||e===`ShiftRight`?a?O():t.sprint=!1:a&&e===`KeyQ`?n.onSwitch():a&&e===`KeyF`?r===`ball`?n.onFeint(null):r===`none`&&n.onTackle(!0):a&&e===`KeyC`&&i?n.onChip():a&&e===`KeyR`&&i&&n.onThrough(0)}}}function Mw(e,t){let n=AC(`Вид камеры`,ec.map(e=>({id:e,ru:tc[e].ru})),e=>t.mode(e),`g-modes`),r=EC(`p`,`g-hint`);r.setAttribute(`role`,`status`);let i=MC({label:`Дальше — ближе`,...nc.zoom,text:e=>`${Math.round(e*100)} %`,change:e=>t.view({zoom:e}),hold:e=>t.peek(e?i.el:null)}),a=MC({label:`Высота камеры`,...nc.height,text:e=>(Math.round(e*10)>0?`+`:``)+Math.round(e*10),change:e=>t.view({height:e}),hold:e=>t.peek(e?a.el:null)});e.append(n.el,r,i.el,a.el);let o=DC(`Обычный вид`,`g-chip`,()=>t.reset(),$.restart);return{reset:o,set(e,t){n.set(e),r.textContent=tc[e].hint,i.set(t.zoom),a.set(t.height),o.disabled=t.zoom===1&&t.height===0}}}function Nw(e,t){let n=NC(`Звук`,e=>{o.toggleAttribute(`inert`,!e),t.on(e)}),r=qS(),i=NC(`Звук в беззвучном режиме`,e=>t.loudInSilent(e),r?void 0:`Настройка только для iPhone и iPad`);r||i.disable();let a=EC(`div`,`g-two g-sound-top`);a.append(n.el,i.el);let o=EC(`div`,`g-levels`),s=FS.map(e=>{let n=MC({label:LS[e],min:0,max:100,step:5,text:e=>`${e} %`,change:n=>t.level(e,n)});return o.append(n.el),{group:e,set:n.set}});return e.append(a,o),{set(e,t){n.set(e.on),i.set(t),o.toggleAttribute(`inert`,!e.on);for(let t of s)t.set(e[t.group])}}}var Pw=[{id:`auto`,ru:`Авто`},{id:`low`,ru:`Низкое`},{id:`medium`,ru:`Среднее`},{id:`high`,ru:`Высокое`},{id:`max`,ru:`Максимум`}],Fw=[[$.shoot,`<b>Удар</b> Держи — сильнее. Смахни вверх — подсечка, вбок — кручёный.`],[$.pass,`<b>Пас</b> Коснись — в ноги. Держи — сильнее. Смахни вверх — на ход.`],[$.sprint,`<b>Рывок</b> Держи. Дважды или взмах — финт. Кольцо — силы.`],[$.shield,`<b>Отбор</b> Держи — игрок сам сблизится. Взмах — подкат.`],[$.swap,`<b>Смена</b> Взять игрока ближе к мячу.`],[$.hand,`<b>Вратарь</b> Поймал: пас — рукой, удар — выбить, рывок — мяч на землю.`],[$.control,`<b>Джойстик</b> Встаёт там, где коснёшься.`]],Iw={main:`Пауза`,match:`Матч`,controls:`Управление`,camera:`Камера`,look:`Картинка и звук`,sound:`Картинка и звук`,help:`Как играть`,about:`Об игре`},Lw={help:`controls`,about:`look`},Rw={controls:{to:`help`,label:`Как играть`,icon:$.help},look:{to:`about`,label:`Об игре`,icon:$.info},sound:{to:`about`,label:`Об игре`,icon:$.info}},zw=[`camera`,`look`];function Bw(e){let{cb:t}=e,n=EC(`div`,`g-scrim`),r=EC(`section`,`g-panel`);r.setAttribute(`aria-label`,`Пауза`);let i=!1,a=!1,o=`main`,s=!1,c=!1;e.glass.add({kind:`panel`,el:r,radius:Bx.panel.radius,morph:!0,when:()=>i&&!a&&!c});let l=(e,t,n)=>{let r=EC(`button`,`g-round`,t);return r.type=`button`,r.setAttribute(`aria-label`,e),ps(r,n),r},u=l(`Назад`,$.back,()=>I(Lw[o]??`main`)),d=EC(`h2`),f=OC(`g-panel-score`),p=l(``,``,()=>I(Rw[o].to)),m=AC(`Раздел`,[{id:`look`,ru:`Картинка`},{id:`sound`,ru:`Звук`}],e=>I(e),`g-tabs`),h={};for(let e of Object.keys(Iw))h[e]=EC(`div`,`g-page ${e}`),h[e].dataset.page=e;let g=Mw(h.camera,{mode:e=>t.onCamera(e),view:e=>t.onCameraView(e),reset:()=>t.onCameraReset(),peek(t){c=!!t,r.classList.toggle(`peek`,c);for(let e of h.camera.children)e.classList.toggle(`held`,e===t);e.glass.invalidate()}}),_=Nw(h.sound,{on:e=>t.onSound(e),level:(e,n)=>t.onVolume(e,n),loudInSilent:e=>t.onLoudInSilent(e)}),v=EC(`header`,`g-panel-head`),y=VC(),b=!y.hidden;v.append(u,d,y,f.el,m.el,g.reset,p),r.append(v,...Object.values(h));let x=(e,t,n)=>{let r=DC(e,`g-link`,()=>I(n),t);return r.insertAdjacentHTML(`beforeend`,`<span class="go">${$.next}</span>`),r},S=DC(`Продолжить`,`g-main`,()=>ne(!1),$.play),C=DC(`Начать заново`,`g-ghost`,()=>{ne(!1),t.onRestart()},$.restart),w=EC(`div`,`g-left`);w.append(S,C);let T=EC(`nav`,`g-right`);T.append(x(`Матч`,$.ball,`match`),x(`Управление`,$.control,`controls`),x(`Камера`,$.camera,`camera`),x(`Картинка и звук`,$.look,`look`)),h.main.append(w,T);let E=()=>i&&!a&&o===`main`;e.glass.button({kind:`silver`,el:S,radius:Bx.panel.pill,when:E}),e.glass.button({kind:`ghost`,el:C,radius:Bx.panel.pill,when:E});let D=e=>e===`on`,O={level:jC(`Сложность`,Sn,e=>t.onLevel(e)),city:jC(`Город`,e.cities.map(e=>({id:e.id,ru:e.cityRu})),e=>t.onCity(e)),play:jC(`Режим`,[{id:`on`,ru:`Играю`},{id:`off`,ru:`Смотрю`}],e=>t.onMode(D(e))),quality:jC(`Качество`,Pw,e=>t.onQuality(e)),night:jC(`Время`,[{id:`off`,ru:`День`},{id:`on`,ru:`Вечер`}],e=>t.onNight(D(e))),noir:jC(`Стиль`,[{id:`on`,ru:`Кино`},{id:`off`,ru:`Яркий`}],e=>t.onNoir(D(e)))};h.match.append(O.level.el,O.city.el,O.play.el,((...e)=>{let t=EC(`div`,`g-two`);return t.append(...e),t})(DC(`Осмотреть двор`,`g-chip`,()=>t.onInspect(),$.orbit),DC(`Показать момент`,`g-chip`,()=>{ne(!1),t.onDemo()},$.film))),h.look.append(O.quality.el,O.night.el,O.noir.el);let k=e=>`${Math.round(e*100)} %`,A=e.onControls,j=MC({label:`Прозрачность кнопок`,...qC.transparency,text:k,change:e=>A({transparency:e})}),M=MC({label:`Размер кнопок`,...qC.size,text:k,change:e=>A({size:e})}),N=MC({label:`Чувствительность джойстика`,...qC.sensitivity,text:k,change:e=>A({sensitivity:e})}),ee=jC(`Пас: держишь кнопку`,[{id:`power`,ru:`Сильнее`},{id:`classic`,ru:`На ход`}],e=>A({pass:e})),P=sd(),F=NC(`Вибрация`,e=>A({vibration:e}),P?void 0:`Этот браузер её не поддерживает`);P||F.disable(),h.controls.append(j.el,M.el,N.el,ee.el,F.el,DC(`Расставить кнопки`,`g-chip`,()=>e.onPlace(),$.move)),h.help.innerHTML=Fw.map(([e,t])=>`<div class="g-help"><span class="ic">${e}</span><p>${t}</p></div>`).join(``),h.about.innerHTML=`
    <p>Двор на двор: трое на трое и вратари. Ты играешь за красных.</p>
    <p>Движения людей — записи захвата движения CMU (mocap.cs.cmu.edu, NSF EIA-0196217). Текстуры и панорамы неба — Poly Haven (CC0). Шрифты Rubik и Inter — OFL.</p>
    <h3>Диагностика</h3><p data-diag>Проверяем…</p>`;function I(t){o=t,r.dataset.screen=t,d.textContent=Iw[t],u.hidden=t===`main`,y.hidden=!b||t!==`main`;let n=Rw[t];p.hidden=!n,n&&(p.innerHTML=n.icon,p.setAttribute(`aria-label`,n.label)),m.el.hidden=t!==`look`&&t!==`sound`,m.set(t),g.reset.hidden=t!==`camera`,f.el.hidden=!!n||t===`camera`,e.glass.scrimOn=i&&!a&&!zw.includes(t);for(let[e,n]of Object.entries(h))n.hidden=e!==t;e.glass.invalidate(),s&&e.onScreen(t)}let te=()=>{let t=i&&!a;r.classList.toggle(`show`,t),n.classList.toggle(`show`,t),r.toggleAttribute(`inert`,!t),e.glass.scrimOn=t&&!zw.includes(o),e.glass.invalidate()},ne=t=>{i!==t&&(i=t,a=c=!1,r.classList.remove(`peek`),t&&I(`main`),te(),e.onOpen(t))};return n.addEventListener(`click`,()=>ne(!1)),I(`main`),te(),s=!0,{scrim:n,el:r,set:ne,sync:te,veil(e){a!==e&&(a=e,te())},get open(){return i},get screen(){return o},back(){o===`main`?ne(!1):I(Lw[o]??`main`)},state(e){let t=e=>e?`on`:`off`;e.level&&O.level.set(e.level),O.city.set(e.city),g.set(e.cam,e.camView),_.set(e.mix,e.loudInSilent),O.night.set(t(e.night)),O.noir.set(t(e.noir)),O.quality.set(e.quality),O.play.set(t(e.play))},controls(e){j.set(e.transparency),M.set(e.size),N.set(e.sensitivity),ee.set(e.pass),F.set(e.vibration&&P)},board:f,diag(e){h.about.querySelector(`[data-diag]`).textContent=e}}}var Vw={dead:6,reach:.7,reachMax:46,slack:8,edge:.7};function Hw(e,t=1){let n=Math.min(e*Vw.reach,Vw.reachMax);return t===1?n:Math.min(Math.max(n,e),Math.max(Math.min(n,Vw.dead*3),n/t))}function Uw(e,t,n,r=1){let i=Math.hypot(e,t),a=Hw(n,r);if(!(a>Vw.dead)||!(i>Vw.dead))return{x:0,y:0};let o=Math.min(1,(i-Vw.dead)/(a-Vw.dead)),s=o*(1.5-.5*o)/i;return{x:e*s,y:-t*s}}var Ww=class{cx=0;cy=0;sens=1;mirror=!1;down(e,t,n,r){return this.cx=e,this.cy=t,this.keepIn(n,r),Uw(e-this.cx,t-this.cy,n,this.sens)}move(e,t,n,r){let i=e-this.cx,a=t-this.cy,o=Math.hypot(i,a),s=Hw(n,this.sens)+Vw.slack;return o>s&&(this.cx+=i/o*(o-s),this.cy+=a/o*(o-s),this.keepIn(n,r)),Uw(e-this.cx,t-this.cy,n,this.sens)}keepIn(e,t){let n=Hw(e,this.sens)*Vw.edge;this.cx=this.mirror?Math.max(t.left,Math.min(t.right-n,this.cx)):Math.max(t.left+n,Math.min(t.right,this.cx)),this.cy=Math.max(t.top,Math.min(t.bottom-n,this.cy))}},Gw=e=>e*.44;function Kw(e){let t={x:0,y:0,active:!1,sprint:!1,press:!1},n=null,r={x:80,y:80,d:126},i={left:0,top:0,right:0,bottom:0},a=new Ww,o=(t,n,i,a)=>{let{d:o}=r;e.joy.style.transform=`translate(${t-o/2}px, ${n-o/2}px)`,e.knob.style.transform=`translate(${i}px, ${a}px)`,e.base.put(t,n,o),e.lens.put(t+i,n+a,o*e.knobShare),e.moved()},s=i=>{i&&i.pointerId!==n||(n=null,e.joy.classList.remove(`on`),e.lens.free(),t.active=!1,t.x=t.y=0,o(r.x,r.y,0,0))},c=(e,n)=>{let i=e.x-a.cx,s=e.y-a.cy,c=Math.min(1,Hw(Gw(r.d),a.sens)/(Math.hypot(i,s)||1));o(a.cx,a.cy,i*c,s*c),t.x=n.x,t.y=n.y};return e.zone.addEventListener(`pointerdown`,o=>{if(n!==null)return;n=o.pointerId;try{e.zone.setPointerCapture(o.pointerId)}catch{}let s={x:o.clientX,y:o.clientY};e.joy.classList.add(`on`),e.lens.hold(0,0),t.active=!0,c(s,a.down(s.x,s.y,Gw(r.d),i))}),e.zone.addEventListener(`pointermove`,e=>{if(e.pointerId!==n)return;let t={x:e.clientX,y:e.clientY};c(t,a.move(t.x,t.y,Gw(r.d),i))}),e.zone.addEventListener(`pointerup`,s),e.zone.addEventListener(`pointercancel`,s),e.zone.addEventListener(`lostpointercapture`,s),{state:t,release:()=>s(),place(t,n,o,c){r={...t},i=n,a.mirror=o,a.sens=c,e.joy.style.width=e.joy.style.height=`${t.d}px`,s()},pose(t){if(n!==null)return;let i=Hw(Gw(r.d),a.sens);e.joy.classList.toggle(`on`,!!t),t?e.lens.hold(0,0):e.lens.free(),o(r.x,r.y,t?t.x*i:0,t?-t.y*i:0)},get held(){return n!==null}}}function qw(e,t,n,r){Hx(document.documentElement);let i=new Kx(e),a=document.createElement(`div`);a.className=`gh`;let o=(e,t)=>`<button class="gh-act ${e}" data-${e} aria-label="${t}"><i class="ring"></i><span class="ic"></span></button>`;a.innerHTML=`
    <div class="gh-half" data-swipe></div>
    <div class="gh-half" data-zone></div>
    <div class="gh-joy" data-joy> <svg class="gh-dash" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="24.5"/></svg><div class="gh-knob" data-knob></div></div>
    <div class="gh-actions">${o(`sprint`,`Рывок`)}${o(`second`,`Пас`)}${o(`main`,`Удар`)}</div>
    <button class="gh-menu-btn" aria-label="Пауза и меню">${$.pause}</button>
    <div class="gh-toast" data-toast role="status"></div>`;let s=OC(`gh-score`);s.el.setAttribute(`role`,`status`),s.el.setAttribute(`aria-label`,`Счёт`),a.append(s.el),e.append(a);let c=e=>a.querySelector(e),l={main:c(`[data-main]`),second:c(`[data-second]`),sprint:c(`[data-sprint]`)},[u,d,f,p]=[c(`[data-zone]`),c(`[data-swipe]`),c(`[data-joy]`),c(`[data-knob]`)],m=!0,h=!1,g=!1,_=!1,v=()=>!g&&!te.open,y=`run`,b=()=>y!==`ask`&&(_&&v()||v()&&!F.open&&!h&&m),x=()=>v()&&!F.open,S={stick:i.add({kind:`base`,control:!0,when:b}),knob:i.add({kind:`knob`,control:!0,when:b}),main:i.add({kind:`button`,control:!0,when:b}),second:i.add({kind:`button`,control:!0,when:b}),sprint:i.add({kind:`button`,control:!0,when:b})},[C,w]=[c(`.gh-menu-btn`),c(`[data-toast]`)];i.add({kind:`pill`,el:s.el,when:x}),i.button({kind:`button`,el:C,when:()=>x()&&y!==`ask`});let T=!1;i.add({kind:`pill`,el:w,when:()=>T&&!F.open});let E=Kw({zone:u,joy:f,knob:p,base:S.stick,lens:S.knob,knobShare:Bx.controls.knob,moved:()=>i.touch()}),D=jw({...l,swipe:d,glass:S},E.state,n),O=ew(),k,A=r,j=KC.map(e=>({id:e,veil:new WC,at:{x:0,y:0,r:0}})),M=()=>{k=pw(A,O);let{mirror:e}=O;a.classList.toggle(`mirror`,e);let t=A.w/2,n=iw(A);E.place(k.stick,{left:e?t:0,right:e?A.w:t,top:n,bottom:A.h},e,O.sensitivity);for(let e of[`main`,`second`,`sprint`]){let t=k[e],n=l[e];n.style.width=n.style.height=`${t.d}px`,n.style.transform=`translate(${t.x-t.d/2}px, ${t.y-t.d/2}px)`,S[e].put(t.x,t.y,t.d)}for(let e of j)e.at={x:k[e.id].x,y:k[e.id].y,r:k[e.id].d/2};i.strength=$C(O.transparency),a.style.setProperty(`--g-icon`,String(Math.min(1,1.16-O.transparency*.5))),cd(O.vibration),i.touch()},N=e=>{A=e,document.documentElement.style.setProperty(`--u`,`${Vx(e.w,e.h,e.tablet)}px`),te.resize(e),M(),ie(),i.resize()},ee=0,P=e=>{O={...O,...e},M(),F.controls(O),e.aimHelp!==void 0&&n.onAimHelp(O.aimHelp),e.pass&&D.setPass(O.pass),ie(),clearTimeout(ee),ee=window.setTimeout(()=>tw(O),250)},F=Bw({cities:t,cb:n,glass:i,onOpen(e){e?(E.release(),D.reset()):_=!1,ae.reset(),n.onMenu(e),R()},onScreen(e){_=e===`controls`,R()},onControls:P,onPlace(){_=!0,F.veil(!0),I.set(!0),R()}}),I=gw({glass:i,settings:()=>O,screen:()=>A,discs:()=>k,change:P,hold(e){for(let t of KC){let n=t===`stick`?S.knob:S[t];t===e?n.hold(0,0):n.free()}},done(){I.set(!1),F.veil(!1),R()}}),te=HC(a,t,i,{onPlay:()=>n.onPlay(),onAgain:()=>n.onRestart(),onDemo:()=>n.onDemo(),onHalf:()=>n.onHalf(),onLevel:e=>n.onLevel(e),onCity:e=>n.onCity(e),onMusic:e=>n.onMusic(e)});a.append(F.scrim,F.el,I.el),ps(C,()=>F.set(!0));let ne=vw(e.parentElement??document.body,i,n.film),L=EC(`div`,`gh gh-go`),re=DC(`Продолжить`,`g-main gh-go-on`,()=>y===`ask`&&n.onContinue(),$.play);L.append(re),(e.parentElement??document.body).append(L),i.button({kind:`silver`,el:re,when:()=>y===`ask`});function ie(){let[e,t]=[c(`.gh-actions`),F.el];if(I.open||!F.open)return void(e.style.clipPath=f.style.clipPath=``);let[n,r,a,o]=[t.offsetLeft,t.offsetTop,t.offsetWidth,t.offsetHeight],s=Math.min(o/2,Bx.panel.radius*i.unit),l=(e,t)=>`path(evenodd, "M-9 -9H9999V9999H-9Z M${n+s-e} ${r-t}h${a-2*s}a${s} ${s} 0 0 1 ${s} ${s}v${o-2*s}a${s} ${s} 0 0 1 ${-s} ${s}h${2*s-a}a${s} ${s} 0 0 1 ${-s} ${-s}v${2*s-o}a${s} ${s} 0 0 1 ${s} ${-s}Z")`;e.style.clipPath=l(0,0);let{stick:u}=k;f.style.clipPath=l(u.x-u.d/2,u.y-u.d/2)}function R(){a.classList.toggle(`no-pad`,!b()),a.classList.toggle(`no-top`,!x()),a.classList.toggle(`dead`,!m&&!_),a.classList.toggle(`asking`,y===`ask`),L.classList.toggle(`show`,y===`ask`),ie(),i.invalidate()}let z=()=>{te.open&&(E.release(),D.reset()),R()},ae=new GC(Bx.idle.after,Bx.idle.fade),B=!1,oe=e=>{e!==B&&(B=e,a.classList.toggle(`idle`,e))},se=new Set;window.addEventListener(`pointerdown`,e=>{se.has(e.pointerId)||(se.add(e.pointerId),ae.touch()),i.idle=1,oe(!1)},{capture:!0,passive:!0});for(let e of[`pointerup`,`pointercancel`])window.addEventListener(e,e=>se.delete(e.pointerId)&&ae.lift(),{capture:!0,passive:!0});i.onStep=e=>{let t=ae.update(e,_||!b()||E.state.active);t!==i.idle&&(i.idle=t,i.touch()),oe(t<1)};let ce=new Set,le=()=>{if(E.held)return;let e=(...e)=>+!!e.some(e=>ce.has(e)),t=e(`KeyD`,`ArrowRight`)-e(`KeyA`,`ArrowLeft`),n=e(`KeyW`,`ArrowUp`)-e(`KeyS`,`ArrowDown`),r=Math.hypot(t,n)||1;E.state.x=t/r,E.state.y=n/r,E.state.active=t!==0||n!==0,E.pose(E.state.active?{x:t/r,y:n/r}:null)},ue=()=>y===`run`&&!F.open&&!te.open&&ne.mode===`off`;window.addEventListener(`keydown`,e=>{if(!e.repeat){if(e.key===`Escape`){if(I.open)return void(I.set(!1),F.veil(!1),R());if(te.open||ne.mode!==`off`)return;F.open?F.back():F.set(!0)}else ue()&&(ce.add(e.code),le(),D.key(e.code,!0))}}),window.addEventListener(`keyup`,e=>{ce.delete(e.code)&&(le(),D.key(e.code,!1))}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&(de(),ue()&&!h&&F.set(!0))});function de(){ce.clear(),se.clear(),ae.reset(),E.release(),D.reset(),us(),i.free()}let V=0,fe=(e,t=3e3)=>{clearTimeout(V),w.textContent=e,T=!0,w.classList.add(`show`),i.invalidate(),V=window.setTimeout(()=>{T=!1,w.classList.remove(`show`),i.invalidate()},t)},H=`3:00`,pe=-1;return F.controls(O),n.onAimHelp(O.aimHelp),D.setPass(O.pass),N(r),R(),{stick:E.state,glass:i,setScore(e){s.score(e,e[0]+e[1]>0),F.board.score(e)},setTime(e,t=!1){let n=Math.max(0,Math.ceil(e)),r=t?`до гола`:`${Math.floor(n/60)}:${String(n%60).padStart(2,`0`)}`;r!==H&&(H=r,s.time(r),F.board.time(r))},setContext:e=>D.setContext(e),setLive(e){e!==m&&(m=e,R())},setStamina(e,t){let n=Math.round(e*50)/50;l.sprint.classList.toggle(`tired`,t),S.sprint.tired=t,n!==pe&&(pe=n,S.sprint.ring=n<.99?Math.max(.002,n):0,l.sprint.style.setProperty(`--p`,String(n)),l.sprint.classList.toggle(`used`,n<.99))},setState(e){F.state(e),te.state(e.level,e.city,e.mix.on&&e.mix.music>0),h=!e.play,R()},start(){te.start(),z()},half(e){te.half(e),z()},result(e){te.end(e),z()},hideResult(){te.hide(),z()},get cardOpen(){return te.open},get startOpen(){return te.startOpen&&!g},soundWaits:e=>te.waiting(e),get menuOpen(){return F.open&&!g},loading:e=>te.loading(e),film(e){g=e!==`off`,a.classList.toggle(`film`,g),F.veil(e===`inspect`),ne.show(e),g&&(E.release(),D.reset(),l.second.blur()),R()},get filming(){return ne.mode},caption:e=>ne.caption(e),setCover(e,t,n){for(let r of j){if(!r.veil.update(e,!_&&UC(r.at,t,n)))continue;let{thin:i}=r.veil;r.id===`stick`?S.stick.thin=S.knob.thin=i:S[r.id].thin=i,(r.id===`stick`?f:l[r.id]).classList.toggle(`thin`,i)}},poseStick:e=>E.pose(e),toast:fe,resize:N,turned(e){if(e===y)return;let t=y;y=e,e!==`run`&&de(),e===`ask`?i.scrimOn=!0:t===`ask`&&F.sync(),R()},setDiag:e=>F.diag(e)}}var Jw={boot:[`Поверните устройство,`,`чтобы начать игру`],start:[`Поверните устройство,`,`чтобы начать игру`],resume:[`Поверните устройство,`,`чтобы продолжить игру`],narrow:[`Сделайте окно шире,`,`чтобы играть`]};function Yw(e=document.getElementById(`turn`)){let[t,n]=e.querySelectorAll(`.turn-text > *`),r=e.dataset.state;return e.addEventListener(`transitionend`,t=>{t.target===e&&r===`hidden`&&(e.hidden=!0)}),{el:e,show(i){i!==r&&(e.hidden=i===`hidden`&&r===`boot`,r=i,i!==`hidden`&&([t.textContent,n.textContent]=Jw[i]),e.dataset.state=i,document.documentElement.classList.toggle(`turned`,i!==`hidden`))},get state(){return r}}}var Xw={id:`moscow-autumn`,seed:4404,surface:{kind:`wet`}},Zw={id:`moscow`,seed:4404,surface:{kind:`snow`}},Qw={id:`newyork`,seed:1101,surface:{kind:`wet`}};ko.houses,ko.trees;var $w=ko.lamps;ko.cars;var eT=ko.benches,tT=ko.people;jo.houses.filter(e=>!e.part),jo.blocks,jo.trees;var nT=jo.lamps,rT=jo.signals;jo.cars,jo.benches,jo.hydrants;var iT=jo.steam,aT=jo.people,oT=jo.sun,sT={ink:`#1e222c`,grade:{mode:`filmic`,night:{...sx,exposure:1.2,contrast:1.13,saturation:1,shadowTint:[-.006,.006,.012],lightTint:[.02,.006,-.014],bloom:.24},day:{...ox,exposure:1.12,contrast:1.08,pivot:.42,saturation:.94,shadowTint:[-.008,.001,.016],lightTint:[.008,.004,-.004]}},floods:!0,day:{skyTop:`#6f9cc8`,skyHorizon:`#cbd5da`,skyGlow:0,pano:{name:`newyork_day_sky`,gain:1},key:`#ffe9cc`,keyIntensity:1.8,keyDir:oT,keyShadow:.94,hemiSky:`#bcd3ee`,hemiGround:`#6b6258`,hemiIntensity:.12,envIntensity:1.8,rim:{color:`#fff0d6`,strength:.7},contact:.6,fogNear:50,fogFar:280},night:{skyTop:`#12304a`,skyHorizon:`#2d3a55`,skyGlow:0,pano:{name:`newyork_dusk_sky`,gain:.5},key:`#86a8d8`,keyIntensity:.05,keyDir:[-.5,.75,-.3],hemiSky:`#4a7098`,hemiGround:`#241a1c`,hemiIntensity:.1,envIntensity:1.7,rim:{color:`#dbe8ff`,strength:1.25},contact:.85,fogNear:34,fogFar:240}},cT=[{id:`moscow`,cityRu:`Москва`,countryRu:`Россия`,kit:`moscow-autumn`,court:Xw,mood:{ink:`#20242e`,grade:ax,floods:!0,day:{skyTop:`#8f9ba8`,skyHorizon:`#a9b0b6`,skyGlow:0,pano:{name:`moscow_overcast_sky`,gain:.95},key:`#f4f1ea`,keyIntensity:.85,keyDir:[-.42,.8,-.42],keyShadow:.6,hemiSky:`#b9c4d2`,hemiGround:`#5e5a54`,hemiIntensity:.16,envIntensity:2.3,rim:{color:`#dfe8f2`,strength:.9},contact:.7,fogNear:45,fogFar:260},night:{skyTop:`#16294d`,skyHorizon:`#2c3b57`,skyGlow:0,pano:{name:`moscow_dusk_sky`,gain:.42},key:`#7f9fe0`,keyIntensity:.05,keyDir:[-.5,.75,-.3],hemiSky:`#4d6aa8`,hemiGround:`#1d1c22`,hemiIntensity:.1,envIntensity:1.7,rim:{color:`#d8e6ff`,strength:1.25},contact:.85,fogNear:34,fogFar:230}},env:{day:`moscow_overcast`,night:`moscow_dusk`},snow:!1,lat:55.75,lon:37.62},{id:`moscow-winter`,cityRu:`Москва, зима`,countryRu:`Россия`,kit:`moscow-winter`,court:Zw,mood:{ink:`#20242e`,grade:cx,floods:!0,day:{skyTop:`#4f86c4`,skyHorizon:`#a9c6e2`,skyGlow:.45,key:`#ffe9cf`,keyIntensity:2.5,keyDir:[.6,.52,-.55],keyShadow:.92,hemiSky:`#c2d3ea`,hemiGround:`#c3cedd`,hemiIntensity:.22,envIntensity:.55,rim:{color:`#ffeed8`,strength:.7},contact:.75,fogNear:45,fogFar:260},night:{skyTop:`#16294d`,skyHorizon:`#33456a`,skyGlow:0,pano:{name:`moscow_dusk_sky`,gain:.46},key:`#7f9fe0`,keyIntensity:.05,keyDir:[-.5,.75,-.3],hemiSky:`#5a78b4`,hemiGround:`#3a4254`,hemiIntensity:.14,envIntensity:1.7,rim:{color:`#d8e6ff`,strength:1.25},contact:.85,fogNear:30,fogFar:200}},env:{day:`snowy_park_01`,night:`moscow_dusk`},snow:!0,lat:55.75,lon:37.62},{id:`newyork`,cityRu:`Нью-Йорк`,countryRu:`США`,kit:`newyork`,court:Qw,mood:sT,env:{day:`newyork_day`,night:`newyork_dusk`},snow:!1,lat:40.71,lon:-74}];function lT(e){return cT.find(t=>t.id===e)??cT[0]}var uT=new gt;async function dT(e,t={}){let n=`tex/${e}.webp`,r=await uT.loadAsync(n).catch(()=>uT.loadAsync(n)).catch(()=>{console.warn(`Не загрузилась картинка двора: ${e}`);let t=new S(new Uint8Array([104,102,98,/leaves|twigs|paint/.test(e)?0:255]),1,1);return t.generateMipmaps=!0,t.needsUpdate=!0,t});return r.colorSpace=t.color===!1?``:zt,r.wrapS=r.wrapT=t.repeat?k:I,r.minFilter=ae,r.magFilter=d,r.anisotropy=t.anisotropy??1,r}function fT(e,t,n){let r=`tex/${e}.webp`,i=uT.load(r,()=>n?.(i,!1),void 0,()=>{let a=!1;new Ut().loadAsync(`${r}?2`).catch(()=>(a=!0,console.warn(`Не загрузилась картинка двора: ${e}`),pT(t))).then(e=>{i.image=e,i.needsUpdate=!0,n?.(i,a)})});return i}function pT(e){let t=document.createElement(`canvas`);t.width=t.height=4;let n=t.getContext(`2d`);return n&&e&&(n.fillStyle=e,n.fillRect(0,0,4,4)),t}var mT=`rgb(128,128,170)`,hT={asphalt_c:`rgb(98,100,106)`,asphalt_n:mT,court_mask:`rgb(119,128,253)`,wall_c:`rgb(100,98,95)`,wall_n:mT,graffiti:null,leaves:null,steel_c:`rgb(225,226,228)`},gT=new Map,_T=new Map;function vT(e,t={}){let n=gT.get(e);return n||(n=fT(`court/${e}`,hT[e],(t,n)=>n&&_T.set(t,e)),n.colorSpace=t.color?zt:``,n.wrapS=n.wrapT=t.repeat?k:I,n.anisotropy=t.anisotropy??4,gT.set(e,n)),n}function yT(e,t){e.addEventListener(`dispose`,()=>t.forEach(e=>{e.dispose();let t=_T.get(e);t&&_T.delete(e)&&gT.delete(t)}))}var bT={half:.05,side:Y.halfWidth-.45,end:Y.goal.line,circle:Y.centerCircle-.05,area:Y.penaltyArea-.05,spots:[[0,.13],[Y.goal.line-Y.penaltySpot,.11],[Y.goal.line-Y.secondPenaltySpot,.1]]},xT=e=>e.toFixed(4),ST=`
  // сколько полосы |d| < h попало в отрезок шириной w вокруг d (точное сглаживание)
  float sfBand(float d, float h, float w) {
    w = max(w, 0.004);
    return clamp((min(d + 0.5 * w, h) - max(d - 0.5 * w, -h)) / w, 0.0, 1.0);
  }
  float sfMarkings(vec2 p, vec2 w) {
    vec2 a = abs(p);
    float inX = 1.0 - smoothstep(-0.5, 0.5, (a.x - ${xT(bT.side+bT.half)}) / max(w.x, 0.004));
    float inZ = 1.0 - smoothstep(-0.5, 0.5, (a.y - ${xT(bT.end+bT.half)}) / max(w.y, 0.004));
    float m = sfBand(a.x - ${xT(bT.side)}, ${xT(bT.half)}, w.x) * inZ;
    m = max(m, sfBand(a.y - ${xT(bT.end)}, ${xT(bT.half)}, w.y) * inX);
    m = max(m, sfBand(p.y, ${xT(bT.half)}, w.y) * inX);
    // дуги: размер пикселя вдоль радиуса
    float r = length(p);
    vec2 n = a / max(r, 0.001);
    m = max(m, sfBand(r - ${xT(bT.circle)}, ${xT(bT.half)}, dot(n, w)));
    vec2 q = vec2(a.x, a.y - ${xT(bT.end)});
    float rq = length(q);
    n = abs(q) / max(rq, 0.001);
    m = max(m, sfBand(rq - ${xT(bT.area)}, ${xT(bT.half)}, dot(n, w)) * step(q.y, 0.0));
    float px = 0.5 * (w.x + w.y);
${bT.spots.map(([e,t])=>`    m = max(m, sfBand(length(vec2(p.x, a.y - ${xT(e)})), ${xT(t)}, px));`).join(`
`)}
    return m;
  }
`,CT={x:20.6,z:34.6},wT={uSfLook:{value:new J(.62,1.45,1)},uSfWater:{value:new r(.3,.02,.08,0)},uSfGlint:{value:new L(.46,.27,.115)}},TT={pars:`uniform sampler2D tCourt;`,ao:`float sfAo = sfMask.b;`,end:`float sfRough = sqrt(sfAlpha);`,sun:`// sf: прямой свет готов`};function ET(e,t,n){let r=e.split(t).length-1;if(r!==1)throw Error(`Пол: «${t}» в шейдере ${r} раз`);return e.replace(t,()=>n)}var DT=(e,t)=>Object.entries(t).reduce((e,[t,n])=>ET(e,t,n),e),OT=`
  varying vec3 vSfPos;
  uniform sampler2D tAsphalt;
  uniform sampler2D tAsphaltN;
  uniform sampler2D tCourt;
  uniform sampler2D tReflect;
  uniform sampler2D tReflectBlur;
  uniform mat4 uReflectMatrix;
  uniform vec4 uReflectRects[3];
  uniform float uReflect;
  uniform vec3 uSfLook;
  uniform vec4 uSfWater;
  uniform vec3 uSfGlint;
  ${qu.pars}

  ${ST}

  vec2 sfRot(vec2 v) { return vec2(0.7986 * v.x - 0.6018 * v.y, 0.6018 * v.x + 0.7986 * v.y); }
  vec2 sfUnrot(vec2 v) { return vec2(0.7986 * v.x + 0.6018 * v.y, -0.6018 * v.x + 0.7986 * v.y); }

  // те же правила, что в первом проходе размытия (render/reflection.ts)
  ${el}

  // ступень размытия: координаты внутри своего прямоугольника
  vec4 sfBlur(vec4 rect, vec2 uv) {
    return texture2D(tReflectBlur, rect.xy + clamp(uv, 0.003, 0.997) * rect.zw);
  }
  vec3 sfMirror(vec2 uv, float lod) {
    vec3 a = texture2D(tReflect, clamp(uv, 0.002, 0.998)).rgb;
    vec3 b = sfBlur(uReflectRects[0], uv).rgb;
    vec3 c = sfBlur(uReflectRects[1], uv).rgb;
    vec3 d = sfBlur(uReflectRects[2], uv).rgb;
    a = sfLamps(a);
    return mix(mix(a, b, clamp(lod, 0.0, 1.0)), mix(c, d, clamp(lod - 2.0, 0.0, 1.0)), clamp(lod - 1.0, 0.0, 1.0));
  }
`,kT=`
  vec2 sfP = vSfPos.xz;
  vec2 sfW = fwidth(sfP);
  float sfFoot = max(max(sfW.x, sfW.y), 0.0005); // метров в пикселе
  vec3 sfMask = texture2D(tCourt, sfP / vec2(${CT.x.toFixed(1)}, ${CT.z.toFixed(1)}) + 0.5).rgb;

  // крошка: плитка 2 м и она же повёрнутая и вчетверо крупнее — повтор не виден,
  // а с высоты камеры матча остаётся видимое зерно
  vec2 sfUvB = sfRot(sfP) * 0.118 + 0.31;
  vec3 sfTexA = texture2D(tAsphalt, sfP * 0.5).rgb;
  vec3 sfTexB = texture2D(tAsphalt, sfUvB).rgb;
  vec3 sfNA = texture2D(tAsphaltN, sfP * 0.5).rgb;
  vec3 sfNB = texture2D(tAsphaltN, sfUvB).rgb;
  float sfFar = smoothstep(0.006, 0.05, sfFoot);
  float sfHeight = mix(sfNA.b, sfNB.b, 0.2 + 0.55 * sfFar);
  float sfGrain = smoothstep(0.12, 0.72, sfHeight); // 0 — ямка с битумом, 1 — верхушка камня
  float sfHeightA = sfNA.b;

  // вода стоит в ямках: край лужи рваный, камешки торчат островками
  float sfWet = sfMask.r;
  float sfLevel = (sfWet - 0.66 + uSfWater.y) * 3.4 + (0.42 - sfHeight) * 0.9;
  float sfPuddle = smoothstep(-0.14, 0.42, sfLevel);
  float sfDamp = smoothstep(0.24, 0.62, sfWet + (0.45 - sfHeight) * 0.22);

  // краска: сошла с самых высоких камешков и в глубоких ямках, местами вытерта
  // край линии рваный по камешкам, но только пока камешки видны: сжатый вдали или под скользящим
  // углом рельеф превращал край в «лесенку». Сама кромка краски — 6 мм, а не бритва.
  vec2 sfEdge = (sfNA.rg - 0.5) * 0.022 * (1.0 - smoothstep(0.0015, 0.007, sfFoot));
  float sfWear = sfNB.b * 0.55 + sfTexB.g * 0.5 + sfHeightA * 0.35;
  float sfPaint = sfMarkings(sfP + sfEdge, sfW * 1.15 + 0.006);
  sfPaint *= mix(0.42, 1.0, smoothstep(0.34, 0.6, sfWear)) * mix(0.72, 1.0, smoothstep(0.2, 0.42, sfHeightA));

  // цвет: карта хранится в 2.5 раза ярче (sRGB) — 0.133 возвращает мокрый чёрный асфальт
  vec3 sfAlbedo = sfTexA * mix(vec3(1.0), sfTexB * 4.6, 0.35 + 0.5 * sfFar) * 0.2 * uSfLook.z;
  sfAlbedo *= mix(0.45, 1.45, sfGrain);
  float sfTone = sfMask.g * 2.0;
  sfAlbedo *= sfTone * sfTone;
  // швы и трещины в карте тоньше пикселя вдали — вблизи даём им глубину, заплатам — свежий чёрный битум
  float sfCrack = (1.0 - smoothstep(0.66, 0.84, sfTone)) * (1.0 - 0.6 * sfFar);
  sfAlbedo *= 1.0 - 0.55 * sfCrack;
  sfAlbedo *= mix(1.55, 0.92, sfDamp);           // подсохшее светлее
  sfAlbedo *= mix(1.0, 0.6, sfPuddle);            // дно лужи тёмное
  vec3 sfPaintColor = vec3(0.47, 0.475, 0.465) * (0.72 + 0.5 * sfTexB.g * 2.2) * mix(1.0, 0.72, sfDamp);
  sfAlbedo = mix(sfAlbedo, sfPaintColor * mix(1.0, 0.55, sfPuddle), sfPaint * 0.93);
  float sfAo = sfMask.b;
  sfAlbedo *= mix(0.55, 1.0, sfAo);
  // мокрый асфальт в кадре — графит, а не синька: ночью лампы и небо холодные, покрытие чуть теплее
  diffuseColor.rgb = sfAlbedo * mix(vec3(1.0, 1.0, 0.97), vec3(1.14, 1.0, 0.83), uReflectLamps);

  // нормаль в мире: рельеф камешков, в луже — почти зеркальная гладь
  vec2 sfSlope = (sfNA.rg - 0.5) * 2.0 * (1.0 - 0.45 * sfFar) + sfUnrot(sfNB.rg - 0.5) * 2.0 * mix(0.08, 0.6, sfFar);
  float sfRelief = uSfLook.x * mix(1.0, mix(0.95, 0.6, sfFar), sfDamp) * (1.0 - 0.86 * sfPuddle) * (1.0 - 0.4 * sfPaint);
  sfSlope *= sfRelief;
  vec3 sfNormal = normalize(vec3(sfSlope.x, 1.0, sfSlope.y));
  ${qu.wave}

  // шершавость: влажная плёнка блестит, сухие камни матовые; сглаженный вдали рельеф
  // возвращается шершавостью — иначе даль превращается в стекло
  float sfAlpha = mix(0.36, 0.105, sfDamp);
  sfAlpha = mix(sfAlpha, sfAlpha * 1.25 + 0.03, 1.0 - sfHeightA);
  sfAlpha = mix(sfAlpha, 0.2, sfPaint * 0.6);
  sfAlpha = mix(sfAlpha, 0.012, sfPuddle);
  float sfLost = clamp(log2(sfFoot / 0.0012) / 5.0, 0.0, 1.0);
  sfAlpha = sqrt(sfAlpha * sfAlpha + 0.11 * sfRelief * sfRelief * sfLost);
  float sfRough = sqrt(sfAlpha);
`,AT=`
  // отражение двора вместо панорамы неба
  radiance *= 1.0 - uReflect;
  if (uReflect > 0.001) {
    vec3 sfEye = cameraPosition - vSfPos;
    float sfDist = length(sfEye);
    vec3 sfV = sfEye / sfDist;
    vec4 sfQ = uReflectMatrix * vec4(vSfPos, 1.0);
    vec2 sfUv0 = sfQ.xy / sfQ.w;
    // какую долю пути луч прошёл «за зеркалом»: 0 у подошвы, к 1 — у дальних окон
    float sfK = clamp(1.0 - sfQ.w * sfBlur(uReflectRects[0], sfUv0).a, 0.0, 0.9);
    float sfTravel = min(sfDist * sfK / (1.0 - sfK), 40.0);
    // отражаем взгляд от наклонённого камешка и смотрим, куда луч придёт
    vec3 sfNr = normalize(vec3(sfNormal.x * 0.5, sfNormal.y, sfNormal.z * 0.5));
    vec3 sfR = reflect(-sfV, sfNr);
    sfR.y = max(sfR.y, 0.04);
    vec4 sfQ1 = uReflectMatrix * vec4(vSfPos + sfR * sfTravel, 1.0);
    vec2 sfUv = mix(sfUv0, sfQ1.xy / max(sfQ1.w, 0.1), smoothstep(0.0, 0.08, sfK));
    float sfLod = clamp(sfRough * sfRough * 14.0 * (0.25 + sfK) + 0.5 * sfK, 0.0, 3.0);
    vec3 sfGlow = sfMirror(sfUv, sfLod);
    float sfCos = clamp(dot(sfV, sfNr), 0.0, 1.0);
    float sfOne = 1.0 - sfCos;
    float sfF = 0.075 + (1.0 - sfRough * 0.55) * 0.95 * sfOne * sfOne * sfOne * sfOne * sfOne;
    // влажная плёнка лежит не везде: ямки в тени, камешки блестят
    float sfFilm = mix(mix(0.35, 1.0, sfDamp) * mix(0.3, 1.5, sfGrain), 1.25, sfPuddle);
    // огни (окна, подъезд, фонари) горят в мокром асфальте и при взгляде сверху: по одной формуле
    // Френеля из камеры матча дорожек почти не видно. Ярче — мокрые верхушки камешков, поэтому
    // дорожка рассыпается на искры, а не лежит гладкой полосой
    float sfPeak = max(sfGlow.r, max(sfGlow.g, sfGlow.b));
    float sfLight = smoothstep(0.25, 1.6, sfPeak) * uReflectLamps;
    float sfWarm = smoothstep(-0.05, 0.3, (sfGlow.r - sfGlow.b) / max(sfPeak, 1e-3));
    sfGlow *= mix(vec3(1.0), vec3(1.2, 0.8, 0.46), sfLight * sfWarm);
    sfF = max(sfF, mix(0.0, uSfWater.x, sfLight));
    sfFilm = mix(sfFilm, sfFilm * mix(0.5, 1.35, sfGrain), sfLight * (1.0 - sfPuddle));
    // лужа — зеркало: небо и дом видно в ней и под крутым углом
    sfF = max(sfF, mix(uSfWater.w * sfDamp, uSfWater.z, sfPuddle));
    sfFilm *= 1.0 - 0.45 * sfPaint;
    sfF += 0.30 * sfCrest;
    sfGlow += vec3(0.035, 0.038, 0.045) * sfCrest;
    reflectedLight.indirectSpecular += sfGlow * sfF * sfFilm * uSfLook.y * uReflect * mix(0.6, 1.0, sfAo);
  }
`,jT=`
  {
    float sfS = max(reflectedLight.directSpecular.r, max(reflectedLight.directSpecular.g, reflectedLight.directSpecular.b));
    // сверху блик бледный и размазанный — на картинке у мачт лежат золотые пятна
    float sfAbove = smoothstep(0.72, 0.95, normalize(cameraPosition - vSfPos).y);
    float sfCore = smoothstep(mix(0.12, 0.03, sfAbove), mix(1.2, 0.3, sfAbove), sfS) * (1.0 + 2.2 * sfAbove);
    float sfSpark = mix(0.45, 1.5, sfGrain) * (1.0 - sfPuddle) + 0.07 * sfPuddle;
    reflectedLight.directSpecular *= uSfGlint * (0.12 + 1.75 * sfCore) * sfSpark;
    // яркое сжимаем плавно: у края лужи дорожка остаётся золотой, а не выжженной в белое
    reflectedLight.directSpecular /= 1.0 + 1.6 * max(reflectedLight.directSpecular.r, reflectedLight.directSpecular.g);
  }
  ${TT.sun}
`;function MT(){let e=vT(`asphalt_c`,{color:!0,repeat:!0,anisotropy:8}),t=vT(`asphalt_n`,{repeat:!0,anisotropy:4}),n=vT(`court_mask`,{anisotropy:4}),r=new Ee({roughness:.4,metalness:0});return yT(r,[e,t,n]),r.onBeforeCompile=r=>{Object.assign(r.uniforms,Xc,wT,Gu,{tAsphalt:{value:e},tAsphaltN:{value:t},tCourt:{value:n}}),r.vertexShader=DT(r.vertexShader,{"#include <common>":`#include <common>
varying vec3 vSfPos;`,"#include <project_vertex>":`#include <project_vertex>
vSfPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`}),r.fragmentShader=DT(r.fragmentShader,{"#include <common>":`#include <common>\n${OT}`,"#include <map_fragment>":kT,"#include <roughnessmap_fragment>":`float roughnessFactor = sfRough;`,"#include <normal_fragment_maps>":`normal = normalize((viewMatrix * vec4(sfNormal, 0.0)).xyz);`,"#include <lights_fragment_begin>":`#include <lights_fragment_begin>\n${jT}`,"#include <lights_fragment_maps>":`#include <lights_fragment_maps>\n${AT}`})},r.customProgramCacheKey=()=>`sf-wet-floor-3`,r}var NT=.5,PT=class{spots;inside;rand;awake=[];pool=[];busy;cells=new Map;constructor(e,t,n=Math.random){this.spots=e,this.inside=t,this.rand=n,this.busy=new Uint8Array(e.length),e.forEach((e,t)=>this.file(t,e.x,e.z));for(let e=0;e<24;e++)this.pool.push({i:-1,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,tilt:0,roll:0,spin:0,beat:0,t:0,down:0})}key(e,t){return Math.floor(e/NT+64)*256+Math.floor(t/NT+128)}file(e,t,n){let r=this.key(t,n),i=this.cells.get(r);i?i.push(e):this.cells.set(r,[e])}stir(e,t,n,r,i,a){if(!(a>.02))return;let o=Math.ceil(i/NT);for(let s=-o;s<=o;s++)for(let c=-o;c<=o;c++){let o=this.cells.get(this.key(e+s*NT,t+c*NT));if(o)for(let s=o.length-1;s>=0;s--){let c=o[s],l=this.spots[c],u=l.x-e,d=l.z-t,f=X(u,d);if(f>i)continue;let p=this.pool.pop();if(!p)return;o.splice(s,1),this.busy[c]=1;let m=a*(.45+.75*(1-f/i))*(.7+.6*this.rand()),h=f>.01?1/f:0;Object.assign(p,{i:c,x:l.x,y:.01,z:l.z,yaw:l.yaw,tilt:l.tilt,roll:0,t:0,down:0});let g=Math.sqrt(m);p.vx=n*.34*m+u*h*1.1*g,p.vz=r*.34*m+d*h*1.1*g,p.vy=(1.3+1.5*this.rand())*g,p.spin=(this.rand()-.5)*22*g,p.beat=this.rand()*6.28,this.awake.push(p)}}}resting(e){return!this.busy[e]}update(e,t){let{awake:n}=this;for(let r=n.length-1;r>=0;r--){let i=n[r];i.t+=e;let a=i.y>.012,o=Math.exp(-e*(a?1.9:6.5));if(i.vx*=o,i.vz*=o,a){let t=Math.sin(i.t*6.5+i.beat)*1.5*Math.min(1,i.y*6);i.vx+=Math.cos(i.yaw)*t*e,i.vz-=Math.sin(i.yaw)*t*e,i.vy=Math.max(i.vy-5*e,-.62),i.tilt=Math.sin(i.t*6.5+i.beat+1.2)*.75*Math.min(1,i.y*9),i.roll+=i.spin*e,i.yaw+=i.spin*.35*e}else{i.vy=Math.max(0,i.vy);let t=Math.exp(-e*9);i.tilt*=t,i.roll+=(Math.round(i.roll/Math.PI)*Math.PI-i.roll)*(1-t)}let s=i.x+i.vx*e,c=i.z+i.vz*e;this.inside(s,c)>.06?(i.x=s,i.z=c):(i.vx*=-.2,i.vz*=-.2),i.y=Math.max(.006,i.y+i.vy*e),i.down=a||X(i.vx,i.vz)>.06?0:i.down+e,i.down<.25&&i.t<6||(i.y=.006,i.tilt=0,t(i),this.busy[i.i]=0,this.file(i.i,i.x,i.z),n[r]=n[n.length-1],n.pop(),this.pool.push(i))}}};function FT(e,t){let{halfWidth:n,halfLength:r,corner:i}=Y;return Math.min(n-Math.abs(e),r-Math.abs(t),(n+r-i-Math.abs(e)-Math.abs(t))/Math.SQRT2)}function IT(e,t){let n=sn(e+5),{halfWidth:r,halfLength:i}=Y,a=[[-9.2,-15.6,1.9],[9.2,-15.7,1.7],[-9.3,15.5,1.7],[9.2,15.6,2],[-9.7,-5.5,1.5],[-9.7,4.2,1.9],[-9.7,10.4,1.3],[9.7,1.2,1.7],[-4.8,-16.7,1.4],[5.4,-16.7,1.6],[4.6,16.7,1.4]],o=[],s=0;for(;o.length<t&&s++<t*60;){let e=n.next(),t,s;if(e<.5){let[e,r,i]=n.pick(a),o=n.range(0,Math.PI*2),c=i*Math.sqrt(-Math.log(1-n.next()*.98))*.62;t=e+Math.cos(o)*c,s=r+Math.sin(o)*c}else t=n.range(-r,r),s=n.range(-i,i);let c=FT(t,s);if(c<.05||e>=.5&&n.next()>.09+Math.exp(-c/.6))continue;let l=Math.exp(-c/.35);o.push({x:t,z:s,size:n.range(.045,.11)*(n.chance(.12)?1.3:1),cell:n.chance(.42)?n.int(0,3):n.int(4,7),yaw:n.range(0,Math.PI*2),tilt:n.range(-1,1)*(.1+.55*l),lift:l*n.range(0,.03),shade:n.range(.55,1.12)})}return o}function LT(){let e=[],t=[];for(let n=0;n<3;n++)for(let r=0;r<3;r++){let i=r/2,a=n/2,o=.13*(2*i-1)**2+.1*(2*a-1)**2-(r===1&&n===1?.02:0);e.push(i-.5,o,.5-a),t.push(i,a)}let n=[];for(let e=0;e<2;e++)for(let t=0;t<2;t++){let r=e*3+t;n.push(r,r+1,r+4,r,r+4,r+3)}let r=new f;return r.setAttribute(`position`,new U(new Float32Array(e),3)),r.setAttribute(`uv`,new U(new Float32Array(t),2)),r.setIndex(n),r.computeVertexNormals(),r}var RT=[5,11];function zT(e,t=2e3){let n=vT(`leaves`,{color:!0,anisotropy:4}),r=new Ee({map:n,alphaTest:.42,side:2,roughness:.42,metalness:0});yT(r,[n]),r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aLeaf;
varying float vShade;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vMapUv = (vec2(mod(aLeaf.x, 4.0), 1.0 - floor(aLeaf.x / 4.0)) + 0.02 + vMapUv * 0.96) * vec2(0.25, 0.5);
vShade = aLeaf.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vShade;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= 1.25 * vShade;`)},r.customProgramCacheKey=()=>`sf-court-leaves`;let i=IT(e,t),a=new Dt(LT(),r,i.length),o=new Float32Array(i.length*2),s=new F,c=new K,l=new K,u=new J(0,1,0),d=new J(1,0,0),f=new J,p=new J,m=(e,t)=>{c.setFromAxisAngle(u,e.yaw).multiply(l.setFromAxisAngle(d,e.tilt));let n=Math.min(1,.35+Math.abs(e.tilt)*2);s.compose(f.set(e.x,.004+e.lift+Math.abs(Math.sin(e.tilt))*e.size*.42,e.z),c,p.set(e.size,e.size*n,e.size)),a.setMatrixAt(t,s)};i.forEach((e,t)=>{m(e,t),o[t*2]=e.cell,o[t*2+1]=e.shade}),a.geometry.setAttribute(`aLeaf`,new We(o,2)),a.name=`courtLeaves`,a.receiveShadow=!0,a.frustumCulled=!1,a.layers.set(3);let h=new PT(i,FT),g=new J(0,0,1),_=a.instanceMatrix.updateRanges,v=Array.from({length:96},()=>({start:0,count:16})),y=0,b=e=>{if(a.instanceMatrix.needsUpdate=!0,_.length===0&&x)return;if(_.length>=v.length){_.length=0,x=!0;return}let t=v[y++%v.length];t.start=e*16,t.count=16,_.push(t)},x=!1;a.onAfterRender=()=>{x=!1};let S=e=>{let t=i[e.i];t.x=e.x,t.z=e.z,t.yaw=e.yaw,t.tilt=0,t.lift=0,m(t,e.i),b(e.i)},C=null,w=RT[0];return{mesh:a,stir:(e,t,n,r,i)=>h.stir(e,t,n,r,.16+.34*i,i),update(e,t){if(e>0){if(t){if(C){let n=(t.x-C.x)/e,r=(t.z-C.z)/e,i=Math.sqrt(n*n+r*r),a=1-Math.min(1,Math.max(0,t.y-.12)/.45);i>1.2&&i<45&&a>0&&h.stir(t.x,t.z,n,r,.24+.02*i,Math.min(1,i/14)*a),C.x=t.x,C.z=t.z}else C={x:t.x,z:t.z}}if(w-=e,w<0){w=RT[0]+Math.random()*(RT[1]-RT[0]);let e=i[Math.floor(Math.random()*i.length)];h.awake.length<6&&h.stir(e.x,e.z,3.2,1.6,.3,.5)}h.update(e,S);for(let e of h.awake){let t=i[e.i];c.setFromAxisAngle(u,e.yaw).multiply(l.setFromAxisAngle(d,e.tilt)).multiply(l.setFromAxisAngle(g,e.roll)),s.compose(f.set(e.x,e.y+t.size*.4*Math.max(Math.abs(Math.sin(e.tilt)),Math.abs(Math.sin(e.roll))),e.z),c,p.setScalar(t.size)),a.setMatrixAt(e.i,s),b(e.i)}}}}}var BT=class{now={x:0,y:-9,z:0};was={x:0,y:-9,z:0};before={x:0,y:0,z:0};turned=!1;vel={x:0,y:0,z:0};out={side:1,x:0,y:0,dx:0,dy:0,dz:0,speed:0};known=!1;hush=0;jumped=!0;update(e,t){if(!(e>0))return null;if(!t||!Number.isFinite(t.x+t.y+t.z))return this.known=!1,this.jumped=!0,this.turned=!1,this.now.y=this.was.y=-9,null;let{now:n,was:r,vel:i}=this,a=n.x,o=n.y,s=n.z;n.x=t.x,n.y=t.y,n.z=t.z;let c=(n.x-a)/e,l=(n.y-o)/e,u=(n.z-s)/e;this.jumped=!this.known||c*c+l*l+u*u>3600,this.known=!0,r.x=this.jumped?n.x:a,r.y=this.jumped?n.y:o,r.z=this.jumped?n.z:s,this.before.x=i.x,this.before.y=i.y,this.before.z=i.z,this.turned=!this.jumped&&Math.abs(c-i.x)+Math.abs(u-i.z)>1.2,this.hush=Math.max(0,this.hush-e);let d=this.jumped||this.hush>0?null:this.post(a,o,s,c,l,u,e);return d&&(this.hush=.15),i.x=this.jumped?0:c,i.y=this.jumped?0:l,i.z=this.jumped?0:u,d}post(e,t,n,r,i,a,o){let s=this.vel,c=r-s.x,l=i-s.y,u=a-s.z,d=Math.hypot(c,l,u);if(d<1.5)return null;let f=Y.goal,p=n<0?-1:1,m=p*f.line;if(Math.abs(n-m)>1.6||Math.abs(e)>f.halfWidth+1.6)return null;let h=rn.radius+rn.postRadius+.05,g=(e,t,n,r)=>{let i=n*n+r*r,a=i>1e-6?Math.min(o,Math.max(0,-(e*n+t*r)/i)):0;return Math.hypot(e+n*a,t+r*a)},_=this.out;if(_.side=p,_.speed=d/1.6,_.dx=-c,_.dy=-l,_.dz=-u,_.y=Math.max(0,Math.min(f.height,t)),t<f.height+.2){let t=e<0?-f.halfWidth:f.halfWidth;if(g(e-t,n-m,s.x,s.z)<h&&-c*(t-e)-u*(m-n)>0)return _.x=t,_.dy=0,_}return Math.abs(e)<f.halfWidth&&g(t-f.height,n-m,s.y,s.z)<h&&-l*(f.height-t)-u*(m-n)>0?(_.x=e,_.dx=0,_):null}},VT=1/120,HT=9,UT=26,WT=class{dx;dy;nx;ny;d;v;hold;awake=!1;due=0;quiet=0;kx;ky;constructor(e,t,n,r,i){this.dx=n,this.dy=r,this.nx=e,this.ny=t;let a=(e+1)*(t+1);this.d=new Float32Array(a),this.v=new Float32Array(a),this.hold=new Float32Array(a);for(let n=0,r=0;n<=t;n++)for(let t=0;t<=e;t++,r++)this.hold[r]=i(t,n);this.kx=(HT/n)**2,this.ky=(HT/r)**2}press(e,t,n,r=.75){if(!(n>0)||!Number.isFinite(e+t))return;let{nx:i,ny:a,dx:o,dy:s}=this,c=Math.max(0,Math.ceil((e-r)/o)),l=Math.min(i,Math.floor((e+r)/o)),u=Math.max(0,Math.ceil((t-r)/s)),d=Math.min(a,Math.floor((t+r)/s));for(let a=u;a<=d;a++)for(let u=c;u<=l;u++){let c=a*(i+1)+u,l=Math.hypot(u*o-e,a*s-t)/r,d=n*(1-l)*(1-this.hold[c]);l<1&&this.d[c]<d&&(this.v[c]=Math.min(4,Math.max(this.v[c],(d-this.d[c])/VT/3)),this.d[c]=d)}this.awake=!0,this.quiet=0}update(e){if(!this.awake||!(e>0))return;this.due=Math.min(this.due+e,VT*6);let t=0;for(;this.due>=VT;)this.due-=VT,t=this.step();this.quiet=t<.0012?this.quiet+e:0,(this.quiet>.25||!Number.isFinite(t))&&this.calm()}calm(){this.awake=!1,this.d.fill(0),this.v.fill(0)}step(){let{nx:e,ny:t,d:n,v:r,hold:i,kx:a,ky:o}=this,s=e+1,c=Math.exp(-2.6*VT);for(let l=0,u=0;l<=t;l++)for(let d=0;d<=e;d++,u++){let f=i[u];if(f>=1)continue;let p=n[u],m=d>0?n[u-1]:p,h=d<e?n[u+1]:p,g=l>0?n[u-s]:p,_=l<t?n[u+s]:p;r[u]=(r[u]+((m+h-2*p)*a+(g+_-2*p)*o-p*UT)*VT)*c*(1-f*.5)}let l=0;for(let e=0;e<n.length;e++){n[e]+=r[e]*VT;let t=Math.abs(n[e])+Math.abs(r[e])*.02;t<=l||(l=t)}return l}};function GT(e={}){return new Ee({roughness:.88,metalness:0,...e})}var KT=SC(GT({vertexColors:!0}));KT.userData.shared=!0;var qT=new F,JT=new K,YT=new De(0,0,0,`YXZ`),XT=new J,ZT=new J;function QT(e,t,n={}){let r=new L(t),i=e.getAttribute(`position`).count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b;return e.setAttribute(`color`,new U(a,3)),YT.set(n.rx??0,n.ry??0,n.rz??0),JT.setFromEuler(YT),XT.set(n.x??0,n.y??0,n.z??0),ZT.set(n.sx??1,n.sy??1,n.sz??1),e.applyMatrix4(qT.compose(XT,JT,ZT)),e}function $T(e){let t=sp(e,!1);if(!t)throw Error(`merge: несовместимые детали`);for(let t of e)t.dispose();return t}function eE(e){let t=new Set,n=new Set,r=[];e.traverse(e=>{let i=e;i.isMesh&&r.push(i),i.geometry&&i.geometry.dispose(),e.skeleton?.dispose(),e.isInstancedMesh&&e.dispose();let a=i.material;if(a){for(let e of Array.isArray(a)?a:[a])if(!e.userData.shared){n.add(e);for(let n of Object.values(e))n&&n.isTexture&&t.add(n)}}}),n.forEach(e=>e.dispose()),t.forEach(e=>{e.userData.shared||e.dispose()});for(let e of r)e.removeFromParent()}var tE=(e,t)=>(e.userData.gloss=t,e);function nE(e,t){for(let n of e){let e=n.getAttribute(`color`);QT(n,`#ffffff`,t),n.setAttribute(`color`,e)}return e}function rE(e,t){let r=[tE(QT(new n(.145,.34,4,12),e,{y:.128,rz:Math.PI/2,sx:.88,sz:1.06}),.3),tE(QT(new en(.149,.149,.13,12,1,!0),t,{y:.129,rz:Math.PI/2,sx:.885,sz:1.06}),.3),tE(QT(new qt(.44,.008,.016),`#0f1012`,{y:.258}),.5)];for(let e of[-1,1]){r.push(tE(QT(new tt(.105,.011,5,12,Math.PI),`#15171a`,{y:.235,z:e*.05,rx:e*.42}),.2));for(let t of[-.105,.105])r.push(tE(QT(new qt(.022,.17,.008),`#15171a`,{x:t,y:.16,z:e*.142,rx:e*-.28}),.2))}return r}function iE(e,t){let r=`#121418`,i=(e,t,n,r,i,a=.2)=>tE(QT(new qt(e,t,n),r,i),a),a=[tE(QT(new n(.135,.17,4,12),e,{y:.225,sz:.64}),.3),i(.262,.13,.15,e,{y:.075},.3),tE(QT(new tt(.128,.0065,4,16,Math.PI),r,{y:.268,z:.05}),.5),i(.268,.012,.156,t,{y:.13}),tE(QT(new n(.085,.07,3,10),t,{y:.14,z:.072,sx:1.1,sz:.55}),.3),i(.17,.007,.012,r,{y:.215,z:.112},.5),tE(QT(new tt(.035,.008,5,8,Math.PI),r,{y:.365,z:-.045}),.2)];for(let e of[-.07,.07])a.push(i(.05,.13,.014,r,{x:e*.85,y:.3,z:-.095,rx:.32})),a.push(i(.046,.12,.014,r,{x:e,y:.185,z:-.122,rx:.05})),a.push(i(.02,.11,.008,r,{x:e*1.35,y:.08,z:-.098,rx:-.4}));return a}var aE=[[0,0],[.028,0],[.033,.012],[.033,.07],[.029,.085],[.033,.1],[.033,.155],[.024,.187],[.0125,.207],[.0125,.222]];function oE(e,t,n=.75){let r=.2*n,i=aE.filter(([,e])=>e<r),a=aE.filter(([,e])=>e>=r),[o]=i[i.length-1],s=e=>new Le(e.map(([e,t])=>new z(e,t)),9);return[tE(QT(s([...i,[o,r]]),e,{}),.95),tE(QT(s([[o,r],...a]),`#8fa3ad`,{}),1),tE(QT(new en(.0155,.0155,.02,9),t,{y:.229}),.5)]}var sE=(e=`#d8d4c8`)=>[tE(QT(new pt(.11,12,9),e,{y:.11}),.55)];function cE(){return[...nE(rE(`#1d3f66`,`#c9c5b8`),{x:-1.36,z:.04,ry:.25}),...nE(iE(`#2f5d46`,`#264b39`),{x:-1.32,z:-.34,ry:.5,rx:-.12}),...nE(oE(`#b7cfdb`,`#2c64a8`,.8),{x:-.82,y:.466,z:.05}),...nE(oE(`#b7cfdb`,`#e9e9e6`,.45),{x:-.7,y:.466,z:-.04}),...nE(oE(`#e0607a`,`#e9e9e6`,.7),{x:-.6,y:.466,z:.09}),...nE(oE(`#b7cfdb`,`#2c64a8`,.9),{x:-1.03,z:.3}),...nE(oE(`#f0802a`,`#e9e9e6`,.7),{x:-.95,z:.36}),...nE(oE(`#9fb4be`,`#2c64a8`,.1),{x:.98,y:.033,z:.4,rz:Math.PI/2,ry:.7}),...nE(sE(),{x:.4,z:.02})]}var lE=`
  // интеграл импульсов ширины 2h с шагом 1 (импульс в целых точках)
  float sfPulse(float x, float h) {
    x += h;
    float f = floor(x);
    return f * 2.0 * h + min(x - f, 2.0 * h);
  }
  // доля пикселя (w периодов), закрытая линиями
  float sfWires(float x, float h, float w) {
    w = max(w, 0.002);
    return clamp((sfPulse(x + 0.5 * w, h) - sfPulse(x - 0.5 * w, h)) / w, 0.0, 1.0);
  }
  // −1…1 поперёк ближайшей нити (0 — середина)
  float sfAcross(float x, float h) {
    return clamp((x - floor(x + 0.5)) / h, -1.0, 1.0);
  }
`,uE={length:2.85,height:1.1,thickness:.2,profile:[0,.92,1.055,1.1,1.145,1.255,1.3],panels:[{u:[0,.0421,.0614,.0804,.1667,.2281,.3333,.5,.5442,.5811,.6667,.8161,.8561,.8961,1],cut:[[0,0,3.9,5.1,4.1,4.9,5.7],[0,0,4.1,16.3,5.9,.2,4.5],[0,0,7.6,20.8,8.8,1.4,7.8],[0,0,6.7,19,3.9,2.5,14.5],[0,0,.6,4.9,.8,.4,4.5],[0,0,.4,6.7,2,0,2.4],[0,0,.8,12.2,1.6,.2,3.9],[0,0,2.4,11,16.1,0,2.7],[0,0,29.6,35.5,31.8,.4,4.7],[0,0,25.7,19.8,14.9,.2,3.9],[0,0,.2,4.5,1,.8,15.7],[0,0,24.3,32.7,31,1,4.3],[0,0,32.5,38.6,23.3,1.4,20.8],[0,0,25.3,25.9,34.1,4.1,14.3],[0,0,4.5,5.1,4.7,3.5,4.1]]},{u:[0,.1667,.313,.3333,.3547,.3968,.4572,.5,.5509,.6435,.8333,1],cut:[[0,0,5.7,6.3,5.3,5.1,6.3],[0,0,1.2,4.7,.2,0,4.1],[0,0,16.9,5.3,1.2,.4,4.3],[0,0,21.2,23.7,22.2,.2,3.7],[0,0,23.9,27.5,16.9,.2,2.9],[0,0,17.3,14.1,4.3,.4,6.1],[0,0,15.7,32.7,20.8,1.6,4.9],[0,0,20.4,33.1,28.2,.4,3.1],[0,0,12.7,22.7,9,0,2.7],[0,0,.4,3.7,0,.6,7.3],[0,0,2.2,12.4,.8,.2,4.5],[0,0,4.9,5.9,5.1,4.3,5.7]]},{u:[0,.0358,.0544,.1667,.3053,.3232,.4568,.4747,.4926,.5856,.6667,.8333,.927,1],cut:[[0,0,3.9,5.9,5.3,5.3,5.7],[0,0,7.1,19.4,8.4,.2,3.5],[0,0,.6,5.9,2,.6,3.7],[0,0,.2,3.1,0,.2,4.7],[0,0,2,12.9,1.4,.4,4.5],[0,0,10,14.7,1.4,.4,4.9],[0,0,22.4,19.8,21,.8,4.3],[0,0,19.4,17.6,5.1,.4,4.5],[0,0,3.9,5.1,1,0,3.5],[0,0,2.7,9.8,2,.2,3.7],[0,0,0,2.5,0,.2,3.9],[0,0,16.7,29.8,4.9,.4,7.6],[0,0,28.2,32,18.8,.2,4.3],[0,0,5.1,5.7,4.1,3.9,5.3]]},{u:[0,.1667,.2095,.2786,.32,.5,.6372,.7737,.8116,.8333,.9067,.9418,1],cut:[[0,0,5.1,6.1,4.7,4.3,5.9],[0,0,.2,3.9,.2,.2,4.3],[0,0,5.1,18,2.7,.2,4.5],[0,0,23.5,26.1,21.2,.4,4.1],[0,0,.8,8.4,.4,.4,4.1],[0,0,.4,4.7,.6,0,3.3],[0,0,0,3.1,0,1,13.5],[0,0,12.5,16.9,2,0,2.4],[0,0,20.2,23.5,23.7,0,3.3],[0,0,18.6,19.2,11.4,0,3.1],[0,0,6.7,18.2,3.5,0,3.1],[0,0,5.5,19.4,5.5,.2,4.1],[0,0,5.5,5.7,4.9,5.3,6.1]]}]},dE=uE.length,fE=uE.height,pE=uE.thickness,mE=1.5,hE=.014;function gE(){let e=_n();return e.map(([t,n],r)=>{let[i,a]=e[(r+1)%e.length],o=Math.hypot(i-t,a-n),s=(i-t)/o,c=(a-n)/o;return{index:r,x:t,z:n,dx:s,dz:c,ox:c,oz:-s,length:o}})}var _E=e=>[e%4*256,512+Math.floor(e/4)*256,256,256],vE=[{run:0,at:4.05,cell:[0,0,1024,256],width:4.3,height:1.07,y:.04},{run:0,at:12.95,cell:_E(0),width:1.05,height:1.05,y:.02},{run:6,at:6.5,cell:[0,256,1024,256],width:4.3,height:1.07,y:.04},{run:6,at:18.6,cell:_E(4),width:.95,height:.95,y:.08},{run:6,at:25.8,cell:_E(1),width:1.1,height:1.1,y:0},{run:4,at:3.4,cell:_E(6),width:1.1,height:1.1,y:0},{run:4,at:12.9,cell:_E(2),width:.95,height:.95,y:.08},{run:2,at:6.2,cell:_E(3),width:1.1,height:1.1,y:0},{run:2,at:15,cell:_E(5),width:.95,height:.95,y:.06},{run:2,at:24.4,cell:_E(7),width:1.05,height:1.05,y:.03}],yE=-20;function bE(e){let t=sn(e+71),n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=-1,d=gE();function p(e){let t=d[(e.index+d.length-1)%d.length],l=fE-.012,u=(t,s,l)=>(n.push(t,l,s),r.push(.5,.55/uE.panels.length),i.push(.6,.6,.6),a.push(-9,-9),o.push(0,0,0,0),c.push(e.index),n.length/3-1),f=(t,n)=>[e.x+t.ox*n,e.z+t.oz*n],p=[e.x+(t.ox+e.ox)*.02,e.z+(t.oz+e.oz)*.02],m=f(t,pE-.01),h=f(e,pE-.01);s.push(u(...p,l),u(...h,l),u(...m,l));let g=[u(...m,0),u(...m,l),u(...h,l),u(...h,0)];s.push(g[0],g[1],g[2],g[0],g[2],g[3]);let _=[u(...p,0),u(...p,l),u(...h,l),u(...h,0),u(...m,l),u(...m,0)];for(let e of _)a[e*2]=yE;s.push(_[0],_[2],_[1],_[0],_[3],_[2],_[0],_[1],_[4],_[0],_[4],_[5])}for(let e of d){l.push(s.length),p(e);let d=Math.max(1,Math.round(e.length/dE)),f=e.length/d;for(let l=0;l<d;l++){let d=t.int(0,uE.panels.length-1);d===u&&(d=(d+1)%uE.panels.length),u=d;let p=uE.panels[d],m=f<dE*.85?f/dE:1,h=f-hE,g=l*f+hE/2,_=t.range(.86,1.1),v=t.range(0,.007),y=t.range(-.006,.004),b=[];p.u.forEach((e,t)=>{e<m-.02&&b.push({u:e,cut:p.cut[t]})}),b.push({u:m,cut:p.cut[p.u.length-1]});let x=vE.find(t=>t.run===e.index&&g<t.at+t.width/2&&g+h>t.at-t.width/2),S=x?.cell??[0,0,0,0],C=(t,s,l,u,f,p)=>{n.push(e.x+e.dx*l+e.ox*u,f,e.z+e.dz*l+e.oz*u);let m=Math.min(Math.max(s/mE,.004),.996);return r.push(Math.min(Math.max(t,.001),.999),(d+m)/uE.panels.length),i.push(_*p,_*p,_*p),x?a.push((l-x.at)/x.width+.5,(s-x.y)/x.height):a.push(-9,-9),o.push(S[0]/1024,1-(S[1]+S[3])/1024,S[2]/1024,S[3]/1024),c.push(e.index+Math.min(.999,Math.max(0,l/e.length))),n.length/3-1},w=(e,t)=>{if(e<fE-1e-6)return[t+v*e/fE,e+y*e/fE];let n=fE+y;return Math.abs(e-fE)<1e-6?[t*.72+v,n-t*.72]:e<fE+pE-1e-6?[e-fE+v,n-t]:[pE-t*.72,n-t*.72]},T=n.length/3,E=uE.profile.length;for(let e of b){let t=g+e.u/m*h;uE.profile.forEach((n,r)=>{let[i,a]=w(n,e.cut[r]/1e3);C(e.u,n,t,i,a,1)})}for(let e=0;e+1<b.length;e++)for(let t=0;t+1<E;t++){let n=T+e*E+t;s.push(n,n+E,n+E+1,n,n+E+1,n+1)}let D=C(0,fE,g,pE,fE+y,.9),O=C(m,fE,g+h,pE,fE+y,.9),k=C(m,0,g+h,pE,0,.9),A=C(0,0,g,pE,0,.9);for(let e of[D,O,k,A])a[e*2]=-9;s.push(D,O,k,D,k,A);for(let e of[0,1]){let t=g+e*h,n=b[e?b.length-1:0].cut,r=[...uE.profile.map((r,i)=>{let[a,o]=w(r,n[i]/1e3);return C(e?m:0,r,t,a,o,.3)}),C(e?m:0,0,t,pE,0,.3)];for(let e of r)a[e*2]=yE;for(let t=1;t+1<r.length;t++)e?s.push(r[0],r[t+1],r[t]):s.push(r[0],r[t],r[t+1])}let j=[C(.5,.05,g+h,.05,0,.18),C(.5,.05,g+h+hE,.05,0,.18),C(.5,.05,g+h+hE,.05,fE-.05,.18),C(.5,.05,g+h,.05,fE-.05,.18)];for(let e of j)a[e*2]=-9;s.push(j[0],j[1],j[2],j[0],j[2],j[3]);let M=[0,hE,hE,0].map((e,t)=>C(.5,.05,g+h+e,pE,t<2?0:fE-.012,.45));for(let e of M)a[e*2]=-9;s.push(M[0],M[2],M[1],M[0],M[3],M[2])}}let m=new f;return m.setAttribute(`position`,new U(new Float32Array(n),3)),m.setAttribute(`uv`,new U(new Float32Array(r),2)),m.setAttribute(`color`,new U(new Float32Array(i),3)),m.setAttribute(`aPaint`,new U(new Float32Array(a),2)),m.setAttribute(`aPaintRect`,new U(new Float32Array(o),4)),m.setAttribute(`aRing`,new U(new Float32Array(c),1)),m.setIndex(s),l.push(s.length),m.userData.starts=l,m.computeVertexNormals(),m}var xE={from:1.03,to:1.07,lift:.45},SE=.8;function CE(e,t){Pc(e.uniforms),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Ac}`).replace(`#include <project_vertex>`,`#include <project_vertex>\n${jc}\nif (aPaint.x < -15.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${Mc}`).replace(`#include <opaque_fragment>`,`
      float sfEdge = smoothstep(${t.from.toFixed(2)}, ${t.to.toFixed(2)}, vFadeAt.y);
      diffuseColor.a = sfShow(sfEdge * ${t.lift.toFixed(2)}, sfHole(${Nc.board}, 0.0));
      // уличная сторона: прожекторы на неё не светят, и четверть чёрного на тёмном асфальте не видна вовсе. Свет окон и
      // фонарей с улицы нарастает вместе с прозрачностью — у плотного борта его нет, и при переходе ничего не прыгает
      outgoingLight += diffuseColor.rgb * ${SE.toFixed(2)} * (1.0 - sfEdge) * vFace * smoothstep(1.0, ${Sc.near.toFixed(2)}, vSide);
      #include <opaque_fragment>`)}function wE(e){let t=vT(`wall_c`,{color:!0,anisotropy:8}),n=vT(`wall_n`,{anisotropy:8}),r=vT(`graffiti`,{color:!0,anisotropy:8}),i=new Ee({map:t,normalMap:n,vertexColors:!0,roughness:1,metalness:0});return i.defines={...i.defines,USE_PACKED_NORMALMAP:``},yT(i,[t,n,r]),i.onBeforeCompile=t=>{t.uniforms.tPaint={value:r},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aPaint;
attribute vec4 aPaintRect;
varying vec2 vPaint;
varying vec4 vPaintRect;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPaint = aPaint;
vPaintRect = aPaintRect;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tPaint;
varying vec2 vPaint;
varying vec4 vPaintRect;`).replace(`#include <color_fragment>`,`
        float sfTone = dot(diffuseColor.rgb, vec3(0.333));
        #include <color_fragment>
        vec2 sfIn = step(vec2(0.002), vPaint) * step(vPaint, vec2(0.998));
        vec4 sfPaint = texture2D(tPaint, vPaintRect.xy + clamp(vPaint, 0.004, 0.996) * vPaintRect.zw);
        sfPaint.a *= sfIn.x * sfIn.y;
        // краска повторяет пятна бетона: в потёках и у земли темнее
        diffuseColor.rgb = mix(diffuseColor.rgb, sfPaint.rgb * clamp(0.3 + sfTone * 3.6, 0.3, 1.1), sfPaint.a);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(texture2D(normalMap, vNormalMapUv).b, 0.55, sfPaint.a * 0.7);`),e&&CE(t,xE)},i.customProgramCacheKey=()=>e?`sf-court-wall-see`:`sf-court-wall`,i}function TE(e){let t=bE(e);return al(`courtWalls`,t,t.userData.starts,wE(!1),wE(!0))}var EE=.1,DE=un.fencePlane,OE=.115,kE=.0044,AE=.16,jE=.0032,ME=-.12,NE=-.05;function PE(){let e=new w({color:`#3a3f45`,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0});e.defines={...e.defines,USE_UV:``};let t=OE/Math.SQRT2;return e.onBeforeCompile=e=>{e.uniforms.uSeeBall=Lc.uSeeBall,Pc(e.uniforms),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nattribute float aKind;\nattribute float aSway;\nvarying float vKind;\nvarying float vGlint;\n${zc}\n${Ac}`).replace(`#include <project_vertex>`,`#include <project_vertex>\n${Bc}\n${jc}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed -= normal * aSway;
vKind = aKind;
vGlint = abs(aSway);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying float vKind;\nvarying float vGlint;\n${lE}\n${Vc}\n${Mc}\nuniform float uWire;`).replace(`#include <map_fragment>`,`
      bool sfNet = vKind > 0.5;
      vec2 sfG = sfNet ? vUv / ${AE.toFixed(5)} : vec2(vUv.x + vUv.y, vUv.x - vUv.y) * ${(Math.SQRT1_2/t).toFixed(6)};
      vec2 sfWd = sfNet ? fwidth(vUv) / ${AE.toFixed(5)} : vec2(fwidth(vUv.x + vUv.y), fwidth(vUv.x - vUv.y)) * ${(Math.SQRT1_2/t).toFixed(6)};
      float sfH = sfNet ? ${(jE/2/AE).toFixed(6)} : ${(kE/2/t).toFixed(6)};
      float sfA = sfWires(sfG.x, sfH, sfWd.x);
      float sfB = sfWires(sfG.y, sfH, sfWd.y);
      // круглая проволока: середина светлее краёв, одна нить поверх другой
      float sfNear = 1.0 - smoothstep(0.02, 0.12, max(sfWd.x, sfWd.y));
      float sfRound = mix(1.0, 1.5 - 0.95 * abs(sfB > sfA ? sfAcross(sfG.y, sfH) : sfAcross(sfG.x, sfH)), sfNear);
      diffuseColor.rgb *= sfRound * (sfNet ? 0.42 : 1.0);
      // мокрая проволока качнулась — поймала прожектор
      float sfGlint = min(1.0, vGlint * 9.0);
      diffuseColor.rgb += vec3(0.15, 0.16, 0.18) * sfGlint;
      // не больше 1: в HDR-кадре лишняя непрозрачность дала бы отрицательный цвет
      diffuseColor.a = min(1.0, (1.0 - (1.0 - sfA) * (1.0 - sfB)) * (sfNet ? 0.8 : 1.15 + 0.35 * sfGlint)) * sfSee();
      // ближнее полотно — едва заметные нити: сквозь него видно всю игру; мяч ударил в сетку — волна проступает, как на дальней
      if (vSide < 0.999) diffuseColor.a *= mix(uWire * max(sfGlint, sfShow(${ME.toFixed(2)}, sfHole(${Nc.pipe}, 1.0))), 1.0, smoothstep(0.9, 1.0, vSide));
      if (diffuseColor.a < 0.004) discard;`)},e.customProgramCacheKey=()=>`sf-wire`,e}function FE(e){let t=new Ee({vertexColors:!0,roughness:.5,metalness:.35});return e&&(t.onBeforeCompile=e=>{Pc(e.uniforms),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Ac}`).replace(`#include <project_vertex>`,`#include <project_vertex>\n${jc}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${Mc}\nuniform float uWire;`).replace(`#include <opaque_fragment>`,`
        float sfLens = mix(0.35, 1.0, smoothstep(2.5, 9.0, length(vFadeAt - cameraPosition)));
        float sfThin = smoothstep(0.9, 1.0, vSide);
        diffuseColor.a = sfShow(${NE.toFixed(2)}, sfHole(${Nc.pipe}, 1.0 - sfThin)) * mix(sfLens * uWire, 1.0, sfThin);
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>`sf-court-steel-see`),t}var IE=7,LE=.36;function RE(e,t){let n=[],r=[],i=[],a=[],o=[],s=[];for(let t of e){let{nx:e,ny:c,dx:l,dy:u}=t.field;t.at=n.length/3;for(let d=0,f=0;d<=c;d++)for(let c of d===t.seam?[0,1]:[+(d>t.seam)]){for(let s=0;s<=e;s++)n.push(t.ax+t.dx*l*s,t.y0+u*d,t.az+t.dz*l*s),r.push(l*s,t.y0+u*d),i.push(-t.ox,0,-t.oz),a.push(c),o.push(t.run+Math.min(.999,s/e));if(f>0&&(d!==t.seam||c!==1))for(let n=0;n<e;n++){let r=t.at+(f-1)*(e+1)+n;s.push(r,r+1,r+e+2,r,r+e+2,r+e+1)}f++}}let c=new f;c.setAttribute(`position`,new U(new Float32Array(n),3)),c.setAttribute(`uv`,new U(new Float32Array(r),2)),c.setAttribute(`normal`,new U(new Float32Array(i),3)),c.setAttribute(`aKind`,new U(new Float32Array(a),1)),c.setAttribute(`aRing`,new U(new Float32Array(o),1)),c.setAttribute(`aSway`,new U(new Float32Array(a.length),1).setUsage(Ae)),c.setIndex(s);let l=new V(c,t);return l.renderOrder=4,l.layers.set(3),l}function zE(){let e=new Ct;e.name=`courtFence`;let t=[],n=[],r=`#26292d`,i=`#2f3338`,a=Y.fenceTopSide,o=gE();for(let e of o){let s=Math.abs(e.dz)<.01,c=[];t.push(c);let l=EE*Math.tan(Math.PI/8),u=e.x+e.ox*EE-e.dx*l,d=e.z+e.oz*EE-e.dz*l,f=e.length+l*2,p=t=>[u+e.dx*t,d+e.dz*t],[m,h]=p(f),g=-Math.atan2(e.dz,e.dx),_=Y.boardHeight-.04,v=Math.max(1,Math.round(f/2.85)),y=Y.boardHeight+.03,b=Math.round((a-y)/LE),x=(a-y)/b,S=b+(s?Math.round((Y.fenceTopEnd-a)/x):0),C=v*IE,w=new WT(C,S,f/C,x,(e,t)=>t===0||e===0||e===C?1:t===S?.9:t===b?.55:e%IE===0&&t<b?.6:0),T=EE-DE;n.push({run:e.index,field:w,ax:u-e.ox*T,az:d-e.oz*T,dx:e.dx,dz:e.dz,ox:e.ox,oz:e.oz,len:f,y0:y,height:S*x,at:0,seam:b});let E=(e,t,n,r=6)=>c.push(QT(new en(e,e,f,r,1,!0),n,{x:(u+m)/2,y:t,z:(d+h)/2,rz:Math.PI/2,ry:g}));E(.026,a,i,8),E(.012,Y.boardHeight+.05,r,5),s&&E(.006,Y.fenceTopEnd,r,4);for(let t=0;t<v;t++){let[n,l]=p(t/v*f),u=s||Math.abs(o[(e.index+7)%8].dz)<.01,d=t===0&&u||s?Y.fenceTopEnd:a+.05,m=Math.min(d,a+.05)-_;c.push(QT(new en(.032,.034,m,8),r,{x:n,y:_+m/2,z:l})),c.push(QT(new en(.07,.075,.02,6),i,{x:n,y:Y.boardHeight+.008,z:l})),d>a+.1&&c.push(QT(new en(.014,.02,d-a,5),r,{x:n,y:(d+a)/2,z:l}))}}let s=-(Y.halfWidth+EE+.035);t[o.find(e=>e.ox<-.9).index].push(...nE(iE(`#5e1a1d`,`#431316`),{x:s-.09,y:1.34,z:9.75,ry:-Math.PI/2+.15,rz:.05}),...nE(iE(`#26323f`,`#1b2430`),{x:s-.09,y:1.27,z:13.1,ry:-Math.PI/2-.2,rz:-.08}));let c=$T(t.map((e,t)=>{let n=$T(e);return n.setAttribute(`aRing`,new U(new Float32Array(n.getAttribute(`position`).count).fill(t+.5),1))})),l=[];for(let e=0,n=c.getAttribute(`aRing`),r=c.getIndex(),i=0;e<t.length;e++){let t=i;for(;i<r.count&&Math.floor(n.getX(r.getX(i)))===e;)i++;l.push(i-t)}let u=al(`courtPosts`,c,sl(l),FE(!1),FE(!0));for(let e of u.group.children)e.castShadow=!0;let d=RE(n,PE());e.add(u.group,d);let f=(e,t,n)=>{let r=t.now.y-e.y0;if(r<-.15||r>e.height+.15)return;let i=t.now.x-e.ax,a=t.now.z-e.az,o=i*e.dx+a*e.dz;if(o<0||o>e.len)return;let s=i*e.ox+a*e.oz+rn.radius;if(s>0&&s<.6&&e.field.press(o,r,s*1.5),!t.turned)return;let c=t.before.x*e.ox+t.before.z*e.oz,l=(t.was.x-e.ax)*e.ox+(t.was.z-e.az)*e.oz+rn.radius;c>1&&l<.3&&l+c*n>-.03&&e.field.press(o,r,Math.min(.2,.03+c*.01))};return{group:e,update(e,t){if(!(e>0))return;let r=t.now.y>Y.boardHeight&&(Math.abs(t.now.x)>Y.halfWidth-1.6||Math.abs(t.now.z)>Y.halfLength-1.6),i=d.geometry.getAttribute(`aSway`),a=i.array;for(let o of n){r&&f(o,t,e);let n=o.field;if(!n.awake)continue;t.jumped?n.calm():n.update(e);let s=n.nx+1;for(let e=0,t=o.at;e<n.d.length;e++){if(e===(o.seam+1)*s)for(let r=0;r<s;r++)a[t++]=n.d[e-s+r];a[t++]=n.d[e]}i.needsUpdate=!0}}}}var BE=11*Math.PI*2,VE=.045,HE=class{value={x:0,y:0,z:0,w:0};dx=0;dy=0;dz=0;size=0;age=9;get active(){return this.size>0}hit(e,t,n,r,i){let a=Math.hypot(e,t,n),o=Math.min(VE,r*.0032);a>1e-6&&o>this.size*Math.exp(-6*this.age)&&Number.isFinite(i)&&(this.dx=e/a,this.dy=t/a,this.dz=n/a,this.size=o,this.age=0,this.value.w=i)}update(e){if(!this.size||!(e>0))return;this.age+=e,this.age>1.1&&(this.size=0);let t=this.size*Math.sin(this.age*BE+.6)*Math.exp(-6*this.age);this.value.x=this.dx*t,this.value.y=this.dy*t,this.value.z=this.dz*t}offset(e,t,n,r){let i=this.value,a=Math.min(1,Math.max(0,t/2)),o=.3+.7*Math.exp(-.9*(e-i.w)*(e-i.w)),s=a*Math.sqrt(a)*o,c=Math.max(0,Math.min(1,(t-1.6)*3))*Math.max(0,1-e*e/2.25)*Math.exp(-2*n);r.x=i.x*s,r.y=i.y*c,r.z=i.z*s}},UE=`
  vec3 sfShake(vec3 p, float depth, vec4 s) {
    float up = clamp(p.y * 0.5, 0.0, 1.0);
    float side = p.x - s.w;
    float k = up * sqrt(up) * (0.3 + 0.7 * exp(-0.9 * side * side));
    float bow = clamp((p.y - 1.6) * 3.0, 0.0, 1.0) * max(0.0, 1.0 - p.x * p.x / 2.25) * exp(-2.0 * depth);
    return vec3(s.x * k, s.y * bow, s.z * k);
  }
`,WE=1/120,GE=9.81,KE=Math.exp(-2.1*WE),qE=3,JE=.06,YE=class{bounds;nu;nv;count;pos;prev;free;home;rest;restU;restV;constructor(e,t){this.bounds=t;let{nu:n,nv:r}=e;this.nu=n,this.nv=r,this.count=(n+1)*(r+1),this.pos=new Float32Array(this.count*3),this.free=new Uint8Array(this.count);for(let t=0,i=0;t<=r;t++)for(let a=0;a<=n;a++,i++)this.pos.set(e.at(a/n,t/r),i*3),this.free[i]=+!e.tied(a,t);this.prev=this.pos.slice(),this.home=this.pos.slice(),this.rest=this.pos.slice(),this.restU=e.lu/n,this.restV=e.lv/r}keep(){this.rest.set(this.pos),this.prev.set(this.pos)}reset(){this.pos.set(this.rest),this.prev.set(this.rest)}copyRest(e){this.rest.set(e.rest),this.reset()}integrate(){let{pos:e,prev:t,free:n,home:r}=this,i=GE*WE*WE,{floor:a,maxZ:o}=this.bounds,s=0;for(let c=0,l=0;c<this.count;c++,l+=3){if(!n[c]){e[l]=r[l],e[l+1]=r[l+1],e[l+2]=r[l+2];continue}let u=e[l],d=e[l+1],f=e[l+2],p=u-t[l],m=d-t[l+1],h=f-t[l+2],g=p*p+m*m+h*h;g>s&&(s=g);let _=g>.0625?KE*.25/Math.sqrt(g):KE;t[l]=u,t[l+1]=d,t[l+2]=f,e[l]=u+p*_,e[l+1]=d+m*_-i,e[l+2]=Math.min(o,f+h*_),e[l+1]<a&&(e[l+1]=a,t[l]=u+p*.4,t[l+2]=f+h*.4)}return s}solve(){let{nu:e,nv:t}=this,n=e+1;for(let r=0;r<qE;r++)for(let r=0,i=0;r<=t;r++)for(let a=0;a<=e;a++,i++)a<e&&this.link(i,i+1,this.restU),r<t&&this.link(i,i+n,this.restV)}link(e,t,n){let r=this.free[e],i=this.free[t],a=r+i;if(!a)return;let o=this.pos,s=e*3,c=t*3,l=o[c]-o[s],u=o[c+1]-o[s+1],d=o[c+2]-o[s+2],f=Math.sqrt(l*l+u*u+d*d);if(f<1e-6)return;let p=(f-n)/f/a*(f>n?.92:JE);r&&(o[s]+=l*p,o[s+1]+=u*p,o[s+2]+=d*p),i&&(o[c]-=l*p,o[c+1]-=u*p,o[c+2]-=d*p)}press(e,t,n,r,i,a){let o=this.pos,s=+(i===0),c=i===2?1:2,l=s===0?e:t,u=c===1?t:n,d=i===0?e:i===1?t:n,f=r*r,p=!1;for(let e=0,t=0;e<this.count;e++,t+=3){let n=o[t+s]-l,r=o[t+c]-u,m=n*n+r*r;if(m>=f||!this.free[e])continue;let h=d*a+Math.sqrt(f-m);o[t+i]*a<h&&(o[t+i]=h*a,p=!0)}if(p&&i===2)for(let e=2;e<o.length;e+=3)o[e]>this.bounds.maxZ&&(o[e]=this.bounds.maxZ);return p}push(e,t,n,r,i,a=.35){let o=this.pos;for(let s=0,c=0;s<this.count;s++,c+=3){if(!this.free[s])continue;let l=(o[c]-e)**2+(o[c+1]-t)**2+(o[c+2]-n)**2;this.prev[c+r]-=i*WE*Math.exp(-l/(a*a))}}get sane(){let e=0;for(let t=0;t<this.pos.length;t++)e+=this.pos[t];return Number.isFinite(e)}},XE=Y.goal,ZE=XE.halfWidth,QE={roof:un.roofDepth,roofY:un.roofY,foot:un.footDepth,cell:.115},$E=un.roofY-.05,eD={floor:.012,maxZ:Y.halfLength-XE.line-.012},tD=(e,t)=>.034*Math.sin(e*19+t)*Math.sin(e*7.3+t*2.1)*Math.min(1,e*8,(1-e)*8),nD=e=>({nu:6,nv:13,lu:.93,lv:2.06,at:(t,n)=>{let r=Math.max(eD.floor,(XE.height-.03+(un.roofY-XE.height+.02)*t)*(1-n));return[e*ZE,r,t*dn(r)]},tied:(e,t)=>e===0||e===6||t===0||t===13&&e%3==0,axis:0,out:e}),rD=[{nu:20,nv:5,lu:ZE*2*1.05,lv:un.roofDepth*1.09,at:(e,t)=>[(e*2-1)*ZE+tD(e,t*1.3),XE.height-.03+($E-XE.height+.03)*t,t*un.roofDepth],tied:(e,t)=>e===0||e===20||t===0||t===5,axis:1,out:1},{nu:20,nv:14,lu:ZE*2*1.085,lv:2.16,at:(e,t)=>{let n=Math.max(eD.floor,$E*(1-t));return[(e*2-1)*ZE+tD(e,1.3+t*2)*(1+t),n,dn(n)]},tied:(e,t)=>e===0||e===20||t===0||t===14&&e%5==0,axis:2,out:1},nD(-1),nD(1)],iD=.03,aD=(.02*WE)**2,oD=5,sD=null;function cD(){if(sD)return sD;sD=rD.map(e=>new YE(e,eD));for(let e of sD){for(let t=0;t<360;t++)e.integrate(),e.solve();e.keep()}return sD}var lD=class{ballRadius;sheets;awake=!1;due=0;quiet=0;age=0;bx={x:0,y:-9,z:0};off={x:0,y:0,z:0};constructor(e){this.ballRadius=e;let t=cD();this.sheets=rD.map((e,n)=>{let r=new YE(e,eD);return r.copyRest(t[n]),r})}get nodes(){return this.sheets.reduce((e,t)=>e+t.count,0)}wake(){this.awake=!0,this.quiet=this.age=0}calm(){if(this.awake){for(let e of this.sheets)e.reset();this.awake=!1}}push(e,t,n){Number.isFinite(e+t+n)&&(this.sheets[1].push(Math.min(ZE,Math.max(-ZE,e)),Math.min(XE.height,Math.max(0,t)),dn(t),2,Math.min(18,Math.max(0,n))),this.wake())}update(e,t,n,r){if(!(e>0))return;let i=Math.abs(n.x)<ZE+.45&&n.y>-1&&n.y<XE.height+.5&&n.z>-.3&&n.z<1.3;if(i&&Math.abs(n.x-t.x)+Math.abs(n.y-t.y)+Math.abs(n.z-t.z)>.001&&this.wake(),r.active&&this.wake(),!this.awake)return;this.due=Math.min(this.due+e,WE*6),this.age+=e;let a=Math.floor(this.due/WE);if(!a)return;this.due-=a*WE,this.tie(r);let o=0;for(let e=1;e<=a;e++){let r=e/a,s=this.bx;s.x=t.x+(n.x-t.x)*r,s.y=t.y+(n.y-t.y)*r,s.z=t.z+(n.z-t.z)*r;for(let e of this.sheets)o=Math.max(o,e.integrate()),e.solve();i&&this.touch(s)}this.quiet=o<aD?this.quiet+e:0,(this.quiet>.35||this.age>oD)&&(this.awake=!1);for(let e of this.sheets)e.sane||e.reset()}touch(e){let t=this.ballRadius+iD,n=this.sheets[0],r=this.sheets[1],i=this.sheets[e.x<0?2:3],a=e.x<0?-1:1;e.z<=0||(e.y>un.roofY-.08?n.press(e.x,e.y,e.z,t,1,-1):Math.abs(e.x)>=ZE?i.press(e.x,e.y,e.z,t,0,a>0?-1:1):(r.press(e.x,e.y,e.z,t,2,1),i.press(e.x,e.y,e.z,t,0,a),n.press(e.x,e.y,e.z,t,1,1)))}tie(e){for(let t=0;t<this.sheets.length;t++){let n=this.sheets[t],r=sD[t];for(let t=0,i=0;t<n.count;t++,i+=3){if(n.free[t])continue;let a=r.home[i],o=r.home[i+1],s=r.home[i+2];e.offset(a,o,s,this.off),n.home[i]=a+this.off.x,n.home[i+1]=o+this.off.y,n.home[i+2]=s+this.off.z}}}write(e,t,n,r){let i=n*3;for(let n=0;n<this.sheets.length;n++){let{nu:a,nv:o,pos:s}=this.sheets[n],c=a+1,{axis:l,out:u}=rD[n];for(let n=0,d=0;n<=o;n++)for(let f=0;f<=a;f++,d++,i+=3){let p=d*3;e[i]=s[p],e[i+1]=s[p+1],e[i+2]=r*(XE.line+s[p+2]);let m=(f>0?d-1:d)*3,h=(f<a?d+1:d)*3,g=(n>0?d-c:d)*3,_=(n<o?d+c:d)*3,v=s[h]-s[m],y=s[h+1]-s[m+1],b=s[h+2]-s[m+2],x=s[_]-s[g],S=s[_+1]-s[g+1],C=s[_+2]-s[g+2],w=y*C-b*S,T=b*x-v*C,E=v*S-y*x,D=Math.sqrt(w*w+T*T+E*E);if(D>1e-9){let e=((l===0?w:l===1?T:E)*u<0?-1:1)/D;w*=e,T*=e,E*=e}else w=l===0?u:0,T=l===1?u:0,E=l===2?u:0;t[i]=w,t[i+1]=T,t[i+2]=r*E}}}};function uD(e,t){let n=[],r=[],i=e;for(let e of rD){let{nu:a,nv:o,lu:s,lv:c}=e,[l,u,d]=e.at(.5,.5),[f,p,m]=e.at(.6,.5),[h,g,_]=e.at(.5,.6),v=[(p-u)*(_-d)-(m-d)*(g-u),(m-d)*(h-l)-(f-l)*(_-d),(f-l)*(g-u)-(p-u)*(h-l)][e.axis]*e.out*t<0;for(let e=0;e<=o;e++)for(let t=0;t<=a;t++){if(n.push(t/a*s/QE.cell,e/o*c/QE.cell),t===a||e===o)continue;let l=i+e*(a+1)+t,u=l+1,d=l+a+1,f=d+1;v?r.push(l,f,u,l,d,f):r.push(l,u,f,l,f,d)}i+=(a+1)*(o+1)}return{uv:n,index:r}}var dD=Y.goal,fD=.05,pD=.021;function mD(e,t,n,r){let i=e.getAttribute(`uv`);for(let e=0;e<i.count;e++)i.setXY(e,i.getX(e)*t/.7+r*.37,i.getY(e)*Math.PI*2*n/.7+r*.61);return e}function hD(e,t,n,r=8,i=e.length>2?e.length*3:1){let a=new st(e,!1,`centripetal`),o=a.getLength();return mD(new Qe(a,i,t,r,!1),o,t,n)}function gD(){let e=[],t=dD.halfWidth,{roof:n,roofY:r,foot:i}=QE,a=1;for(let o of[-1,1]){let s=(e,t,n)=>new J(e,t,o*(dD.line+n));for(let c of[-t,t]){e.push(hD([s(c,0,0),s(c,dD.height+fD*.6,0)],fD,a++,12,4)),e.push(hD([s(c,r+.02,0),s(c,r+.01,n-.16),s(c,r-.05,n-.03),...[.18,.6,1.1,1.5].map(e=>s(c,r-e,dn(r-e))),s(c,pD,i)],pD,a++),hD([s(c,pD,0),s(c,pD,i)],pD,a++));let t=new en(.095,.1,.016,10);t.translate(c,.008,o*dD.line),e.push(mD(t,.1,.1,a++))}e.push(hD([s(-t-fD,dD.height,0),s(t+fD,dD.height,0)],fD,a++,12,8)),e.push(hD([s(-t,r-.05,n-.03),s(0,r-.065,n-.03),s(t,r-.05,n-.03)],pD,a++)),e.push(hD([s(-t,pD,i),s(t,pD,i)],pD,a++))}let o=sp(e,!1);if(!o)throw Error(`ворота: несовместимые детали`);for(let t of e)t.dispose();return o}function _D(e){let t=vT(`steel_c`,{color:!0,repeat:!0,anisotropy:4}),n=new Ee({map:t,roughness:.42,metalness:0});return yT(n,[t]),n.onBeforeCompile=t=>{t.uniforms.uShake=e,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\nuniform vec4 uShake[2];\nvarying vec3 vPlace;\n${UE}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\ntransformed += sfShake(position, abs(position.z) - ${dD.line.toFixed(1)}, position.z < 0.0 ? uShake[0] : uShake[1]);\nvPlace = position;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPlace;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        float sfWorn = sin(vPlace.x * 2.3 + vPlace.z) * sin(vPlace.y * 3.1 + vPlace.x * 1.7) + 0.55 * exp(-vPlace.y * 3.0);
        diffuseColor.rgb = mix(max(diffuseColor.rgb, vec3(0.5, 0.5, 0.48)), diffuseColor.rgb, smoothstep(0.25, 0.6, sfWorn));`)},n.customProgramCacheKey=()=>`sf-goal-frame`,n}var vD=.0052;function yD(){let e=new w({color:`#d2d0c8`,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0});return e.defines={...e.defines,USE_UV:``},e.onBeforeCompile=e=>{e.uniforms.uSeeBall=Lc.uSeeBall,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${zc}`).replace(`#include <project_vertex>`,`#include <project_vertex>\n${Bc}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${lE}\n${Vc}`).replace(`#include <map_fragment>`,`
      vec2 sfWd = fwidth(vUv);
      const float sfH = ${(vD/2/QE.cell).toFixed(5)};
      // на перекрестьях — узлы
      vec2 sfCell = abs(vUv - floor(vUv + 0.5));
      float sfTie = exp(-dot(sfCell, sfCell) * 520.0);
      float sfKnot = 1.0 + 1.1 * sfTie;
      float sfA = sfWires(vUv.x, sfH * sfKnot, sfWd.x);
      float sfB = sfWires(vUv.y, sfH * sfKnot, sfWd.y);
      float sfFar = smoothstep(0.03, 0.16, max(sfWd.x, sfWd.y));
      float sfAc = sfB > sfA ? sfAcross(vUv.y, sfH * sfKnot) : sfAcross(vUv.x, sfH * sfKnot);
      sfAc = mix(sfAc, 0.35, smoothstep(0.35, 0.75, sfTie));
      // вблизи видно кручёную нить: свет по середине, косая насечка
      float sfTwist = 0.86 + 0.14 * sin((vUv.x + vUv.y) * 110.0 + sfAc * 2.2);
      diffuseColor.rgb *= mix((1.12 - 0.62 * sfAc * sfAc) * sfTwist, 1.0, sfFar);
      diffuseColor.a = min(1.0, (1.0 - (1.0 - sfA) * (1.0 - sfB)) * mix(1.1, 1.6, sfFar)) * sfSee();
      if (diffuseColor.a < 0.004) discard;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = normalize(normal * 0.45 + normalize(vViewPosition) * 0.3 + (viewMatrix * vec4(0.0, 0.7, 0.0, 0.0)).xyz);`)},e.customProgramCacheKey=()=>`sf-goal-net`,e}var bD=(e,t,n)=>{n.x=e.x,n.y=e.y,n.z=t*e.z-dD.line};function xD(){let e=new Ct;e.name=`goals`;let t={value:[new r,new r]},n=new V(gD(),_D(t));n.castShadow=!0,n.receiveShadow=!0,e.add(n);let i=[-1,1].map(e=>({side:e,net:new lD(rn.radius),shake:new HE})),a=i[0].net.nodes,o=new U(new Float32Array(a*6),3).setUsage(Ae),s=new U(new Float32Array(a*6),3).setUsage(Ae),c=[],l=[];i.forEach(({side:e,net:t},n)=>{let r=uD(n*a,e);c.push(...r.uv),l.push(...r.index),t.write(o.array,s.array,n*a,e)});let u=new f;u.setAttribute(`position`,o),u.setAttribute(`normal`,s),u.setAttribute(`uv`,new U(new Float32Array(c),2)),u.setIndex(l),u.computeBoundingSphere();let d=new V(u,yD());d.name=`nets`,d.renderOrder=3,d.layers.set(3),e.add(d);let p={x:0,y:0,z:0},m={x:0,y:0,z:0},h=!1;return{group:e,hit(e,t,n,r){h||i[e<0?0:1].net.push(t,n,14*Math.min(1,Math.max(0,r)))},update(e,n,r){if(e>0){h=n.now.y>-1;for(let c=0;c<2;c++){let{side:l,net:u,shake:d}=i[c];r?.side===l&&d.hit(r.dx,r.dy,r.dz*l,r.speed,r.x);let f=d.active;d.update(e);let h=d.value;f&&t.value[c].set(h.x,h.y,h.z*l,h.w),bD(n.was,l,p),bD(n.now,l,m);let g=u.awake;n.jumped&&u.calm(),u.update(e,p,m,d),(u.awake||g)&&(u.write(o.array,s.array,c*a,l),o.needsUpdate=s.needsUpdate=!0)}}}}}function SD(){let e=new Ct;e.name=`nets`;let t=xD(),n=zE();e.add(t.group,n.group);let r=new BT;return{group:e,update(e,i){if(!(e>0))return;let a=r.update(e,i);t.update(e,r,a),n.update(e,r)},hitNet:t.hit}}function CD(e){let t=new Ct;t.name=`wetCourt`;let n=new V(new Ge(CT.x,CT.z).rotateX(-Math.PI/2),MT());n.name=`courtFloor`,n.position.y=.002,n.receiveShadow=!0,n.layers.set(3);let r=SD(),i=zT(e.seed);return t.add(n,TE(e.seed).group,r.group,i.mesh),{group:t,setNight(e){Xc.uReflectLamps.value=.08+.92*e;let t=(t,n)=>t+(n-t)*e;wT.uSfLook.value.set(.62,t(1.35,1.45),t(1.15,1)),wT.uSfWater.value.set(t(0,.3),t(.05,.02),t(.3,.08),t(.17,0)),wT.uSfGlint.value.setRGB(.46,.27,.115)},hitNet:r.hitNet,update(e,t){r.update(e,t),i.update(e,t)},stir:i.stir}}var wD=.5,TD=24,ED=class{xs=[];zs=[];marks=[0];length;now={x:0,z:0,sin:0,cos:1};constructor(e){let t=e.length-1,n=0,[r,i]=e[0];this.xs.push(r),this.zs.push(i);for(let a=0;a<t;a++){let o=e[Math.max(a-1,0)],s=e[a],c=e[a+1],l=e[Math.min(a+2,t)];for(let e=1;e<=TD;e++){let t=DD(o,s,c,l,e/TD,0),a=DD(o,s,c,l,e/TD,1),u=X(t-r,a-i);for(let e=this.xs.length*wD;e<=n+u;e+=wD){let o=(e-n)/Math.max(u,1e-6);this.xs.push(r+(t-r)*o),this.zs.push(i+(a-i)*o)}n+=u,r=t,i=a}this.marks.push(n)}this.length=(this.xs.length-1)*wD}mark(e){return this.marks[e]}value(e,t){let n=Math.min(Math.max(e/wD,0),t.length-1.001),r=Math.floor(n);return t[r]+(t[r+1]-t[r])*(n-r)}at(e,t){let n=this.now;n.x=this.value(e,this.xs),n.z=this.value(e,this.zs);let r=this.value(e+t,this.xs)-this.value(e-t,this.xs),i=this.value(e+t,this.zs)-this.value(e-t,this.zs),a=X(r,i)||1;return n.sin=r/a,n.cos=i/a,n}};function DD(e,t,n,r,i,a){let o=X(n[0]-t[0],n[1]-t[1]),s=(n[a]-e[a])*(o/Math.max(X(n[0]-e[0],n[1]-e[1]),1e-6)),c=(r[a]-t[a])*(o/Math.max(X(r[0]-t[0],r[1]-t[1]),1e-6)),l=i*i,u=l*i;return(2*u-3*l+1)*t[a]+(u-2*l+i)*s+(-2*u+3*l)*n[a]+(u-l)*c}var OD={points:[[-5,56],[-5,30],[-6.2,23.4],[-8.8,20.2],[-12.95,14],[-12.95,0],[-12.95,-16],[-11.2,-23],[-11,-33.4]],y:0,away:24},kD={points:[[-5,56],[-5,30],[-9.5,26.8],[-14.6,25.4],[-18.6,25.9],[-21.6,27],[-23.3,23],[-23.3,6],[-23.3,-5],[-24.3,-10.6],[-26.7,-11]],y:.06,away:24},AD={points:[[-12.6,58],[-12.6,30],[-12.6,10],[-12.6,-10],[-12.6,-30],[-12.6,-58]],y:.13,away:18},jD=1.32,MD=.5,ND=.13,PD=class{ground;visit;road;anim;root;period;away;head;t;sit;pushed=!1;constructor(e,t,n,r,i=()=>e.y,a){this.ground=i,this.visit=a,this.road=new ED(e.points),this.away=e.away,this.period=this.road.length/jD+e.away,this.t=this.road.length*.3/jD;let o=av(t.bones,n);this.root=o.root,this.sit=t.clips.sit?t.clips.sit.hipY*o.root.scale.y:.5,this.head=o.byName.Head,o.root.traverse(e=>{e.castShadow=!1,`isSkinnedMesh`in e&&(e.boundingSphere=new Be(new J(0,.95,0),1.3),e.frustumCulled=!0,e.layers.disable(0),e.layers.enable(3))}),bb([o.root]),r.add(o.root),this.anim=new np(o,t,`wait`),this.anim.detail=`crowd`}update(e,t){if(this.visit?.busy)return this.host(e,t,this.visit.owner);this.t+=e;let n=Math.floor(this.t/this.period),r=(this.t-n*this.period)*jD,i=r<this.road.length;if(this.root.visible=i,!i)return;let a=n%2==1,o=this.road.at(a?this.road.length-r:r,.4);this.root.position.set(o.x,this.ground(o.x,o.z),o.z),this.root.rotation.y=Math.atan2(a?-o.sin:o.sin,a?-o.cos:o.cos),t&&Math.abs(o.z)<15?this.anim.lookAt(t.x,t.y,t.z):this.anim.lookAt(null),this.anim.setIdle(`wait`),this.anim.update(e,jD)}host(e,t,n){if(this.t=Math.ceil(this.t/this.period)*this.period-this.away,this.root.visible=n.visible,!n.visible){this.pushed=!1,this.anim.setIdle(`sit`,.05);return}let r=n.pose===`sit`;this.anim.setIdle(this.anim.has(n.pose)?n.pose:`idle`,r?.05:.7),this.root.position.set(n.x,r?n.y+MD-this.sit:n.y,n.z),this.root.rotation.y=n.turn,n.push&&!this.pushed&&this.anim.has(`joyPoint`)&&this.anim.play({name:`joyPoint`,layer:`upper`,from:1.2,fadeIn:.22,fadeOut:.4,speed:1}),this.pushed=n.push,t&&!n.speed&&!n.push&&!r?this.anim.lookAt(t.x,t.y,t.z):this.anim.lookAt(null),this.anim.update(e,n.speed)}},FD=(e,t)=>t+Math.min(Math.max((-24.62-e)/.85,0),1)*(.48-t),ID=(e,t)=>{let n=Math.min(Math.abs(Math.abs(t)-20),Math.abs(Math.abs(t)-31));return ND*(Math.abs(t)>20&&Math.abs(t)<31?Math.max(0,1-n/.35):1)},LD={position:3,_nrm:4,uv:2,_albedo:4,_light:4};function RD(e,t,n){let r=e.getAttribute(t),i=new Float32Array(e.getAttribute(`position`).count*n);if(!r){for(let e=3;e<i.length;e+=4)i[e]=1;return new U(i,n)}for(let e=0;e<r.count;e++)for(let t=0;t<n;t++)i[e*n+t]=r.getComponent(e,t);return new U(i,n)}function zD(e){let t=e.geometry,n=t.getIndex();if(!n||!Object.keys(LD).every(e=>e===`_light`||t.getAttribute(e)))return null;e.updateMatrix();let r=new f;for(let[e,n]of Object.entries(LD))r.setAttribute(e,RD(t,e,n));t.getAttribute(`uv1`)&&r.setAttribute(`uv1`,RD(t,`uv1`,2)),r.getAttribute(`position`).applyMatrix4(e.matrix);let i=e.userData.uvScale??1,a=r.getAttribute(`uv`).array;for(let e=0;e<a.length;e++)a[e]*=i;return r.setIndex(Array.from(n.array)),r}function BD(e,t){e.geometry.dispose(),e.geometry=t,e.userData.uvScale=1,e.position.set(0,0,0),e.quaternion.identity(),e.scale.set(1,1,1)}function VD(e,t){let n=e.filter(e=>t.includes(e.name));if(n.length<2)return[...e];let r=n.map(zD).filter(e=>e!==null),i=r.length===n.length?sp(r,!1):null;if(r.forEach(e=>e.dispose()),!i)return[...e];let[a,...o]=n;BD(a,i);for(let e of o)e.geometry.dispose(),e.removeFromParent();return e.filter(e=>!o.includes(e))}var HD={x:.62,z0:-.23,z1:.72,y0:.29,y1:1.37},UD={x:.79,z:.72},WD=1.15;function GD(e){let t=Object.keys(e.attributes),n=t.map(t=>e.getAttribute(t)),r=n.map(e=>e.itemSize),i=e=>r.slice(0,t.indexOf(e)).reduce((e,t)=>e+t,0),a=r.reduce((e,t)=>e+t,0),o=i(`position`),s=i(`_nrm`),c=i(`_albedo`),l=i(`_light`),u=e.getIndex(),d=[];for(let e=0;e<n[0].count;e++){let t=[];n.forEach(n=>{for(let r=0;r<n.itemSize;r++)t.push(n.getComponent(e,r))}),d.push(t)}let p=[],m=[],h=[e=>e[o]-HD.x,e=>e[o+2]-HD.z0,e=>HD.z1-e[o+2],e=>e[o+1]-HD.y0,e=>HD.y1-e[o+1]],g=(e,t,n)=>d.push(d[e].map((e,r)=>e+(d[t][r]-e)*n))-1,_=(e,t)=>{for(let n=2;n<t.length;n++)e.push(t[0],t[n-1],t[n])};for(let e=0;e<u.count;e+=3){let t=[u.getX(e),u.getX(e+1),u.getX(e+2)];if(h.some(e=>t.every(t=>e(d[t])<=1e-5)))p.push(...t);else{for(let e of h){let n=[],r=[];if(t.forEach((i,a)=>{let o=t[(a+1)%t.length],s=e(d[i]),c=e(d[o]);if((s>=0?n:r).push(i),s*c<0){let e=g(i,o,s/(s-c));n.push(e),r.push(e)}}),_(p,r),t=n,t.length<3)break}_(m,t)}}if(m.length<12)return null;let v=e=>m.reduce((t,n)=>t+d[n][e],0)/m.length,y=v(s+3),b=[0,1,2].map(e=>v(l+e)*v(l+3)),x=(e,t,n,r,i)=>{let[u,f,p]=t.map(e=>[...e]),m=[f[0]-u[0],f[1]-u[1],f[2]-u[2]],h=[p[0]-u[0],p[1]-u[1],p[2]-u[2]],g=[m[1]*h[2]-m[2]*h[1],m[2]*h[0]-m[0]*h[2],m[0]*h[1]-m[1]*h[0]],v=Math.sqrt(g[0]**2+g[1]**2+g[2]**2),x=t.map(e=>{let t=Array(a).fill(0);e.forEach((e,n)=>t[o+n]=e),g.forEach((e,n)=>t[s+n]=e/v),t[s+3]=y*.45,n.forEach((e,n)=>t[c+n]=e),t[c+3]=r;let u=[.42,.34,.24];return b.forEach((e,n)=>t[l+n]=Math.sqrt(e*e/4+(u[n]*i)**2)),t[l+3]=1,d.push(t)-1});_(e,x)},S=(e,t,n,r,i,a)=>{let o=(r,i,a)=>[e[r],t[i],n[a]],s={r:[o(1,0,0),o(1,1,0),o(1,1,1),o(1,0,1)],l:[o(0,0,0),o(0,0,1),o(0,1,1),o(0,1,0)],t:[o(0,1,0),o(0,1,1),o(1,1,1),o(1,1,0)],b:[o(0,0,0),o(1,0,0),o(1,0,1),o(0,0,1)],f:[o(0,0,1),o(1,0,1),o(1,1,1),o(0,1,1)],k:[o(0,0,0),o(0,1,0),o(1,1,0),o(1,0,0)]};for(let e of a)x(p,s[e],r,.15,i)},C=[.2,.19,.19],w=[.36,.33,.31];x(p,[[0,.22,-.3],[0,1.36,-.3],[0,1.34,.1],[0,.93,.8],[0,.22,.8]],C,.15,.5),x(p,[[0,.22,-.3],[0,.22,.8],[.78,.22,.8],[.78,.22,-.3]],C,.15,.4),x(p,[[0,.22,-.3],[.78,.22,-.3],[.78,.95,-.3],[.62,1.36,-.3],[0,1.36,-.3]],C,.15,.5),x(p,[[0,.22,.8],[0,.9,.8],[.78,.9,.8],[.78,.22,.8]],C,.15,.3),S([.1,.62],[.24,.5],[-.26,.26],w,.62,`trf`),S([.12,.6],[.5,1.14],[-.29,-.17],w,.62,`trf`),S([0,.7],[.52,.9],[.56,.78],C,.6,`tk`);let{z0:T,z1:E}=HD,[D,O,k,A]=[.7,.8,.3,.93];x(m,[[D,k,T],[D,k,E],[D,A,E],[D,A,T]],C,.3,.5),x(m,[[D,k,T],[D,A,T],[O,A,T],[O,k,T]],C,.3,.3),x(m,[[D,A,T],[D,A,E],[O,A,E],[O,A,T]],C,.3,.3);let j=m.length-18;for(let e=0;e<j;e+=3){let t=[m[e],m[e+1],m[e+2]];if(t.some(e=>d[e][o+1]<.92))continue;let n=t.map(e=>{let t=[...d[e]];for(let e=0;e<3;e++)t[s+e]=-t[s+e];return d.push(t)-1});m.push(n[0],n[2],n[1])}let M=new f,N=0;return t.forEach((e,t)=>{let n=r[t],i=new Float32Array(d.length*n);d.forEach((e,t)=>{for(let r=0;r<n;r++)i[t*n+r]=e[N+r]}),M.setAttribute(e,new U(i,n)),N+=n}),M.setIndex([...p,...m]),{geometry:M,start:p.length,count:m.length}}var KD=new F,qD=new F;function JD(e,t,n){KD.makeRotationY(-n*WD).setPosition(UD.x,0,UD.z),e.multiplyMatrices(t,KD).multiply(qD.makeTranslation(-UD.x,0,-UD.z))}var YD={home:{x:-21.4,z:-4.6,ry:3.15},from:[[-23.2,62],[-23.2,40],[-23,33.4],[-20.7,28.8],[-19,23.4],[-19.1,16],[-19.2,7]],to:[[-19.4,-12],[-19.05,-20.5],[-20.8,-27.6],[-23,-32.6],[-23.2,-40],[-23.2,-62]],speed:6,stay:24,gone:20,idle:0},XD={home:{x:-18.4,z:4.6,ry:3.14},from:[[-18.4,72],[-18.4,50],[-18.4,26],[-18.4,14]],to:[[-18.4,-8],[-18.3,-22],[-17.2,-34],[-17,-46],[-17,-72]],speed:8,stay:22,gone:16,idle:.55},ZD=1.7,QD=2.4,$D={uCar:{value:new r(0,-900,0,1)},uCarLamps:{value:0},uCarAway:{value:0},uCarPool:{value:new r(0,-900,3,0)}},eO=`
  uniform vec4 uCar;
  uniform float uCarLamps;
  uniform float uCarAway;
  uniform vec4 uCarPool;
  vec2 carLocal(vec2 w) { vec2 d = w - uCar.xy; return vec2(d.x * uCar.w - d.y * uCar.z, d.x * uCar.z + d.y * uCar.w); }
  vec3 carBeam(vec2 w) {
    if (uCarLamps <= 0.0) return vec3(0.0);
    vec2 p = carLocal(w);
    float f = p.y - 2.0;
    float wide = 0.34 + 0.24 * max(f, 0.0);
    vec2 e = (vec2(p.x - 0.62, p.x + 0.62)) / wide;
    float beam = f > 0.0 ? (exp(-e.x * e.x) + exp(-e.y * e.y)) * smoothstep(0.0, 1.6, f) / (1.0 + 0.045 * f * f) : 0.0;
    float b = max(-p.y - 1.9, 0.0);
    float tail = p.y < -1.9 ? exp(-p.x * p.x * 0.7 - b * b * 0.45) * smoothstep(0.0, 0.5, b) : 0.0;
    return (vec3(1.0, 0.86, 0.62) * beam * 1.5 + vec3(0.9, 0.05, 0.02) * tail * 0.5) * uCarLamps;
  }
  float carShade(vec2 w) {
    vec2 p = abs(carLocal(w)) - vec2(0.72, 1.85);
    float pool = uCarPool.w * (1.0 - smoothstep(0.35, 1.0, length(w - uCarPool.xy) / uCarPool.z));
    return (1.0 - 0.62 * pool) * (1.0 - 0.72 * uCarAway * (1.0 - smoothstep(-0.25, 0.65, length(max(p, 0.0)) + min(max(p.x, p.y), 0.0))));
  }
`,tO=[[.62,.66,2.1,-2.6,`#ffdca8`],[-.62,.66,2.1,-2.6,`#ffdca8`],[.62,.82,-2.2,-1.1,`#ff2a1a`],[-.62,.82,-2.2,-1.1,`#ff2a1a`]],nO=`
  uniform vec4 uCar;
  uniform float uCarLamps;
  vec3 carGlow(vec3 p, out float power) {
    vec3 w = vec3(uCar.x + uCar.w * p.x + uCar.z * p.z, p.y, uCar.y - uCar.z * p.x + uCar.w * p.z);
    vec3 v = normalize(cameraPosition - w);
    float face = (v.x * uCar.z + v.z * uCar.w) * sign(p.z);
    power = uCarLamps * smoothstep(-0.05, 0.75, face) * 2.4;
    return w;
  }
`,rO=class{plan;road;home;inTime;outTime;period;x=0;z=0;sin=0;cos=1;lamps=0;visible=!0;parked=!0;constructor(e){this.plan=e;let t=[e.home.x,e.home.z],n=n=>[t[0]+Math.sin(e.home.ry)*n,t[1]+Math.cos(e.home.ry)*n],r=[...e.from,n(-2.2),t,n(2.2),...e.to];this.road=new ED(r),this.home=this.road.mark(e.from.length+1),this.inTime=this.timeFor(this.home),this.outTime=this.timeFor(this.road.length-this.home),this.period=e.stay+this.outTime+e.gone+this.inTime,this.at(0)}distance(e){let t=this.plan.speed/ZD;return e<t?.5*ZD*e*e:.5*ZD*t*t+this.plan.speed*(e-t)}timeFor(e){let t=this.plan.speed/ZD,n=.5*ZD*t*t;return e<n?Math.sqrt(2*e/ZD):t+(e-n)/this.plan.speed}at(e){let{stay:t,gone:n,idle:r}=this.plan,i=(e%this.period+this.period)%this.period,a=this.home;this.visible=!0,this.parked=i<t;let o=e=>Math.min(Math.max(e/.35,0),1);this.lamps=1,i<t?this.lamps=Math.max(r,o(i-(t-QD)),o(QD-i)):i<t+this.outTime?a=this.home+this.distance(i-t):i<t+this.outTime+n?this.visible=!1:a=this.home-this.distance(this.period-i),this.visible||(this.lamps=0);let{x:s,z:c,sin:l,cos:u}=this.road.at(a,1.3);return this.x=s,this.z=c,this.sin=l,this.cos=u,this}},iO=1.18,aO=2.66;function oO(e,t){let n=zD(e);if(!n)return null;let r=n.getAttribute(`position`).array,i=n.getAttribute(`_nrm`).array,a=Math.cos(t.ry),o=Math.sin(t.ry),s=r.length/3,c=new Uint8Array(s);for(let e=0;e<s;e++){let n=r[e*3]-t.x,s=r[e*3+2]-t.z,l=a*n-o*s,u=o*n+a*s;if(c[e]=+(Math.abs(l)<iO&&Math.abs(u)<aO&&r[e*3+1]<2.4),!c[e])continue;r[e*3]=l,r[e*3+2]=u;let d=i[e*4],f=i[e*4+2];i[e*4]=a*d-o*f,i[e*4+2]=o*d+a*f}let l=e.geometry.getIndex(),u=[],d=[],p=new Map;for(let e=0;e<l.count;e+=3){let[t,n,r]=[l.getX(e),l.getX(e+1),l.getX(e+2)];if(c[t]&&c[n]&&c[r])for(let e of[t,n,r])p.has(e)||p.set(e,p.size),d.push(p.get(e));else u.push(t,n,r)}if(!d.length)return n.dispose(),null;let m=new f;for(let e of Object.keys(n.attributes)){if(e===`uv1`)continue;let t=n.getAttribute(e),r=new Float32Array(p.size*t.itemSize);for(let[e,n]of p)for(let i=0;i<t.itemSize;i++)r[n*t.itemSize+i]=t.getComponent(e,i);m.setAttribute(e,new U(r,t.itemSize))}return m.setIndex(d),n.dispose(),e.geometry.setIndex(s>65535?new U(new Uint32Array(u),1):new U(new Uint16Array(u),1)),m}function sO(e){let t=e.getAttribute(`_albedo`),n=e.getAttribute(`_light`);for(let e=0;e<t.count;e++)t.setW(e,0),n.setXYZW(e,1,1,1,1);return e}function cO(e,t,n,r,i){let a=i?GD(e):null;a&&e.dispose();let o=new V(a?.geometry??e,t),s;if(a){let e=new f;for(let[t,n]of Object.entries(a.geometry.attributes))e.setAttribute(t,n);e.setIndex(a.geometry.getIndex()),e.setDrawRange(a.start,a.count),s=new V(e,t),s.name=`carDoor`,s.matrixAutoUpdate=!1,s.visible=!1}o.name=`traffic`,o.matrixAutoUpdate=!1;let c=new rO(n),l=t.uniforms.uNightGain.value,u=l.clone();t.uniforms.uNightGain={value:u};let d=(e,t)=>{let n=.35;for(let i of r)n+=i.w*9/(14+(i.x-e)**2+(i.z-t)**2);return n},p=d(n.home.x,n.home.z),m=e=>{let t=i?.active?i:null,r=t?t.rover:c.at(e);o.visible=r.visible;let{x:f,z:m,sin:h,cos:g}=r;if(o.matrix.set(g,0,h,f,0,1,0,0,-h,0,g,m,0,0,0,1),o.matrixWorldNeedsUpdate=!0,s&&a){let e=t&&r.visible?t.door:0;s.visible=e>.001,o.geometry.setDrawRange(0,s.visible?a.start:1/0),s.visible&&(JD(s.matrix,o.matrix,e),s.matrixWorldNeedsUpdate=!0)}$D.uCar.value.set(f,r.visible?m:-900,h,g),$D.uCarLamps.value=r.lamps;let _=r.parked?0:Math.min(X(f-n.home.x,m-n.home.z)/2,1);$D.uCarAway.value=_,n.idle>0&&$D.uCarPool.value.set(n.home.x+Math.sin(n.home.ry)*5,n.home.z+Math.cos(n.home.ry)*5,4.2,_),u.copy(l).multiplyScalar(Math.min(Math.max(d(f,m)/p,.35),2.2))};return t.addEventListener(`dispose`,lO),m(0),{mesh:o,door:s,rover:c,update:m}}function lO(){$D.uCar.value.set(0,-900,0,1),$D.uCarLamps.value=0,$D.uCarAway.value=0,$D.uCarPool.value.set(0,-900,3,0)}function uO(e,t){let n=t=>e.find(e=>e.name===t),r=n(`solid_w`),i=r?oO(r,t.home):null,a=t.idle>0?n(`win_w`):void 0,o=i&&a?oO(a,t.home):null;if(!i||!o)return i;let s=sp([i,sO(o)],!1);return i.dispose(),o.dispose(),s}var dO={...YD,home:{...YD.home,ry:YD.home.ry-Math.PI},from:[...YD.to].reverse(),to:[...YD.from].reverse()},fO={wait:14,song:$S.length,car:dO,walk:[[-19.85,-5.05],[-19.9,-6.7],[-20.8,-8.1],[-22.7,-9.2],[-24.4,-10.8],[-26.7,-11]],y:0},pO={...fO,y:.06},mO=.4,hO=1.7,gO=.9,_O=2.5,vO=1,yO=.7,bO=.55,xO=2.2,SO=3.6,CO=1.32,wO=[.36,-.08],TO=[[`fanPockets`,9],[`joyDance`,7],[`idle`,8],[`joyDance`,6],[`fanRub`,7]],EO=TO.reduce((e,t)=>e+t[1],0),DO=e=>{let t=Math.min(Math.max(e,0),1);return t*t*(3-2*t)},OO=class{plan;rover;road;parked;end;s=null;song=null;cues=[];door=0;owner={visible:!1,x:0,y:0,z:0,turn:0,speed:0,pose:`sit`,push:!1};out={x:0,y:.9,z:0,open:0,at:0};constructor(e){this.plan=e,this.rover=new rO(e.car),this.road=new ED(e.walk),this.parked=this.rover.inTime,this.end=e.song+xO+this.road.length/CO}begin(){this.s=-this.plan.wait,this.song=null,this.cues.length=0,this.owner.turn=this.plan.car.home.ry,this.place()}get active(){return this.s!==null}get busy(){return this.s!==null&&this.s<this.end}get radio(){return this.s!==null&&this.s>=0&&this.s<this.plan.song?this.out:null}follow(e){this.song=e}takeCue(){return this.cues.shift()}update(e){if(this.s===null||this.s>=this.end&&!this.owner.visible)return;let t=this.s,n=t+e;this.song!==null&&t>=0&&t<this.plan.song&&(this.song>n+.25?n=this.song:this.song<n-.25&&(n=t+e*.5)),this.s=n;let{parked:r,plan:i}=this,a=[[`drive`,.6],[`stop`,r+mO],[`open`,r+hO],[`shut`,i.song+yO+bO*.9]];for(let[e,r]of a)t<r&&n>=r&&n<r+1.5&&this.cues.push(e);this.place(e)}place(e=0){let t=this.s,{rover:n,parked:r,plan:i,owner:a,out:o}=this,{period:s,inTime:c}=n;t<0?n.at(i.car.stay+n.outTime+i.car.gone/2):n.at(t<c?s-c+t:Math.min(t-c,i.car.stay/2));let l=t-i.song;if(l>SO&&l<4.5&&(n.lamps=Math.max(n.lamps,Math.sin((l-SO)/.45*Math.PI)**2)),this.door=l<0?DO((t-r-hO)/gO):1-DO((l-yO)/bO)**1.5,o.x=n.x+n.cos*.5,o.z=n.z-n.sin*.5,o.open=this.door,o.at=Math.max(0,t),a.visible=t>r+hO&&t<this.end,!a.visible)return;let[u,d]=i.walk[0],{home:f}=i.car,p=f.x+Math.cos(f.ry)*wO[0]+Math.sin(f.ry)*wO[1],m=f.z-Math.sin(f.ry)*wO[0]+Math.cos(f.ry)*wO[1],h=(t-r-_O)/vO,g=Math.PI/2;if(a.speed=0,a.push=l>.49999999999999994&&l<1.25,l>=xO){let e=this.road.at(Math.min((l-xO)*CO,this.road.length),.35);a.x=e.x,a.z=e.z,a.y=FD(e.x,i.y),a.speed=CO,g=Math.atan2(e.sin,e.cos),a.pose=`idle`}else{let e=DO(h);a.x=p+(u-p)*e,a.z=m+(d-m)*e,a.y=i.y,h<.05?(g=f.ry+DO((t-r-hO-.35)/.5)*1.1,a.pose=`sit`):a.pose=l>-.4||h<2.5?`idle`:kO(t-r-_O-2.5*vO),l>0&&(g=l<1.4?.25:Math.PI)}let _=Math.atan2(Math.sin(g-a.turn),Math.cos(g-a.turn));a.turn+=Math.sign(_)*Math.min(Math.abs(_),5*e)}};function kO(e){let t=(e%EO+EO)%EO;for(let[e,n]of TO)if((t-=n)<0)return e;return`idle`}var AO=.62;function jO(e,t){let n=[];for(let r of[`w`,`n`]){let i=e.filter(e=>e.idle!==`sit`&&r===`n`==e.z<-t).map(e=>r===`w`?e.z:e.x).sort((e,t)=>e-t);for(let e of i){let t=n[n.length-1];t&&t.side===r&&e-t.to<1.6799999999999997?t.to=e+AO:n.push({side:r,from:e-AO,to:e+AO})}}return n}var MO=[`#6d5a45`,`#5e4d3b`,`#75634d`];function NO(e,t,n,r){let i=e.to-e.from,a=(e.from+e.to)/2,o=.045,s=[],c=(t,n,r,i,a,o,c,l=0)=>{let u=new qt(t,n,r);e.side===`n`?s.push(QT(u,i,{x:a,y:o,z:c,ry:l})):s.push(QT(u,i,{x:c,y:o,z:a,ry:Math.PI/2+l}))};for(let n=0;n<3;n++){let s=(n*7+Math.round(e.from*10))%5*.022-.04;c(i+s,o,.238,MO[(n+Math.abs(Math.round(e.from)))%3],a+s,r-o/2,t-.25*(n+.5)-n*.012,s*.12)}let l=Math.max(2,Math.round(i/1.2)+1),u=r-o-n;for(let r=0;r<l;r++)c(.09,u,.7000000000000001,`#43372b`,e.from+.14+(i-.28)*r/(l-1),n+u/2,t-.78/2);return s}function PO(e){for(let t of eT){if(!t.bags)continue;let n=t.z<-17?`n`:`w`,r=e.find(e=>e.name===`small_${n}`);r&&VO(r,nE(cE(),{x:t.x,z:t.z,ry:t.ry}))}}var FO=.3,IO=.42;function LO(e){for(let t of[`w`,`n`]){let n=e.find(e=>e.name===`small_${t}`);n&&VO(n,RO(tT,0).filter(e=>e.side===t).flatMap(e=>e.parts))}}function RO(e,t){return jO(e,Y.halfLength).map(e=>({side:e.side,parts:NO(e,-(e.side===`w`?Y.halfWidth:Y.halfLength)-IO,t,FO)}))}function zO(e,t,n){let r=n.map(zD).filter(e=>e!==null).map(e=>{let t=BO(e);return e.dispose(),t}),i=r.length?sp(r,!1):null;if(!i)return null;let a=RO(e,t).flatMap(e=>e.parts).map(e=>HO(e,i,!0)),o=sp(a,!1);for(let e of[...r,i,...a])e.dispose();return o}function BO(e){let t=e.getAttribute(`position`),n=[],r=Y.halfWidth+5,i=Y.halfLength+5;for(let e=0;e<t.count;e++)t.getX(e)>-r&&t.getX(e)<Y.halfWidth&&Math.abs(t.getZ(e))<i&&t.getY(e)<1.6&&n.push(e);let a=new f;for(let t of[`position`,`_nrm`,`uv`,`_light`]){let r=e.getAttribute(t),i=new Float32Array(n.length*r.itemSize);n.forEach((e,t)=>{for(let n=0;n<r.itemSize;n++)i[t*r.itemSize+n]=r.getComponent(e,n)}),a.setAttribute(t,new U(i,r.itemSize))}return a}function VO(e,t){if(!t.length)return;let n=zD(e);if(!n)return;let r=[n,...t.map(e=>HO(e,n))],i=sp(r,!1);if(i){for(let e of r)e.dispose();BD(e,i)}}function HO(e,t,n=!1){let r=e.getAttribute(`position`),i=e.getAttribute(`normal`),a=e.getAttribute(`color`),o=r.count,s=new Float32Array(o*4),c=new Float32Array(o*4),l=new Float32Array(o*4),u=e.userData.gloss??.2,d=new J,p=new J,m=t.getAttribute(`position`),h=t.getAttribute(`_nrm`),g=t.getAttribute(`_light`),_=t.getAttribute(`uv`),v=n?new Float32Array(o*2):new Float32Array(e.getAttribute(`uv`).array),y=n?16:2.2;for(let e=0;e<o;e++){d.fromBufferAttribute(r,e),p.fromBufferAttribute(i,e);let t=0,o=0,f=0,b=0,x=0,S=0,C=0;for(let e=0;e<m.count;e++){let r=(m.getX(e)-d.x)**2+(m.getY(e)-d.y)**2+(m.getZ(e)-d.z)**2;if(r>y)continue;let i=Math.max(0,h.getX(e)*p.x+h.getY(e)*p.y+h.getZ(e)*p.z),a=(.05+i*i)/(r+.03);t+=a,o+=a*h.getW(e);let s=g.getW(e);f+=a*g.getX(e)*s,b+=a*g.getY(e)*s,x+=a*g.getZ(e)*s,n&&(S+=a*_.getX(e),C+=a*_.getY(e))}t>0?(o/=t,f/=t,b/=t,x/=t):o=f=b=x=.1,n&&v.set(t>0?[S/t,C/t]:[.1,.4],e*2),s.set([p.x,p.y,p.z,o],e*4),l.set([f*1.25,b*1.25,x*1.25,1],e*4),c.set([a.getX(e)**(1/2.2),a.getY(e)**(1/2.2),a.getZ(e)**(1/2.2),u],e*4)}let b=new f;return b.setAttribute(`position`,new U(new Float32Array(r.array),3)),b.setAttribute(`_nrm`,new U(s,4)),b.setAttribute(`uv`,new U(v,2)),b.setAttribute(`_albedo`,new U(c,4)),b.setAttribute(`_light`,new U(l,4)),b.setIndex(Array.from(e.getIndex().array)),e.dispose(),b}var UO=`
  uniform float uTime;
  /** Номер окна из цвета вершины: в файле это байт — возвращаем его целым, иначе хеш рябил бы от округлений. */
  float lwSeed(float b) { return floor(pow(max(b, 0.0), 0.454545) * 255.0 + 0.5) / 255.0; }
  float lwHash(float s) { return fract(sin(s * 127.1 + 11.7) * 43758.5453); }

  /** Силуэт в метрах от точки между стопами: голова, плечи, ноги шагают. */
  float lwPerson(vec2 p, float step1) {
    float head = 1.0 - smoothstep(0.095, 0.125, length(p - vec2(0.0, 1.62)));
    float wide = mix(0.15, 0.235, smoothstep(0.8, 1.32, p.y)) * (1.0 - smoothstep(1.36, 1.52, p.y) * 0.8);
    float body = (1.0 - smoothstep(wide - 0.02, wide + 0.02, abs(p.x))) * step(0.78, p.y) * step(p.y, 1.52);
    float down = 0.8 - p.y;
    float legs = (1.0 - smoothstep(0.06, 0.09, abs(abs(p.x) - 0.05 - down * abs(step1) * 0.36))) * step(0.0, p.y) * step(p.y, 0.8);
    return max(head, max(body, legs));
  }
  /** Где человек: вошёл, постоял, ушёл. x — место поперёк 0..1 (вне кадра — нет никого), y — шаг. */
  vec2 lwWalk(float seed, float period) {
    float u = fract(uTime / period + lwHash(seed + 3.1));
    float side = lwHash(seed + floor(uTime / period + lwHash(seed + 3.1)));
    float rest = 0.32 + 0.36 * side;
    float x = u < 0.16 ? mix(-0.35, rest, u / 0.16) : u < 0.42 ? rest : u < 0.58 ? mix(rest, 1.35, (u - 0.42) / 0.16) : 3.0;
    float moving = 1.0 - step(0.16, u) * step(u, 0.42);
    return vec2(side > 0.5 ? 1.0 - x : x, moving * sin(uTime * 6.5));
  }

  /**
   * Свет в комнате сменился: тёмное окно может гореть (тогда комната — из горящих ячеек), горящее —
   * погаснуть. Возвращает место в атласе.
   */
  vec2 lwRoom(vec2 map, float seed, inout float on) {
    vec2 cell = floor(map * vec2(8.0, 4.0));
    if (cell.x + 8.0 * (3.0 - cell.y) > 30.5) return map; // лестница
    float a = lwHash(seed + 0.31);
    float turn = fract(uTime / (90.0 + 130.0 * a) + lwHash(seed + 5.7));
    if (on > 0.0) {
      if (a > 0.86) on *= smoothstep(0.0, 0.002, turn - 0.35) + (1.0 - smoothstep(0.0, 0.002, turn));
      return map;
    }
    if (a > 0.30) return map;
    float now = a < 0.17 ? 1.0 : smoothstep(0.0, 0.002, turn) * (1.0 - smoothstep(0.55, 0.552, turn));
    if (now <= 0.0) return map;
    on = now * (0.55 + 0.5 * lwHash(seed + 9.2));
    float pick = floor(lwHash(seed + 1.9) * 14.99); // 0–14 — без лестницы
    vec2 to = vec2(mod(pick, 8.0), 3.0 - floor(pick / 8.0));
    return (to + map * vec2(8.0, 4.0) - cell) / vec2(8.0, 4.0);
  }

  /** Горящая комната: оттенок лампы, телевизор, человек. */
  vec3 lwLight(vec3 room, vec2 map, float seed) {
    vec2 local = fract(map * vec2(8.0, 4.0));
    vec2 cell = floor(map * vec2(8.0, 4.0));
    float id = cell.x + 8.0 * (3.0 - cell.y);
    float a = lwHash(seed + 2.3);
    float hue = lwHash(seed + 7.7);
    room *= hue > 0.80 ? vec3(0.74, 0.94, 1.34) : hue < 0.30 ? vec3(1.10, 0.90, 0.74) : vec3(1.0);
    bool tv = abs(id - 9.0) < 0.5;
    if (tv || a > 0.91) {
      float beat = floor(uTime * 2.6 + seed * 40.0);
      float glow = mix(lwHash(beat), lwHash(beat + 1.0), smoothstep(0.55, 1.0, fract(uTime * 2.6 + seed * 40.0)));
      float grey = dot(room, vec3(0.3, 0.59, 0.11));
      if (!tv) room = grey * mix(vec3(0.42, 0.62, 1.25), vec3(0.85, 0.80, 0.95), glow * 0.6);
      room *= 0.45 + 0.85 * glow;
    }
    if (a < 0.42 && abs(id - 15.0) > 0.5) {
      vec2 who = lwWalk(seed, 24.0 + 40.0 * lwHash(seed + 4.4));
      // подоконник на 0,85 м от пола, ячейка — 1,84 м
      float man = lwPerson(vec2((local.x - who.x) * 1.84, (local.y - 0.12) * 1.84 + 0.80), who.y);
      room *= 1.0 - 0.86 * man;
    }
    return room;
  }

  /** Витрина: мимо полок проходит покупатель. map — место в ячейке зала 6,8 × 3,4 м, 0..1. */
  vec3 lwShop(vec3 room, vec2 local, float seed) {
    vec2 who = lwWalk(seed + 0.5, 19.0 + 9.0 * lwHash(seed + 6.1));
    float man = lwPerson(vec2((local.x - who.x) * 6.8, local.y * 3.4 - 0.12), who.y);
    return room * (1.0 - 0.82 * man);
  }
`,WO=[[-26.7,2.4,5,1],[-22.8,6,12.2,1.1],[-22.8,6,-14.2,.9],[9.8,6,-28.6,1.1],[5,2.4,-33.6,.8],[-14.1,6,28.1,1.1],[-5,5.4,35.6,2.2],[24.8,7.2,-4,.8]],GO={uNight:{value:1},uTime:{value:0},uNightGain:{value:new L(.88,1,1.22)},uDayGain:{value:new L(1.4,1.46,1.58)},uWindowGain:{value:1.5},uLampGain:{value:9},uFogScale:{value:.35},uDusk:{value:new L(.068,.095,.145)},uSkyTop:{value:new L(.055,.1,.2)},uSkyLow:{value:new L(.13,.16,.22)},uLamps:{value:WO.map(e=>new r(...e))}},KO=`
  #include <common>
  #include <fog_pars_vertex>
  attribute vec4 _nrm;
  attribute vec4 _albedo;
  uniform float uvScale;
  varying vec3 vWorld;
  varying vec3 vNrm;
  varying vec2 vMap;
  varying vec4 vAlbedo;
`,qO=`
  vec4 world = modelMatrix * vec4(position, 1.0);
  vNrm = normalize(mat3(modelMatrix) * _nrm.xyz);
  vMap = uv * uvScale;
  vAlbedo = vec4(pow(_albedo.rgb, vec3(2.2)), _albedo.a);
`,JO=`
  vWorld = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
`,YO=`
  attribute vec4 _light;
  uniform float uNight;
  uniform vec3 uNightGain;
  uniform vec3 uDayGain;
  uniform vec3 uDusk;
  varying vec3 vLight;
`,XO=`
  vec3 nightRoot = _light.rgb * _light.a;
  vLight = mix(uDayGain * _nrm.w, nightRoot * nightRoot * 6.0 * uNightGain + uDusk * _nrm.w, uNight);
`,ZO=`
  #include <common>
  #include <fog_pars_fragment>
  uniform float uNight;
  uniform float uFogScale;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyLow;
  uniform vec3 uDayGain;
  uniform vec3 uDusk;
  varying vec3 vWorld;
  varying vec3 vNrm;
  varying vec2 vMap;
  varying vec4 vAlbedo;

  /** Небо в отражении: днём светлое, ночью синее, под горизонтом — тёмный двор. */
  vec3 skyIn(vec3 r) {
    float up = clamp(r.y * 1.4, 0.0, 1.0);
    vec3 n = mix(uSkyLow, uSkyTop, up);
    vec3 d = mix(vec3(0.36, 0.38, 0.4), vec3(0.46, 0.5, 0.57), up);
    return mix(d, n, uNight) * mix(0.12, 1.0, smoothstep(-0.12, 0.10, r.y));
  }
`,QO=`
  #ifdef USE_FOG
    float fogFactor = smoothstep(fogNear, fogFar, vFogDepth) * uFogScale;
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor);
  #endif
  #include <colorspace_fragment>
`,$O=`
  #define LAMP_COUNT ${WO.length}
  uniform vec4 uLamps[LAMP_COUNT];
  vec3 lampGlints(vec3 r, float across, float along) {
    vec3 sum = vec3(0.0);
    vec2 rd = r.xz / max(length(r.xz), 1e-4);
    for (int i = 0; i < LAMP_COUNT; i++) {
      vec3 l = uLamps[i].xyz - vWorld;
      float dist = max(length(l), 0.5);
      l /= dist;
      vec2 ld = l.xz / max(length(l.xz), 1e-4);
      float side = rd.x * ld.y - rd.y * ld.x;
      float ahead = step(0.0, dot(rd, ld));
      float el = r.y - l.y;
      float g = exp(-side * side / (across * across) - el * el / (along * along));
      sum += g * ahead * uLamps[i].w * vec3(1.0, 0.58, 0.24) / (1.0 + dist * 0.045);
    }
    return sum;
  }
`;function ek(e,t,n,r,i={}){let a=new at({name:e,vertexShader:t,fragmentShader:n,defines:i,fog:!0,uniforms:Qt.clone(Q.fog)});return Object.assign(a.uniforms,GO,{uvScale:{value:1}},r),a}var tk=e=>({value:e});function nk(e,t={}){return ek(`city-solid`,`${KO}${YO}
    void main() {
      ${qO}
      ${XO}
      ${JO}
      ${t.hideNear?rk:``}
    }`,`${ZO}${$O}
    uniform sampler2D tGrunge;
    varying vec3 vLight;
    void main() {
      float gloss = vAlbedo.a;
      float dirt = texture2D(tGrunge, vMap * 0.6).r * 1.62;
      // жёлтая газовая труба над первым этажом: старая тусклая краска, а не неоновая полоса через весь дом
      float yellow = smoothstep(0.2, 0.45, vAlbedo.r - vAlbedo.b) * smoothstep(0.45, 0.6, vAlbedo.g / max(vAlbedo.r, 0.01));
      vec3 paint = mix(vAlbedo.rgb, vec3(0.2, 0.15, 0.06), yellow * 0.85);
      vec3 col = paint * mix(dirt, 1.0, smoothstep(0.55, 0.8, gloss)) * vLight;
      vec3 n = normalize(vNrm);
      vec3 v = normalize(cameraPosition - vWorld);
      float nv = clamp(abs(dot(n, v)), 0.0, 1.0);
      vec3 r = reflect(-v, n);
      float f = gloss * gloss * (0.05 + 0.75 * pow(1.0 - nv, 5.0));
      col += skyIn(r) * f;
      if (gloss > 0.6) col += lampGlints(r, 0.16, 0.13) * uNight * f * 6.0; // лак и стёкла машин
      gl_FragColor = vec4(col, 1.0);
      ${QO}
    }`,{tGrunge:tk(e)})}var rk=`if (cameraPosition.x > 12.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`;function ik(e,t,n,r,i){return ek(`city-wall`,`${KO}
    attribute vec2 uv1;
    varying vec2 vLm;
    void main() {
      ${qO}
      vLm = uv1;
      ${JO}
    }`,`${ZO}
    uniform sampler2D tBrick;
    uniform sampler2D tNight;
    uniform sampler2D tDay;
    uniform float uTint;
    uniform vec3 uTone;
    uniform vec3 uNightGain;
    varying vec2 vLm;
    void main() {
      vec3 root = texture2D(tNight, vLm).rgb;
      float open = texture2D(tDay, vLm).r;
      vec3 light = mix(uDayGain * open, root * root * 4.0 * uNightGain + uDusk * open, uNight);
      vec3 brick = texture2D(tBrick, vMap).rgb;
      brick = mix(vec3(dot(brick, vec3(0.3, 0.59, 0.11))), brick, uTint) * uTone; // кладка посерее, как в пасмурных сумерках
      gl_FragColor = vec4(brick * light, 1.0);
      ${QO}
    }`,{tBrick:tk(e),tNight:tk(t),tDay:tk(n),uTint:{value:r},uTone:{value:i}})}function ak(e){return ek(`city-ground`,`${KO}
    varying vec2 vLm;
    void main() {
      ${qO}
      vLm = vec2(world.x + 48.0, 48.0 - world.z) / vec2(192.0, 96.0);
      ${JO}
    }`,`${ZO}${$O}
    uniform sampler2D tAsphalt;
    uniform sampler2D tLeaves;
    uniform sampler2D tNight;
    uniform sampler2D tDay;
    uniform vec3 uNightGain;
    varying vec2 vLm;
    ${eO}
    void main() {
      vec2 lm = clamp(vLm, vec2(0.002), vec2(0.498, 0.998));
      vec3 root = texture2D(tNight, lm).rgb;
      vec3 mask = texture2D(tDay, lm).rgb;
      vec3 light = mix(uDayGain * mask.r, root * root * 4.0 * uNightGain + uDusk * mask.r, uNight);
      // дальше карты света — ровный полумрак
      float beyond = smoothstep(43.0, 47.5, max(abs(vWorld.x), abs(vWorld.z)));
      light = mix(light, mix(uDayGain * 0.8, vec3(0.16, 0.18, 0.22), uNight), beyond);
      mask.gb *= 1.0 - beyond;
      light = light * carShade(vWorld.xz) + carBeam(vWorld.xz) * uNight;
      vec3 a = texture2D(tAsphalt, vMap).rgb;
      vec3 g = texture2D(tLeaves, vMap * 1.37 + 0.31).rgb;
      float la = a.g;
      // листья ложатся рваным краем: сначала светлые
      float lawn = smoothstep(0.35, 0.65, mask.g + (g.r - 0.35) * 0.55);
      float pud = mask.b * (1.0 - lawn);
      vec3 base = mix(a * 0.78, mix(vec3(dot(g, vec3(0.3, 0.6, 0.1))), g, 0.62) * vec3(0.98, 0.9, 0.66), lawn) * (1.0 - 0.45 * pud);
      vec3 col = base * light;
      vec3 v = normalize(cameraPosition - vWorld);
      float bump = (la - 0.36) * (1.0 - pud);
      vec3 n = normalize(vec3(bump * 0.35, 1.0, bump * -0.22));
      vec3 r = reflect(-v, n);
      float f = 0.03 + 0.97 * pow(1.0 - clamp(v.y, 0.0, 1.0), 5.0);
      float wet = (1.0 - lawn) * mix(0.35, 1.0, pud);
      // вдоль земли отражаются дома и деревья, небо — только выше их крыш
      float open = smoothstep(0.06, 0.5, abs(r.y));
      col += skyIn(vec3(r.x, abs(r.y), r.z)) * f * wet * open * mix(0.35, 0.8, uNight);
      vec3 rough = lampGlints(r, 0.055, 0.34) * (0.25 + 2.2 * smoothstep(0.25, 0.62, la));
      vec3 calm = lampGlints(r, 0.022, 0.075) * 3.0;
      col += mix(rough, calm, pud) * (1.0 - lawn) * (0.16 + f) * 1.3 * uNight;
      gl_FragColor = vec4(col, 1.0);
      ${QO}
    }`,{...$D,tAsphalt:tk(e.asphalt),tLeaves:tk(e.leaves),tNight:tk(e.night),tDay:tk(e.day)})}function ok(e,t={}){return ek(`city-window`,`${KO}
    void main() {
      ${qO}
      vAlbedo = _albedo;
      ${JO}
      ${t.hideNear?rk:``}
    }`,`${ZO}
    uniform sampler2D tRooms;
    uniform float uWindowGain;
    uniform float uLampGain;
    ${UO}
    void main() {
      vec3 col;
      if (vMap.x < -0.5) {
        vec3 lamp = vAlbedo.rgb * vAlbedo.rgb;
        col = mix(vec3(0.55) * uDayGain, lamp * vAlbedo.a * uLampGain, uNight);
      } else {
        vec3 n = normalize(vNrm);
        vec3 v = normalize(cameraPosition - vWorld);
        float nv = max(dot(n, v), 0.18);
        vec3 t = normalize(cross(vec3(0.0, 1.0, 0.0), n));
        // комната на 0.3 м глубже стекла; ячейка — 1.84 м
        vec2 shift = clamp(-vec2(dot(v, t), v.y) / nv * 0.30, -0.19, 0.19) / 1.84;
        shift.x *= vAlbedo.g > 0.5 ? -1.0 : 1.0;
        // мип-уровень — по несдвинутым координатам: на краях сдвига нет швов
        float on = vAlbedo.a;
        float seed = lwSeed(vAlbedo.b);
        vec2 at = lwRoom(vMap, seed, on);
        vec3 room = textureGrad(tRooms, at + shift * vec2(0.125, 0.25), dFdx(vMap), dFdy(vMap)).rgb;
        float tint = vAlbedo.r * 1.2;
        float lum = max(room.r, max(room.g, room.b));
        // лампы накаливания: окна золотые, а не лимонные
        vec3 lit = lwLight(room * vec3(1.12, 0.93, 0.7) * (0.75 + 1.9 * lum * lum), at, seed) * tint * on * uWindowGain;
        vec3 dark = room * tint * 0.16;
        vec3 night = max(lit, dark);
        col = mix(room * tint * 0.55, night, uNight);
        // стекло: у каждого окна свой наклон — небо отражается вразнобой
        vec3 gn = normalize(n + t * (vAlbedo.b - 0.5) * 0.10 + vec3(0.0, (fract(vAlbedo.b * 7.3) - 0.5) * 0.12, 0.0));
        vec3 r = reflect(-v, gn);
        float f = 0.06 + 0.8 * pow(1.0 - clamp(dot(gn, v), 0.0, 1.0), 4.0);
        col += skyIn(r) * f * mix(1.0, 0.9, uNight);
      }
      gl_FragColor = vec4(col, 1.0);
      ${QO}
    }`,{tRooms:tk(e)})}function sk(e){return ek(`city-bark`,`${KO}${YO}
    void main() {
      ${qO}
      ${XO}
      ${JO}
    }`,`${ZO}
    uniform sampler2D tBark;
    varying vec3 vLight;
    void main() {
      vec3 b = texture2D(tBark, vMap).rgb;
      vec3 n = normalize(vNrm);
      vec3 v = normalize(cameraPosition - vWorld);
      float rim = pow(1.0 - clamp(abs(dot(n, v)), 0.0, 1.0), 4.0);
      vec3 col = vAlbedo.rgb * b * vLight * 1.7 + skyIn(reflect(-v, n)) * rim * 0.12;
      gl_FragColor = vec4(col, 1.0);
      ${QO}
    }`,{tBark:tk(e)})}function ck(e){let t=ek(`city-leaves`,`${KO}${YO}
    uniform float uTime;
    void main() {
      ${qO}
      ${XO}
      float gust = sin(uTime * 0.7 + world.x * 0.21 + world.z * 0.17) * 0.6 + 0.8;
      float flutter = sin(uTime * 2.9 + world.x * 2.3 + world.y * 1.7) + 0.6 * sin(uTime * 4.7 + world.z * 3.1);
      world.xyz += vec3(0.034, 0.018, 0.028) * flutter * gust * _albedo.a;
      ${JO}
    }`,`${ZO}
    uniform sampler2D tLeaf;
    uniform vec2 uAtlas;
    varying vec3 vLight;
    void main() {
      vec4 c = texture2D(tLeaf, vMap);
      // вдали мип-уровни размывают альфу — подтягиваем, чтобы крона не редела
      vec2 p = vMap * uAtlas;
      vec2 dx = dFdx(p);
      vec2 dy = dFdy(p);
      float lod = 0.5 * log2(max(max(dot(dx, dx), dot(dy, dy)), 1e-6));
      float a = c.a * (1.0 + clamp(lod, 0.0, 6.0) * 0.28);
      // карточка ребром к зрителю — полоска, а не ветка: растворяем
      vec3 face = normalize(cross(dFdx(vWorld), dFdy(vWorld)) + 1e-9);
      a *= smoothstep(0.10, 0.38, abs(dot(face, normalize(cameraPosition - vWorld))));
      a = clamp((a - 0.42) / max(fwidth(a), 1e-3) + 0.5, 0.0, 1.0);
      if (a < 0.25) discard;
      // рыжее — к жёлтому: под натриевым фонарём осенняя листва золотая, а не красная
      vec3 leaf = mix(vec3(dot(c.rgb, vec3(0.45, 0.5, 0.05))), c.rgb, 0.86) * vec3(1.2, 1.5, 0.95);
      // крона у самого фонаря не должна выгорать до белого
      vec3 glow = vLight / (1.0 + 0.3 * max(vLight.r, max(vLight.g, vLight.b)));
      gl_FragColor = vec4(leaf * vAlbedo.rgb * glow * 1.12, a);
      ${QO}
    }`,{tLeaf:tk(e),uAtlas:{value:new z(1024,512)}});return t.side=2,t.alphaToCoverage=!0,t}function lk(e){return ek(`city-far`,`${KO}
    void main() {
      ${qO}
      ${JO}
    }`,`${ZO}
    uniform sampler2D tFar;
    float farBand(float v, float lo, float hi, float w) { return clamp((v - lo) / w + 0.5, 0.0, 1.0) * clamp((hi - v) / w + 0.5, 0.0, 1.0); }
    float farHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec3 t = texture2D(tFar, vMap).rgb;
      float lum = max(t.r, max(t.g, t.b));
      // чем дальше дом, тем он ближе к цвету вечерней дымки
      float haze = smoothstep(40.0, 220.0, distance(cameraPosition, vWorld));
      vec3 night = t * (0.8 + 2.4 * smoothstep(0.1, 0.8, lum)) + uSkyLow * mix(0.10, 0.26, haze) * step(lum, 0.1);
      // стена не гладкая коробка: сетка 16 × 16 окон картинки — швы панелей, тёмные стёкла, столбцы лоджий (как зимой)
      vec2 g = vMap * 16.0;
      vec2 w = max(fwidth(g), vec2(0.02));
      vec2 cell = floor(g);
      vec2 q = fract(g);
      float loggia = step(abs(mod(cell.x, 5.0) - 2.0), 0.1);
      float joint = max(1.0 - farBand(q.x, 0.025, 0.975, w.x), 1.0 - farBand(q.y, 0.03, 0.97, w.y));
      float pane = farBand(q.x, 0.25, 0.75, w.x) * farBand(q.y, 0.25, 0.77, w.y);
      float wall = 1.0 - smoothstep(0.5, 0.8, vNrm.y);
      float relief = 1.12 + 0.10 * farHash(cell * 1.7) - 0.34 * joint - (0.42 - 0.34 * farHash(cell + 7.0)) * pane + loggia * (0.35 * (1.0 - farBand(q.y, 0.05, 0.40, w.y)) * -1.0 + 0.25);
      night += (relief - 1.0) * wall * uSkyLow * mix(0.24, 0.30, haze) * step(lum, 0.1);
      // днём даль тает в сыром воздухе: и стены, и окна уходят к цвету неба
      vec3 day = vAlbedo.rgb * mix(vec3(0.27, 0.29, 0.32), vec3(0.14, 0.16, 0.19), step(0.03, lum));
      day = mix(day, vec3(0.27, 0.305, 0.35), 0.25 + 0.6 * haze);
      gl_FragColor = vec4(mix(day, vAlbedo.rgb * night, uNight), 1.0);
      ${QO}
    }`,{tFar:tk(e)})}var uk=[1,.6,.26],dk=[[-26,2.75,5,2.6],[-26,2.75,-11,1.5],[5,2.75,-33,1.7],[-5,5.5,35.4,3.2],[-9,5.6,55.8,3],[-1.5,5.8,61.8,3]];function fk(){let e=[...dk,...$w.map(e=>{let t=1.6/Math.hypot(e.face[0],e.face[1]);return[e.x+e.face[0]*t,e.h-.05,e.z+e.face[1]*t,3.4]}),...tO],t=new f;t.setAttribute(`position`,new U(new Float32Array(e.flatMap(([e,t,n])=>[e,t,n])),3)),t.setAttribute(`aSize`,new U(new Float32Array(e.map(e=>e[3])),1)),t.setAttribute(`aColor`,new U(new Float32Array(e.flatMap(e=>e.length>4?new L(e[4]).toArray():[...uk])),3));let n=new at({name:`city-glow`,uniforms:{...$D,uNight:GO.uNight,uScreen:{value:new z(1,1)}},vertexShader:`
      attribute float aSize;
      attribute vec3 aColor;
      uniform vec2 uScreen;
      varying vec3 vColor;
      ${nO}
      void main() {
        float power = 1.0;
        vec3 at = aSize < 0.0 ? carGlow(position, power) : position;
        vColor = aColor * power;
        vec4 mv = modelViewMatrix * vec4(at, 1.0);
        mv.xyz *= 1.0 - 0.5 / max(-mv.z, 1.0); // чуть к зрителю — плафон не режет ореол
        gl_Position = projectionMatrix * mv;
        gl_PointSize = min(abs(aSize) * projectionMatrix[1][1] * uScreen.y * 0.5 / max(-mv.z, 0.5), 480.0);
      }
    `,fragmentShader:`
      uniform float uNight;
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float g = max(0.0, 1.0 - d);
        gl_FragColor = vec4(vColor * (g * g * 0.10 + pow(g, 6.0) * 0.55) * uNight, 1.0);
      }
    `,blending:2,depthWrite:!1,transparent:!0}),r=new vt(t,n);return r.name=`lamp-glow`,r.frustumCulled=!1,r.onBeforeRender=(e,t,r)=>{let i=e.getRenderTarget();i?n.uniforms.uScreen.value.set(i.width,i.height):e.getDrawingBufferSize(n.uniforms.uScreen.value),n.uniformsNeedUpdate=!0},r}var pk=`
  {
    // выше — гибче; опавшие листья на земле лежат
    float sfTall = smoothstep(1.2, 9.0, world.y);
    // порыв: идёт полосой, между порывами почти тихо
    float sfGust = 0.4 + 0.6 * smoothstep(-0.35, 0.95, sin(uTime * 0.33 - world.x * 0.07 - world.z * 0.045) + 0.35 * sin(uTime * 0.71 + world.z * 0.09));
    // группа веток ~2–3 м: своя фаза и свой темп
    float sfPhase = 2.6 * sin(world.x * 0.83 + world.y * 0.31) + 2.6 * sin(world.z * 0.77 - world.y * 0.42);
    float sfBob = sin(uTime * 1.35 + sfPhase) + 0.45 * sin(uTime * 2.15 + sfPhase * 1.7 + 1.3);
    float sfBend = (0.35 + _albedo.a) * sfTall * sfGust;
    world.x += (0.055 + 0.075 * sfBob) * sfBend;
    world.z += (0.03 + 0.05 * sin(uTime * 1.1 + sfPhase * 1.3)) * sfBend;
    world.y -= 0.045 * (0.6 + sfBob) * sfBend;
  }
`,mk=`vWorld = world.xyz;`;function hk(e){let t=e.vertexShader;return t.includes(mk)&&t.includes(`uniform float uTime`)&&(e.vertexShader=t.replace(mk,`${pk}\n  ${mk}`)),e}var gk=8,_k=(e,t)=>dT(`autumn/${e}`,{repeat:!0,...t});function vk(e){let t=e;for(;t.parent;)t=t.parent;return`isScene`in t}async function yk(e,t){let n={repeat:!1},r={color:!1,repeat:!1},[i,a,o,s,c,l,u,d,f,p,m,h,g]=await Promise.all([new Sp().loadAsync(`models/world/yard.glb`),_k(`grunge`,{color:!1}),_k(`brick`,{anisotropy:4}),_k(`brick_red`,{anisotropy:4}),_k(`asphalt`,{anisotropy:8}),_k(`leafground`,{anisotropy:4}),_k(`bark`,{}),_k(`birch`,{}),_k(`leaves`,n),_k(`windows`,{...n,anisotropy:2}),_k(`farhouses`,{}),_k(`lm_night`,r),_k(`lm_day`,r)]),_=[a,o,s,c,l,u,d,f,p,m,h,g],v=()=>_.forEach(e=>e.dispose());if(!vk(e)){v(),i.scene.traverse(e=>e.geometry?.dispose());return}let y={house:()=>nk(a),solid:()=>nk(a),small:()=>nk(a),mast:()=>nk(a,{hideNear:!0}),wall:e=>e===`s`?ik(s,h,g,.62,new L(.85,.74,.7)):ik(o,h,g,.3,new L(.77,.775,.8)),win:()=>ok(p),led:e=>ok(p,{hideNear:e===`e`}),bark:()=>sk(u),birch:()=>sk(d),leaves:()=>hk(ck(f)),litter:()=>ck(f),ground:()=>ak({asphalt:c,leaves:l,night:h,day:g}),far:()=>lk(m)},b=[];i.scene.traverse(e=>{e.isMesh&&b.push(e)});let x=uO(b,YD);PO(b),LO(b);let S=b.filter(e=>[`house_w`,`wall_w`,`win_w`].includes(e.name)).map(e=>{let t=e.clone();return e.name!==`house_w`&&(t.geometry=e.geometry.clone()),t});b=VD(b,[`led_n`,`led_s`,`led_w`]),b=VD(b,[`litter_n`,`litter_s`,`litter_w`,`litter_e`]),b=VD(b,[`win_w`,`win_n`,`win_s`]),b=VD(b,[`wall_w`,`wall_n`]),b=VD(b,[`small_w`,`small_n`]),b=VD(b,[`leaves_w`,`leaves_n`]),b=VD(b,[`bark_w`,`bark_n`]);for(let t of b){let[n,r=``]=t.name.split(`_`),i=y[n]?.(r);i&&(i.uniforms.uvScale.value=t.userData.uvScale??1,t.material.dispose(),t.material=i,t.renderOrder=n===`far`?3:n===`ground`?2:+(n===`leaves`),([`ground`,`solid`,`small`,`litter`].includes(n)||t.name===`bark_e`)&&t.layers.set(3),e.add(t),i.addEventListener(`dispose`,v))}e.add(fk());let C=new Ct;C.name=`nearSideHouse`;for(let e of S){let t=y[e.name.split(`_`)[0]](`w`);t.uniforms.uvScale.value=e.userData.uvScale??1,e.material=t,e.layers.set(3),C.add(e)}C.rotation.y=Math.PI,C.position.x=gk,e.add(C);let w;if(x){w=cO(x,nk(a),YD,GO.uLamps.value,t);for(let t of[w.mesh,w.door])t&&(t.layers.set(3),e.add(t))}return e.updateMatrixWorld(!0),e.traverse(e=>e.matrixAutoUpdate=!1),w}function bk(e,t){let n=new Ct;n.name=`autumn-city`;let r;return{group:n,ready:yk(n,t).then(e=>void(r=e)).catch(e=>console.warn(`Осенний двор не загрузился`,e)),update(e,t){GO.uTime.value=t%600,r?.update(t)},setNight(e){GO.uNight.value=e*e*(3-2*e)}}}var xk=[`joyArms`,`cheer`,`applaud`,`joyDance`,`happy`],Sk=[`joyClap`,`joyFists`,`joyWave`,`joyPoint`,`joyHeart`,`joyFive`],Ck=[`sadHead`,`sadShrug`,`sadSwipe`,`sadCome`],wk=[`wait`,`lean`,`fanPockets`,`fanRub`,`idle`,`sadHips`],Tk=[`sadCome`,`joyPoint`,`joyClap`,`sadCome`,`joyWave`,`sadShrug`];function Ek(e,t){let n=[...e];for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}return n}function Dk(e,t){let n=Ek(e,t),r=0;return()=>n[r++%n.length]}function Ok(e,t){let n=[];return()=>(n.length?n:n=Ek(e,t)).pop()}function kk(e,t,n,r){let i=[],a=e===`goal`||e===`end`,o=Dk(xk,r),s=Dk(Sk,r),c=Dk(Ck,r),l=Ek(t.map((e,t)=>t),r),u=a?Math.round(t.length*.8):Math.min(t.length,1+Math.floor(r()*3)),d=(a?.85:.5)/Math.max(1,u);return l.slice(0,u).forEach((l,u)=>{let f=t[l],p=.05+d*(u+r()*.7),m=n===null||f.team===n,h={id:l,at:p,clip:``,loop:``,until:0};if(e===`near`)h.clip=c();else if(a)f.seated?h.clip=m?s():c():m?(h.loop=o(),h.until=p+3.2+r()*3.4,r()<.4&&(h.clip=s())):(h.clip=c(),h.loop=r()<.5?`sadHips`:``,h.until=p+4+r()*3);else{if(!m)return;h.clip=s()}i.push(h)}),i}var Ak=e=>.91+.18*(e*.618034%1),jk=class{people;lib;rand;plans=[];until;bored;fidget;t=0;constructor(e,t,n){this.people=e,this.lib=t,this.rand=n,this.until=new Float64Array(e.length),this.bored=new Float64Array(e.length).map(()=>2+n()*16),this.fidget=Ok(Tk,n);for(let t of e)t.anim.detail=`crowd`}react(e,t){if(e===`goal`||e===`end`)this.plans.length=0;else if(this.plans.length)return;for(let n of kk(e,this.people,t,this.rand))this.plans.push({...n,at:n.at+this.t,until:n.until&&n.until+this.t})}update(e,t){this.t+=e;let{plans:n,people:r,t:i,until:a,bored:o}=this;for(let e=n.length-1;e>=0;e--){let t=n[e];if(t.at>i)continue;n.splice(e,1);let s=r[t.id];t.loop in this.lib.clips&&(s.anim.setIdle(t.loop,.35),a[t.id]=t.until),this.gesture(s,t.clip),o[t.id]=i+9+this.rand()*12}for(let n=0;n<r.length;n++){let s=r[n];a[n]>0&&a[n]<i&&(a[n]=0,s.anim.setIdle(s.rest,.7)),o[n]<i&&(o[n]=i+8+this.rand()*16,s.seated||this.rand()<.45?this.gesture(s,this.fidget()):(s.rest=this.pose(s.rest),a[n]||s.anim.setIdle(s.rest,1.1))),t?s.anim.lookAt(t.x,t.y,t.z):s.anim.lookAt(null),s.anim.update(e*Ak(n),0)}}gesture(e,t){t in this.lib.clips&&!e.anim.busy&&e.anim.play({name:t,layer:`upper`,fadeIn:.25,fadeOut:.4,speed:.88+this.rand()*.24})}pose(e){let t=e,n=1/0;for(let r of wk){if(r===e||!(r in this.lib.clips))continue;let i=this.rand()*.9;for(let e of this.people)e.rest===r&&i++;i<n&&(n=i,t=r)}return t}},Mk=[`#232a35`,`#2b3547`,`#343a42`,`#262c2e`,`#443c34`,`#2c394a`,`#3b4237`,`#1d222a`],Nk=[`#121417`,`#1b1f26`,`#22201f`,`#171b22`],Pk=[`#14161b`,`#1b1d22`,`#1c2130`,`#1e1b19`],Fk=[`#141414`,`#1d1a18`,`#26282c`],Ik=[`#7a2f26`,`#2f4a63`,`#b08a3c`,`#3f5a48`,`#22262c`,`#5a4632`,`#8d8f8c`,`#31384a`],Lk=[[`#8a2a24`,`#b0a697`,`#5c211e`],[`#a9a294`,`#31507f`,`#d0cabc`]],Rk=[[`#4a2a2b`,`#74352d`,`#33262a`,`#5f3a34`],[`#2f4163`,`#39506e`,`#27324a`,`#5f6771`]],zk=(e,t)=>({coat:Rk[e][t*7%4],hat:Lk[e][t*5%3]});function Bk(e,t,n={}){let r=n.look===`city`,i=r?Ik:Mk,a=new Ct;a.name=`autumn-crowd`;let o=sn(e+31),s=[],c=(e,...n)=>[e,...n,`idle`].find(e=>e in t.clips);for(let[e,l]of(n.people??tT).entries()){let n=e*5>>1&1?1:0,u=l.idle===`sit`,d=c(l.idle,u?`sit`:`wait`),f=o.pick(Pk),p=o.pick(Nk),m=e%3!=1,h=av(t.bones,{skin:o.pick(r?$_:$_.slice(0,2)),hair:`#2b2018`,top:m?zk(n,e).coat:o.pick(i),bottom:f,socks:f,shoes:o.pick(Fk),winter:m?{hat:zk(n,e).hat,pompom:p,scarf:p,fan:m}:r&&o.next()<.5?void 0:{hat:p,pompom:p,scarf:o.pick(i)},scale:o.range(.97,1.05)}),g=u?.52-t.clips[d].hipY*h.root.scale.y:FO;h.root.position.set(l.x,g,l.z),h.root.rotation.y=l.ry,h.root.traverse(e=>{if(e.castShadow=!1,!(`isSkinnedMesh`in e))return;let t=e;t.boundingSphere=new Be(new J(0,.95,0),1.3),t.frustumCulled=!0,e.layers.disable(0),e.layers.enable(3)}),bb([h.root]),a.add(h.root),s.push({anim:new np(h,t,d),rest:d,seated:u,team:n})}let l=o.pick(Pk),u=new PD(r?AD:OD,t,{skin:o.pick(r?$_:$_.slice(0,2)),hair:`#2b2018`,top:r?`#8a6a3a`:`#3f4a3c`,bottom:l,socks:l,shoes:o.pick(Fk),winter:{hat:`#2a2c30`,pompom:`#2a2c30`,scarf:`#7b3b2e`}},a,r?ID:void 0,n.visit),d=new jk(s,t,o.next);return{group:a,update(e,t,n){d.update(e,n??null),u.update(e,n??null)},setNight(){},cheer:(e,t)=>d.react(e,t)}}var Vk=JSON.parse(`[[-26.034,4.709,0.021,1,1.0],[-26.039,4.648,-0.126,4,1.0],[-26.027,4.615,-0.271,2,1.0],[-26.021,4.591,-0.436,3,1.0],[-26.03,4.579,-0.562,1,1.0],[-26.008,4.581,-0.72,4,1.0],[-26.042,4.59,-0.898,2,1.0],[-26.031,4.625,-1.028,3,1.0],[-26.049,4.665,-1.159,1,1.0],[-26.02,4.692,-1.331,4,1.0],[-26.035,4.691,-1.486,2,1.0],[-26.038,4.651,-1.633,3,1.0],[-26.025,4.633,-1.789,1,1.0],[-26.037,4.594,-1.918,4,1.0],[-26.045,4.579,-2.078,2,1.0],[-26.023,4.576,-2.212,3,1.0],[-26.041,4.609,-2.377,1,1.0],[-26.04,4.613,-2.516,4,1.0],[-26.031,4.652,-2.67,2,1.0],[-26.022,4.684,-2.815,3,1.0],[-26.036,7.495,12.823,1,1.0],[-26.035,7.453,12.675,4,1.0],[-26.027,7.418,12.522,2,1.0],[-26.039,7.396,12.363,3,1.0],[-26.025,7.386,12.224,1,1.0],[-26.036,7.377,12.077,4,1.0],[-26.047,7.408,11.923,2,1.0],[-26.032,7.426,11.782,3,1.0],[-26.033,7.449,11.624,1,1.0],[-26.021,7.499,11.467,4,1.0],[-26.042,7.506,11.327,2,1.0],[-26.046,7.456,11.191,3,1.0],[-26.031,7.414,11.032,1,1.0],[-26.023,7.4,10.872,4,1.0],[-26.041,7.378,10.725,2,1.0],[-26.02,7.374,10.573,3,1.0],[-26.04,7.394,10.424,1,1.0],[-26.017,7.427,10.273,4,1.0],[-26.026,7.459,10.132,2,1.0],[-26.01,7.495,9.973,3,1.0],[-26.033,7.485,0.02,1,1.0],[-26.033,7.446,-0.131,4,1.0],[-26.024,7.42,-0.264,2,1.0],[-26.034,7.396,-0.434,3,1.0],[-26.019,7.369,-0.57,1,1.0],[-26.02,7.374,-0.718,4,1.0],[-26.023,7.386,-0.882,2,1.0],[-26.039,7.426,-1.026,3,1.0],[-26.036,7.453,-1.178,1,1.0],[-26.028,7.51,-1.331,4,1.0],[-26.032,7.51,-1.46,2,1.0],[-26.023,7.46,-1.622,3,1.0],[-26.029,7.426,-1.782,1,1.0],[-26.012,7.376,-1.929,4,1.0],[-26.031,7.381,-2.081,2,1.0],[-26.041,7.385,-2.21,3,1.0],[-26.026,7.394,-2.361,1,1.0],[-26.028,7.412,-2.526,4,1.0],[-26.042,7.46,-2.686,2,1.0],[-26.007,7.506,-2.835,3,1.0],[-26.021,10.279,0.044,1,1.0],[-26.011,10.245,-0.117,4,1.0],[-26.016,10.203,-0.256,2,1.0],[-26.022,10.179,-0.414,3,1.0],[-26.023,10.183,-0.565,1,1.0],[-26.021,10.165,-0.75,4,1.0],[-26.033,10.195,-0.875,2,1.0],[-26.018,10.189,-1.025,3,1.0],[-26.007,10.235,-1.169,1,1.0],[-26.025,10.279,-1.337,4,1.0],[-26.027,10.277,-1.488,2,1.0],[-26.038,10.234,-1.623,3,1.0],[-26.025,10.211,-1.776,1,1.0],[-26.027,10.175,-1.937,4,1.0],[-26.028,10.178,-2.078,2,1.0],[-26.034,10.152,-2.221,3,1.0],[-26.023,10.187,-2.384,1,1.0],[-26.027,10.194,-2.518,4,1.0],[-26.037,10.233,-2.689,2,1.0],[-26.036,10.278,-2.82,3,1.0],[-24.986,2.707,6.677,0,1.1],[-24.995,2.66,6.54,0,1.1],[-25.004,2.631,6.425,0,1.1],[-25.007,2.593,6.293,0,1.1],[-25.002,2.58,6.135,0,1.1],[-24.994,2.559,6.024,0,1.1],[-25.009,2.572,5.869,0,1.1],[-24.996,2.577,5.752,0,1.1],[-25.004,2.57,5.599,0,1.1],[-24.996,2.603,5.478,0,1.1],[-25.005,2.636,5.333,0,1.1],[-25.002,2.663,5.194,0,1.1],[-25.001,2.694,5.063,0,1.1],[-25.009,2.703,4.942,0,1.1],[-25.004,2.658,4.78,0,1.1],[-25.012,2.634,4.662,0,1.1],[-24.996,2.604,4.538,0,1.1],[-24.989,2.586,4.392,0,1.1],[-24.986,2.565,4.267,0,1.1],[-25.008,2.544,4.13,0,1.1],[-25.017,2.568,3.987,0,1.1],[-24.997,2.586,3.847,0,1.1],[-25.005,2.599,3.712,0,1.1],[-25.0,2.637,3.593,0,1.1],[-24.997,2.669,3.46,0,1.1],[-25.003,2.711,3.318,0,1.1],[-27.02,1.95,-17.092,4,0.8],[-27.02,2.028,-17.224,1,0.8],[-27.02,2.106,-16.922,0,0.8],[-27.02,2.183,-17.209,2,0.8],[-27.02,2.261,-17.071,3,0.8],[-27.02,2.339,-17.04,4,0.8],[-27.02,2.417,-17.163,1,0.8],[-27.02,2.494,-17.049,0,0.8],[-27.02,2.572,-17.1,2,0.8],[-27.02,2.65,-17.092,3,0.8],[-26.042,7.491,-15.987,0,1.0],[-26.036,7.441,-16.121,0,1.0],[-26.015,7.415,-16.297,0,1.0],[-26.029,7.402,-16.423,0,1.0],[-26.032,7.378,-16.582,0,1.0],[-26.024,7.366,-16.724,0,1.0],[-26.022,7.397,-16.886,0,1.0],[-26.036,7.427,-17.013,0,1.0],[-26.032,7.459,-17.172,0,1.0],[-26.025,7.512,-17.323,0,1.0],[-26.031,7.501,-17.467,0,1.0],[-26.029,7.47,-17.638,0,1.0],[-26.032,7.419,-17.757,0,1.0],[-26.03,7.394,-17.918,0,1.0],[-26.04,7.375,-18.079,0,1.0],[-26.017,7.372,-18.225,0,1.0],[-26.022,7.39,-18.363,0,1.0],[-26.032,7.42,-18.518,0,1.0],[-26.023,7.439,-18.686,0,1.0],[-26.043,7.494,-18.822,0,1.0],[-26.03,7.489,28.82,0,1.0],[-26.04,7.447,28.68,0,1.0],[-26.031,7.427,28.524,0,1.0],[-26.028,7.379,28.361,0,1.0],[-26.028,7.368,28.224,0,1.0],[-26.033,7.385,28.071,0,1.0],[-26.023,7.394,27.92,0,1.0],[-26.024,7.423,27.778,0,1.0],[-26.024,7.454,27.619,0,1.0],[-26.022,7.501,27.467,0,1.0],[-26.033,7.492,27.321,0,1.0],[-26.023,7.451,27.184,0,1.0],[-26.028,7.406,27.021,0,1.0],[-26.035,7.412,26.875,0,1.0],[-26.033,7.39,26.722,0,1.0],[-26.019,7.372,26.576,0,1.0],[-26.025,7.412,26.424,0,1.0],[-26.024,7.406,26.271,0,1.0],[-26.027,7.462,26.14,0,1.0],[-26.024,7.49,25.989,0,1.0],[-26.053,11.92,28.836,0,1.0],[-26.043,11.885,28.709,0,1.0],[-26.042,11.909,28.57,0,1.0],[-26.059,11.891,28.443,0,1.0],[-26.043,11.872,28.301,0,1.0],[-26.061,11.876,28.175,0,1.0],[-26.056,11.88,28.061,0,1.0],[-26.046,11.867,27.913,0,1.0],[-26.047,11.869,27.792,0,1.0],[-26.045,11.868,27.661,0,1.0],[-26.049,11.86,27.525,0,1.0],[-26.041,11.86,27.395,0,1.0],[-26.049,11.865,27.276,0,1.0],[-26.064,11.858,27.138,0,1.0],[-26.057,11.868,27.001,0,1.0],[-26.04,11.869,26.892,0,1.0],[-26.047,11.865,26.753,0,1.0],[-26.044,11.858,26.616,0,1.0],[-26.056,11.892,26.495,0,1.0],[-26.05,11.892,26.364,0,1.0],[-26.045,11.902,26.237,0,1.0],[-26.064,11.909,26.092,0,1.0],[-26.038,11.908,25.961,0,1.0],[-27.02,1.95,-20.394,4,0.8],[-27.02,2.028,-20.526,1,0.8],[-27.02,2.106,-20.224,0,0.8],[-27.02,2.183,-20.511,2,0.8],[-27.02,2.261,-20.373,3,0.8],[-27.02,2.339,-20.342,4,0.8],[-27.02,2.417,-20.465,1,0.8],[-27.02,2.494,-20.351,0,0.8],[-27.02,2.572,-20.403,2,0.8],[-27.02,2.65,-20.394,3,0.8],[-27.02,7.55,-29.93,4,0.8],[-27.02,7.628,-30.062,1,0.8],[-27.02,7.706,-29.76,0,0.8],[-27.02,7.783,-30.047,2,0.8],[-27.02,7.861,-29.909,3,0.8],[-27.02,7.939,-29.878,4,0.8],[-27.02,8.017,-30.001,1,0.8],[-27.02,8.094,-29.887,0,0.8],[-27.02,8.172,-29.939,2,0.8],[-27.02,8.25,-29.93,3,0.8],[-26.024,13.105,-31.966,0,1.0],[-26.025,13.056,-32.122,0,1.0],[-26.026,13.013,-32.267,0,1.0],[-26.025,13.0,-32.423,0,1.0],[-26.034,12.994,-32.574,0,1.0],[-26.024,12.966,-32.731,0,1.0],[-26.038,12.977,-32.885,0,1.0],[-26.034,13.025,-33.038,0,1.0],[-26.033,13.053,-33.183,0,1.0],[-26.011,13.101,-33.334,0,1.0],[-26.029,13.116,-33.476,0,1.0],[-26.039,13.058,-33.617,0,1.0],[-26.019,13.016,-33.777,0,1.0],[-26.027,13.009,-33.921,0,1.0],[-26.029,12.99,-34.075,0,1.0],[-26.037,12.985,-34.221,0,1.0],[-26.015,12.988,-34.365,0,1.0],[-26.032,13.027,-34.509,0,1.0],[-26.033,13.063,-34.671,0,1.0],[-26.032,13.105,-34.822,0,1.0],[-2.819,4.718,-33.033,0,1.0],[-2.673,4.653,-33.029,0,1.0],[-2.525,4.63,-33.021,0,1.0],[-2.383,4.598,-33.032,0,1.0],[-2.238,4.579,-33.026,0,1.0],[-2.064,4.585,-33.018,0,1.0],[-1.92,4.594,-33.032,0,1.0],[-1.791,4.609,-33.023,0,1.0],[-1.627,4.653,-33.034,0,1.0],[-1.467,4.7,-33.023,0,1.0],[-1.326,4.705,-33.019,0,1.0],[-1.173,4.663,-33.039,0,1.0],[-1.026,4.605,-33.024,0,1.0],[-0.868,4.593,-33.031,0,1.0],[-0.729,4.575,-33.018,0,1.0],[-0.576,4.584,-33.009,0,1.0],[-0.417,4.606,-33.019,0,1.0],[-0.275,4.632,-33.023,0,1.0],[-0.122,4.647,-33.021,0,1.0],[0.033,4.693,-33.034,0,1.0],[7.642,4.739,-34.024,0,1.0],[7.663,4.918,-34.002,0,1.0],[7.656,5.089,-34.017,0,1.0],[7.655,5.278,-34.031,0,1.0],[7.64,5.444,-34.008,0,1.0],[7.648,5.616,-34.019,0,1.0],[7.655,5.803,-34.029,0,1.0],[7.732,5.901,-34.027,0,1.0],[7.921,5.898,-34.015,0,1.0],[8.098,5.896,-34.02,0,1.0],[8.252,5.891,-34.025,0,1.0],[8.422,5.898,-34.013,0,1.0],[8.599,5.906,-34.02,0,1.0],[8.772,5.887,-34.023,0,1.0],[8.846,5.817,-34.017,0,1.0],[8.852,5.615,-34.008,0,1.0],[8.853,5.454,-34.016,0,1.0],[8.852,5.258,-34.014,0,1.0],[8.845,5.098,-34.011,0,1.0],[8.855,4.911,-34.019,0,1.0],[8.854,4.74,-34.016,0,1.0],[9.968,4.697,-33.023,1,1.0],[10.126,4.667,-33.054,4,1.0],[10.281,4.622,-33.038,2,1.0],[10.413,4.591,-33.017,3,1.0],[10.58,4.579,-33.042,1,1.0],[10.721,4.576,-33.034,4,1.0],[10.877,4.603,-33.032,2,1.0],[11.029,4.615,-33.042,3,1.0],[11.166,4.659,-33.02,1,1.0],[11.329,4.71,-33.03,4,1.0],[11.49,4.694,-33.022,2,1.0],[11.619,4.663,-33.028,3,1.0],[11.775,4.628,-33.021,1,1.0],[11.919,4.588,-33.037,4,1.0],[12.065,4.587,-33.031,2,1.0],[12.231,4.586,-33.029,3,1.0],[12.363,4.596,-33.038,1,1.0],[12.53,4.62,-33.022,4,1.0],[12.681,4.661,-33.02,2,1.0],[12.823,4.699,-33.031,3,1.0],[3.314,2.702,-31.997,0,1.1],[3.441,2.657,-32.005,0,1.1],[3.585,2.62,-32.001,0,1.1],[3.734,2.61,-32.009,0,1.1],[3.867,2.565,-31.995,0,1.1],[3.996,2.558,-32.005,0,1.1],[4.123,2.552,-32.006,0,1.1],[4.259,2.574,-31.994,0,1.1],[4.398,2.573,-32.005,0,1.1],[4.53,2.609,-31.999,0,1.1],[4.666,2.625,-31.998,0,1.1],[4.801,2.656,-31.996,0,1.1],[4.937,2.698,-31.991,0,1.1],[5.063,2.712,-32.004,0,1.1],[5.203,2.653,-31.999,0,1.1],[5.345,2.629,-32.01,0,1.1],[5.478,2.598,-32.005,0,1.1],[5.617,2.58,-31.988,0,1.1],[5.735,2.563,-31.996,0,1.1],[5.867,2.556,-31.999,0,1.1],[6.011,2.558,-32.002,0,1.1],[6.14,2.574,-32.012,0,1.1],[6.269,2.591,-32.003,0,1.1],[6.412,2.643,-31.994,0,1.1],[6.541,2.658,-31.992,0,1.1],[6.665,2.701,-31.99,0,1.1],[-6.026,4.686,-33.031,0,1.0],[-5.856,4.643,-33.019,0,1.0],[-5.724,4.611,-33.026,0,1.0],[-5.573,4.587,-33.034,0,1.0],[-5.416,4.583,-33.016,0,1.0],[-5.264,4.577,-33.027,0,1.0],[-5.138,4.574,-33.033,0,1.0],[-4.974,4.596,-33.028,0,1.0],[-4.82,4.648,-33.016,0,1.0],[-4.68,4.684,-33.018,0,1.0],[-4.515,4.696,-33.023,0,1.0],[-4.364,4.641,-33.034,0,1.0],[-4.223,4.617,-33.035,0,1.0],[-4.072,4.584,-33.03,0,1.0],[-3.929,4.559,-33.037,0,1.0],[-3.776,4.56,-33.028,0,1.0],[-3.617,4.581,-33.016,0,1.0],[-3.466,4.604,-33.029,0,1.0],[-3.319,4.637,-33.027,0,1.0],[-3.183,4.687,-33.037,0,1.0],[-14.537,4.75,-34.02,4,0.8],[-14.405,4.828,-34.02,1,0.8],[-14.707,4.906,-34.02,0,0.8],[-14.42,4.983,-34.02,2,0.8],[-14.558,5.061,-34.02,3,0.8],[-14.589,5.139,-34.02,4,0.8],[-14.466,5.217,-34.02,1,0.8],[-14.58,5.294,-34.02,0,0.8],[-14.528,5.372,-34.02,2,0.8],[-14.537,5.45,-34.02,3,0.8],[-5.595,7.555,-34.021,0,1.0],[-5.59,7.7,-34.022,0,1.0],[-5.604,7.906,-34.023,0,1.0],[-5.611,8.067,-34.029,0,1.0],[-5.604,8.245,-34.014,0,1.0],[-5.609,8.441,-34.017,0,1.0],[-5.597,8.62,-34.024,0,1.0],[-5.496,8.708,-34.026,0,1.0],[-5.304,8.695,-34.01,0,1.0],[-5.104,8.712,-34.015,0,1.0],[-4.922,8.694,-34.035,0,1.0],[-4.732,8.696,-34.021,0,1.0],[-4.527,8.692,-34.026,0,1.0],[-4.446,8.609,-34.02,0,1.0],[-4.448,8.415,-34.032,0,1.0],[-4.449,8.241,-34.021,0,1.0],[-4.456,8.085,-34.018,0,1.0],[-4.449,7.903,-34.022,0,1.0],[-4.448,7.723,-34.006,0,1.0],[-4.441,7.546,-34.02,0,1.0],[-6.035,9.099,-33.05,0,1.0],[-5.911,9.092,-33.052,0,1.0],[-5.764,9.087,-33.043,0,1.0],[-5.644,9.082,-33.061,0,1.0],[-5.513,9.083,-33.042,0,1.0],[-5.375,9.08,-33.046,0,1.0],[-5.252,9.078,-33.037,0,1.0],[-5.12,9.075,-33.054,0,1.0],[-4.991,9.053,-33.039,0,1.0],[-4.861,9.046,-33.049,0,1.0],[-4.73,9.071,-33.054,0,1.0],[-4.595,9.069,-33.055,0,1.0],[-4.478,9.067,-33.046,0,1.0],[-4.34,9.07,-33.043,0,1.0],[-4.223,9.064,-33.047,0,1.0],[-4.089,9.073,-33.038,0,1.0],[-3.953,9.064,-33.062,0,1.0],[-3.819,9.077,-33.054,0,1.0],[-3.7,9.076,-33.052,0,1.0],[-3.556,9.082,-33.051,0,1.0],[-3.421,9.098,-33.055,0,1.0],[-3.315,9.102,-33.046,0,1.0],[-3.167,9.098,-33.038,0,1.0],[-5.602,10.327,-34.029,1,1.0],[-5.587,10.511,-34.04,4,1.0],[-5.575,10.707,-34.022,2,1.0],[-5.6,10.869,-34.022,3,1.0],[-5.596,11.046,-34.027,1,1.0],[-5.591,11.221,-34.028,4,1.0],[-5.599,11.399,-34.012,2,1.0],[-5.515,11.497,-34.03,3,1.0],[-5.317,11.491,-34.02,1,1.0],[-5.118,11.497,-34.015,4,1.0],[-4.92,11.501,-34.024,2,1.0],[-4.742,11.508,-34.009,3,1.0],[-4.542,11.499,-34.019,1,1.0],[-4.454,11.413,-34.011,4,1.0],[-4.449,11.235,-34.023,2,1.0],[-4.452,11.05,-34.022,3,1.0],[-4.436,10.877,-34.013,1,1.0],[-4.449,10.69,-34.018,4,1.0],[-4.431,10.532,-33.994,2,1.0],[-4.445,10.336,-34.013,3,1.0],[-6.012,10.293,-33.037,1,1.0],[-5.893,10.252,-33.032,4,1.0],[-5.716,10.226,-33.032,2,1.0],[-5.574,10.185,-33.039,3,1.0],[-5.427,10.188,-33.04,1,1.0],[-5.27,10.196,-33.039,4,1.0],[-5.141,10.194,-33.045,2,1.0],[-4.982,10.232,-33.019,3,1.0],[-4.822,10.255,-33.025,1,1.0],[-4.684,10.294,-33.025,4,1.0],[-4.526,10.301,-33.029,2,1.0],[-4.379,10.248,-33.034,3,1.0],[-4.235,10.212,-33.038,1,1.0],[-4.072,10.198,-33.033,4,1.0],[-3.936,10.19,-33.036,2,1.0],[-3.788,10.178,-33.02,3,1.0],[-3.637,10.178,-33.038,1,1.0],[-3.461,10.23,-33.032,4,1.0],[-3.33,10.253,-33.021,2,1.0],[-3.175,10.292,-33.017,3,1.0],[1.239,1.95,34.02,4,0.8],[1.107,2.028,34.02,1,0.8],[1.409,2.106,34.02,0,0.8],[1.123,2.183,34.02,2,0.8],[1.26,2.261,34.02,3,0.8],[1.291,2.339,34.02,4,0.8],[1.168,2.417,34.02,1,0.8],[1.282,2.494,34.02,0,0.8],[1.231,2.572,34.02,2,0.8],[1.239,2.65,34.02,3,0.8],[1.136,5.0,34.02,4,0.8],[1.004,5.078,34.02,1,0.8],[1.306,5.156,34.02,0,0.8],[1.019,5.233,34.02,2,0.8],[1.157,5.311,34.02,3,0.8],[1.188,5.389,34.02,4,0.8],[1.065,5.467,34.02,1,0.8],[1.179,5.544,34.02,0,0.8],[1.127,5.622,34.02,2,0.8],[1.136,5.7,34.02,3,0.8],[-11.148,11.335,33.036,0,1.0],[-11.314,11.271,33.015,0,1.0],[-11.458,11.224,33.033,0,1.0],[-11.614,11.209,33.019,0,1.0],[-11.768,11.238,33.032,0,1.0],[-11.948,11.272,33.043,0,1.0],[-12.084,11.311,33.018,0,1.0],[-12.241,11.316,33.035,0,1.0],[-12.4,11.266,33.026,0,1.0],[-12.55,11.223,33.016,0,1.0],[-12.715,11.216,33.036,0,1.0],[-12.882,11.224,33.028,0,1.0],[-13.047,11.273,33.021,0,1.0],[-13.195,11.321,33.038,0,1.0],[-6.421,14.14,34.015,0,1.0],[-6.426,14.323,34.021,0,1.0],[-6.429,14.498,34.01,0,1.0],[-6.406,14.66,34.023,0,1.0],[-6.42,14.831,34.011,0,1.0],[-6.415,15.02,34.022,0,1.0],[-6.43,15.201,34.019,0,1.0],[-6.424,15.38,34.022,0,1.0],[-6.509,15.467,34.022,0,1.0],[-6.683,15.469,34.025,0,1.0],[-6.851,15.463,34.011,0,1.0],[-7.014,15.473,34.018,0,1.0],[-7.203,15.473,34.013,0,1.0],[-7.362,15.465,34.009,0,1.0],[-7.428,15.381,34.026,0,1.0],[-7.436,15.215,34.018,0,1.0],[-7.452,15.033,34.023,0,1.0],[-7.446,14.849,34.037,0,1.0],[-7.447,14.681,34.014,0,1.0],[-7.448,14.499,34.016,0,1.0],[-7.43,14.32,34.034,0,1.0],[-7.443,14.13,34.032,0,1.0],[-12.769,0.891,0.7,0,1.15],[-13.609,0.966,2.046,0,1.15],[-14.797,1.046,2.113,4,1.15],[-15.601,1.028,1.412,0,1.15],[-15.744,1.161,0.433,1,1.15],[-15.279,1.22,-0.376,0,1.15],[-14.464,1.198,-0.731,3,1.15],[-13.63,1.294,-0.559,0,1.15],[-13.057,1.402,0.029,2,1.15],[-12.905,1.394,0.807,0,1.15],[-13.186,1.411,1.523,0,1.15],[-13.783,1.53,1.971,4,1.15],[-14.506,1.606,2.043,0,1.15],[-15.147,1.59,1.745,1,1.15],[-15.543,1.619,1.179,0,1.15],[-15.605,1.735,0.508,3,1.15],[-15.337,1.811,-0.093,0,1.15],[-14.824,1.799,-0.482,2,1.15],[-14.201,1.816,-0.576,0,1.15],[-13.62,1.921,-0.368,0,1.15],[-13.212,2.014,0.078,4,1.15],[-13.061,2.019,0.651,0,1.15],[-13.187,2.014,1.218,1,1.15],[-13.551,2.09,1.656,0,1.15],[-14.063,2.201,1.878,3,1.15],[-14.611,2.243,1.847,0,1.15],[-15.078,2.228,1.581,2,1.15],[-15.375,2.259,1.144,0,1.15],[-15.448,2.362,0.63,0,1.15],[-15.293,2.451,0.145,4,1.15],[-14.949,2.462,-0.218,0,1.15],[-14.491,2.453,-0.395,1,1.15],[-14.01,2.509,-0.36,0,1.15],[-13.597,2.617,-0.127,3,1.15],[-13.325,2.687,0.251,0,1.15],[-13.24,2.686,0.701,2,1.15],[-13.348,2.685,1.137,0,1.15],[-13.623,2.753,1.482,0,1.15],[-14.01,2.86,1.68,4,1.15],[-14.435,2.92,1.7,0,1.15],[-14.825,2.916,1.546,1,1.15],[-15.113,2.919,1.253,0,1.15],[-15.254,2.988,0.874,3,1.15],[-15.231,3.093,0.478,0,1.15],[-15.054,3.153,0.131,2,1.15],[-14.758,3.152,-0.111,0,1.15],[-14.396,3.152,-0.214,0,1.15],[-14.031,3.214,-0.165,4,1.15],[-13.72,3.318,0.021,0,1.15],[-13.511,3.386,0.309,1,1.15],[-13.434,3.392,0.65,0,1.15],[-13.496,3.386,0.987,3,1.15],[-13.68,3.435,1.268,0,1.15],[-13.953,3.534,1.452,2,1.15],[-14.27,3.616,1.515,0,1.15],[-14.581,3.636,1.451,0,1.15],[-14.838,3.626,1.277,4,1.15],[-15.006,3.655,1.022,0,1.15],[-15.062,3.742,0.729,1,1.15],[-15.004,3.837,0.443,0,1.15],[-14.845,3.878,0.204,3,1.15],[-14.612,3.872,0.048,0,1.15],[-14.344,3.88,-0.009,2,1.15],[-14.079,3.945,0.039,0,1.15],[-13.857,4.045,0.179,0,1.15],[-13.707,4.113,0.388,4,1.15],[-13.647,4.124,0.631,0,1.15],[-13.681,4.117,0.874,1,1.15],[-13.799,4.152,1.082,0,1.15],[-13.982,4.24,1.228,3,1.15],[-14.2,4.332,1.294,0,1.15],[-14.422,4.373,1.276,2,1.15],[-14.616,4.368,1.181,0,1.15],[-14.758,4.373,1.025,0,1.15],[-14.831,4.432,0.833,4,1.15],[-14.83,4.529,0.633,0,1.15],[-14.758,4.604,0.453,1,1.15],[-14.629,4.625,0.315,0,1.15],[-14.464,4.617,0.236,3,1.15],[-14.287,4.638,0.222,0,1.15],[-14.123,4.712,0.271,2,1.15],[-13.991,4.808,0.373,0,1.15],[-13.908,4.869,0.511,0,1.15],[-13.881,4.877,0.663,4,1.15],[-13.909,4.871,0.81,0,1.15],[-13.985,4.905,0.932,1,1.15],[-14.096,4.988,1.016,0,1.15],[-14.223,5.08,1.053,3,1.15],[-14.35,5.129,1.042,0,1.15],[-14.459,5.131,0.99,2,1.15],[-14.538,5.129,0.906,0,1.15],[-14.58,5.171,0.804,0,1.15],[-14.3,5.701,0.7,4,3.2]]`),Hk=[[1,.62,.26],[1,.1,.06],[.12,.85,.22],[.12,.35,1],[1,.72,.16]];function Uk(){let e=Vk,t=new f;t.setAttribute(`position`,new U(new Float32Array(e.flatMap(e=>[e[0],e[1],e[2]])),3)),t.setAttribute(`aColor`,new U(new Float32Array(e.flatMap(e=>[...Hk[e[3]]])),3)),t.setAttribute(`aBulb`,new U(new Float32Array(e.flatMap((e,t)=>[t*.618%1,e[4]])),2));let n=new at({name:`winter-garlands`,uniforms:{uNight:GO.uNight,uTime:GO.uTime,uScreen:{value:new z(1,1)}},vertexShader:`
      attribute vec3 aColor;
      attribute vec2 aBulb;
      uniform vec2 uScreen;
      uniform float uTime;
      varying vec3 vColor;
      varying float vCore;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float px = projectionMatrix[1][1] * uScreen.y * 0.5 / max(-mv.z, 0.5);
        float want = 0.30 * aBulb.y * px;
        float size = clamp(want, 3.5, 40.0);
        gl_PointSize = size;
        vCore = 0.055 * aBulb.y * px / size;        // лампочка внутри ореола
        float tw = 0.78 + 0.22 * sin(uTime * (0.7 + aBulb.x * 1.3) + aBulb.x * 40.0);
        // мельче точки огонёк не рисуем, а приглушаем
        vColor = aColor * tw * min(1.0, want / size + 0.25);
      }
    `,fragmentShader:`
      uniform float uNight;
      varying vec3 vColor;
      varying float vCore;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float core = 1.0 - smoothstep(vCore, vCore + 0.28, d);
        float halo = pow(max(0.0, 1.0 - d), 3.0);
        gl_FragColor = vec4((vColor * (core * 1.9 + halo * 0.32) + core * 0.28 * vColor.r) * mix(0.22, 1.0, uNight), 1.0);
      }
    `,blending:2,depthWrite:!1,transparent:!0}),r=new vt(t,n);return r.name=`winter-garlands`,r.frustumCulled=!1,r.renderOrder=3,r.onBeforeRender=e=>{let t=e.getRenderTarget();t?n.uniforms.uScreen.value.set(t.width,t.height):e.getDrawingBufferSize(n.uniforms.uScreen.value),n.uniformsNeedUpdate=!0},r}var Wk={uFrost:{value:new L(1,1,1)},uSnowNight:{value:new L(.94,1,1.1)},uSnowBounce:{value:1.22},uNightGain:{value:new L(1.02,1.1,1.26)}},Gk=e=>({value:e}),Kk=`
  uniform vec3 uFrost;
  uniform vec3 uSnowNight;
  uniform float uSnowBounce;
  vec3 frost(float s) {
    float d = s * s * 1.35;
    float sun = smoothstep(0.26, 0.62, d);
    return uFrost * pow(d, 0.70) * mix(vec3(0.80, 0.93, 1.16), vec3(1.10, 1.02, 0.91), sun); // тени подняты: снег вокруг светит сам
  }
  vec3 snowLight(vec3 l) {
    float p = max(l.r, max(l.g, l.b));
    return l / (1.0 + 0.34 * p * uNight + 0.10 * p);
  }
`,qk=`
  attribute vec4 _light;
  uniform vec3 uNightGain;
  varying vec3 vNightLight;
  varying float vDay;
`,Jk=`
  vec3 nightRoot = _light.rgb * _light.a;
  vNightLight = nightRoot * nightRoot * 6.0 * uNightGain;
  vDay = _nrm.w;
`,Yk=`
  varying vec3 vNightLight;
  varying float vDay;
  ${Kk}
`,Xk=`vec3 light = mix(frost(vDay), vNightLight * uSnowBounce, uNight);`;function Zk(e,t,n={}){return ek(`winter-solid`,`${KO}${qk}
    void main() {
      ${qO}
      ${Jk}
      ${JO}
      ${n.hideNear?rk:``}
    }`,`${ZO}${$O}${Yk}
    uniform sampler2D tGrunge;
    uniform sampler2D tSnow;
    void main() {
      ${Xk}
      float gloss = vAlbedo.a;
      vec3 n = normalize(vNrm);
      vec3 v = normalize(cameraPosition - vWorld);
      float nv = clamp(abs(dot(n, v)), 0.0, 1.0);
      float body = step(gloss, 0.004) * smoothstep(0.70, 0.80, min(vAlbedo.r, vAlbedo.g));
      // плоскость с наибольшей проекцией: зерно снега не тянется по склонам
      vec3 an = abs(n);
      vec2 q = an.y > 0.5 ? vWorld.xz : an.x > an.z ? vWorld.zy : vWorld.xy;
      float grain = texture2D(tSnow, q * 0.55).r / 0.70;
      // позёмка: чуть снега на всём, что смотрит вверх под открытым небом
      float open = mix(vDay * 1.3, 0.9, 0.35);
      float dust = smoothstep(0.55, 0.9, n.y) * (1.0 - smoothstep(0.22, 0.36, gloss)) * smoothstep(0.42, 0.62, open * (0.35 + 0.65 * grain));
      float cover = max(body, dust * 0.85);

      float dirt = texture2D(tGrunge, vMap * 0.6).r * 1.62;
      float yellow = smoothstep(0.2, 0.45, vAlbedo.r - vAlbedo.b) * smoothstep(0.45, 0.6, vAlbedo.g / max(vAlbedo.r, 0.01)) * (1.0 - smoothstep(0.3, 0.4, gloss));
      vec3 paint = mix(vAlbedo.rgb, vec3(0.2, 0.15, 0.06), yellow * 0.85);
      vec3 col = paint * mix(dirt, 1.0, smoothstep(0.55, 0.8, gloss)) * light;
      vec3 r = reflect(-v, n);
      float f = gloss * gloss * (0.05 + 0.75 * pow(1.0 - nv, 5.0));
      col += skyIn(r) * f;
      if (gloss > 0.6) col += lampGlints(r, 0.16, 0.13) * uNight * f * 5.0;
      // край снега просвечивает, зёрна искрят
      vec3 white = vec3(0.80, 0.83, 0.87) * mix(1.0, grain, 0.75) * snowLight(light * mix(vec3(1.0), uSnowNight, uNight));
      white += skyIn(vec3(r.x, abs(r.y), r.z)) * 0.05 * pow(1.0 - nv, 3.0);
      col = mix(col, white, cover);
      gl_FragColor = vec4(col, 1.0);
      ${QO}
    }`,{...Wk,tGrunge:Gk(e),tSnow:Gk(t)})}function Qk(e,t,n,r,i,a){return ek(`winter-wall`,`${KO}
    attribute vec2 uv1;
    varying vec2 vLm;
    void main() {
      ${qO}
      vLm = uv1;
      ${JO}
    }`,`${ZO}${Kk}
    uniform sampler2D tBrick;
    uniform sampler2D tSnow;
    uniform sampler2D tNight;
    uniform sampler2D tDay;
    uniform float uTint;
    uniform vec3 uTone;
    uniform vec3 uNightGain;
    varying vec2 vLm;
    void main() {
      vec3 root = texture2D(tNight, vLm).rgb;
      vec3 light = mix(frost(texture2D(tDay, vLm).r), root * root * 4.0 * uNightGain * uSnowBounce, uNight);
      vec3 brick = texture2D(tBrick, vMap).rgb;
      brick = mix(vec3(dot(brick, vec3(0.3, 0.59, 0.11))), brick, uTint) * uTone;
      vec2 q = vec2(vWorld.x + vWorld.z, vWorld.y);
      float g = texture2D(tSnow, q * 0.31).r - 0.70;
      float rime = 1.0 - smoothstep(0.15, 0.95, vWorld.y + g * 6.0); // метель прилепила снег к цоколю
      vec3 col = mix(brick * light, vec3(0.80, 0.83, 0.87) * snowLight(light), rime * 0.75);
      gl_FragColor = vec4(col, 1.0);
      ${QO}
    }`,{...Wk,tBrick:Gk(e),tSnow:Gk(t),tNight:Gk(n),tDay:Gk(r),uTint:{value:i},uTone:{value:a}})}function $k(e){return ek(`winter-ground`,`${KO}
    varying vec2 vLm;
    void main() {
      ${qO}
      vLm = vec2(world.x + 48.0, 48.0 - world.z) / vec2(192.0, 96.0);
      ${JO}
    }`,`${ZO}${$O}${Kk}
    uniform sampler2D tAsphalt;
    uniform sampler2D tSnow;
    uniform sampler2D tNight;
    uniform sampler2D tDay;
    uniform vec3 uNightGain;
    varying vec2 vLm;
    ${eO}
    void main() {
      vec2 lm = clamp(vLm, vec2(0.002), vec2(0.498, 0.998));
      vec3 root = texture2D(tNight, lm).rgb;
      vec3 mask = texture2D(tDay, lm).rgb;
      vec3 light = mix(frost(mask.r), root * root * 4.0 * uNightGain * uSnowBounce, uNight);
      float beyond = smoothstep(42.0, 47.5, max(abs(vWorld.x), abs(vWorld.z)));
      light = mix(light, mix(frost(0.80), vec3(0.15, 0.18, 0.25), uNight), beyond);
      mask.g = mix(mask.g, 0.85, beyond);
      mask.b *= 1.0 - beyond;
      light = light * carShade(vWorld.xz) + carBeam(vWorld.xz) * 0.7 * uNight;

      vec2 uvW = vWorld.xz;
      vec3 s1 = texture2D(tSnow, uvW * 0.385).rgb;
      vec3 s2 = texture2D(tSnow, vec2(uvW.y, -uvW.x) * 0.143 + 0.37).rgb; // крупнее и повёрнуто — повтор не виден
      vec3 a = texture2D(tAsphalt, vMap * 1.3).rgb;
      float fresh = smoothstep(0.30, 0.70, mask.g + (s2.g - 0.6) * 0.5);
      float wet = smoothstep(0.38, 0.72, mask.b * (1.0 + (0.58 - s2.r) * 2.6) + (0.60 - s1.g) * 1.1 + (a.g - 0.3) * 0.25) * (1.0 - fresh);

      float tex = mix(s1.g * s2.g / 0.36, 0.5 * s1.r / 0.70 + 0.5 * s2.r / 0.70, fresh);
      vec3 snow = mix(vec3(0.50, 0.515, 0.535), vec3(0.82, 0.85, 0.89), fresh) * mix(1.0, tex, 0.95);
      // песок и слякоть вдоль колеи
      snow = mix(snow, snow * vec3(0.66, 0.60, 0.53), smoothstep(0.05, 0.45, mask.b) * (1.0 - fresh) * 0.75);
      vec3 col = snow * snowLight(light * mix(vec3(1.0), uSnowNight, uNight));
      vec3 v = normalize(cameraPosition - vWorld);
      float f = 0.03 + 0.97 * pow(1.0 - clamp(v.y, 0.0, 1.0), 5.0);
      vec3 n = normalize(vec3((a.g - 0.36) * 0.3 + (s1.g - 0.6) * 0.4, 1.0, (a.g - 0.36) * -0.2));
      vec3 r = reflect(-v, n);
      if (wet > 0.01) {
        vec3 w = a * 0.42 * light + skyIn(vec3(r.x, abs(r.y), r.z)) * f * smoothstep(0.06, 0.5, abs(r.y)) * 0.7;
        w += lampGlints(r, 0.05, 0.30) * (0.16 + f) * 1.1 * uNight;
        col = mix(col, w, wet * 0.80); // в колее не чистый асфальт, а каша со снегом
      }
      // укатанный снег чуть лоснится под фонарём
      float slick = (1.0 - fresh) * (1.0 - wet);
      col += lampGlints(r, 0.12, 0.40) * slick * smoothstep(0.55, 0.75, s1.g) * (0.03 + f * 0.5) * uNight;
      gl_FragColor = vec4(col, 1.0);
      ${QO}
    }`,{...Wk,...$D,tAsphalt:Gk(e.asphalt),tSnow:Gk(e.snow),tNight:Gk(e.night),tDay:Gk(e.day)})}function eA(e){return ek(`winter-bark`,`${KO}${qk}
    void main() {
      ${qO}
      ${Jk}
      ${JO}
    }`,`${ZO}${Yk}
    uniform sampler2D tBark;
    void main() {
      ${Xk}
      float snow = step(vAlbedo.a, 0.004) * smoothstep(0.6, 0.75, vAlbedo.g);
      vec3 b = texture2D(tBark, vMap).rgb;
      vec3 n = normalize(vNrm);
      // метель шла с одной стороны: стволы припорошены вдоль неё
      float side = smoothstep(0.35, 0.9, dot(n, normalize(vec3(0.55, 0.25, 0.8))) + (b.g - 0.3) * 0.9);
      vec3 col = vAlbedo.rgb * b * light * 1.5;
      col = mix(col, vec3(0.74, 0.77, 0.81) * snowLight(light), max(snow, side * 0.42));
      gl_FragColor = vec4(col, 1.0);
      ${QO}
    }`,{...Wk,tBark:Gk(e)})}function tA(e){let t=ek(`winter-twigs`,`${KO}${qk}
    uniform float uTime;
    void main() {
      ${qO}
      ${Jk}
      float gust = sin(uTime * 0.6 + world.x * 0.21 + world.z * 0.17) * 0.5 + 0.7;
      world.xyz += vec3(0.022, 0.008, 0.018) * sin(uTime * 1.9 + world.x * 1.3 + world.y * 1.1) * gust * _albedo.a;
      ${JO}
    }`,`${ZO}${Yk}
    uniform sampler2D tLeaf;
    uniform vec2 uAtlas;
    void main() {
      ${Xk}
      vec4 c = texture2D(tLeaf, vMap);
      vec2 p = vMap * uAtlas;
      vec2 dx = dFdx(p);
      vec2 dy = dFdy(p);
      float lod = clamp(0.5 * log2(max(max(dot(dx, dx), dot(dy, dy)), 1e-6)), 0.0, 6.0);
      vec3 face = normalize(cross(dFdx(vWorld), dFdy(vWorld)) + 1e-9);
      float edge = smoothstep(0.08, 0.34, abs(dot(face, normalize(cameraPosition - vWorld))));
      // прут тоньше пикселя: не вырезаем, а честно просвечиваем — вдали крона становится дымкой
      float hard = clamp((c.a - 0.40) / max(fwidth(c.a), 1e-3) + 0.5, 0.0, 1.0);
      float a = mix(hard, min(c.a * (1.15 + 0.25 * lod), 1.0), smoothstep(0.3, 1.4, lod)) * edge;
      if (a < 0.06) discard;
      gl_FragColor = vec4(c.rgb * vAlbedo.rgb * snowLight(light) * 1.12, a);
      ${QO}
    }`,{...Wk,tLeaf:Gk(e),uAtlas:{value:new z(1024,512)}});return t.side=2,t.alphaToCoverage=!0,t}function nA(e){return ek(`winter-far`,`${KO}
    void main() {
      ${qO}
      ${JO}
    }`,`${ZO}
    uniform sampler2D tFar;
    // полоса lo…hi по одной оси с краем шириной в пиксель: вдали окна честно сливаются со стеной
    float band(float v, float lo, float hi, float w) { return clamp((v - lo) / w + 0.5, 0.0, 1.0) * clamp((hi - v) / w + 0.5, 0.0, 1.0); }
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec3 t = texture2D(tFar, vMap).rgb;
      float lum = max(t.r, max(t.g, t.b));
      float haze = smoothstep(40.0, 220.0, distance(cameraPosition, vWorld));
      float roof = smoothstep(0.5, 0.8, vNrm.y);
      // фасад панельного дома: сетка 16×16 окон картинки, рисуем сами — швы, рамы, лоджии, снег на отливах
      vec2 g = vMap * 16.0;
      vec2 w = max(fwidth(g), vec2(0.02));
      vec2 cell = floor(g);
      vec2 f = fract(g);
      if (dFdx(vMap.y) * dFdx(vWorld.y) + dFdy(vMap.y) * dFdy(vWorld.y) < 0.0) f.y = 1.0 - f.y;
      float loggia = step(abs(mod(cell.x, 5.0) - 2.0), 0.1);
      float glass = band(f.x, 0.27, 0.73, w.x) * band(f.y, 0.27, 0.75, w.y);
      float frame = band(f.x, 0.23, 0.77, w.x) * band(f.y, 0.23, 0.79, w.y);
      float bar = band(f.x, 0.485, 0.53, w.x);
      float joint = max(1.0 - band(f.x, 0.025, 0.975, w.x), 1.0 - band(f.y, 0.03, 0.97, w.y));
      float sill = band(f.x, 0.22, 0.78, w.x) * band(f.y, 0.215, 0.255, w.y);
      float niche = loggia * band(f.x, 0.05, 0.95, w.x) * band(f.y, 0.38, 0.95, w.y);
      float parapet = loggia * band(f.x, 0.04, 0.96, w.x) * band(f.y, 0.03, 0.38, w.y);
      float rail = loggia * band(f.x, 0.03, 0.97, w.x) * band(f.y, 0.37, 0.42, w.y);
      float room = hash(cell + floor(vWorld.xz * 0.02));

      vec3 wall = vec3(0.40, 0.385, 0.365) * (1.0 - 0.30 * joint) * (0.94 + 0.12 * hash(cell * 1.7));
      wall = mix(wall, vec3(0.60, 0.60, 0.59), frame * (1.0 - loggia));
      vec3 pane = mix(vec3(0.045, 0.06, 0.085), vec3(0.22, 0.29, 0.38), room * room);
      wall = mix(wall, pane, glass * (1.0 - loggia) * (1.0 - bar * 0.8));
      wall = mix(wall, mix(vec3(0.13, 0.14, 0.16), pane, glass), niche);
      wall = mix(wall, mix(vec3(0.34, 0.37, 0.41), vec3(0.42, 0.36, 0.30), step(0.55, hash(cell.xx + 3.0))), parapet);
      float snow = max(sill * (1.0 - loggia), rail);
      wall = mix(wall, vec3(0.80, 0.83, 0.88), snow);

      float sun = smoothstep(-0.05, 0.35, dot(normalize(vNrm), normalize(vec3(0.60, 0.52, -0.55))));
      vec3 day = wall * mix(vec3(0.52, 0.64, 0.84), vec3(1.34, 1.20, 1.02), sun);
      day = mix(day, vec3(0.46, 0.60, 0.80), haze * 0.62);

      float lit = smoothstep(0.10, 0.22, lum) * (1.0 - niche * (1.0 - glass)) * (1.0 - parapet);
      float body = dot(wall, vec3(0.36)) / 0.40;
      vec3 night = uSkyLow * mix(0.14, 0.62, haze) * mix(mix(0.55, 1.25, body), 1.0, haze * 0.7);
      night += t * (0.8 + 2.4 * smoothstep(0.1, 0.8, lum)) * mix(lit, 1.0, haze);

      vec3 col = vAlbedo.rgb * mix(day, night, uNight);
      col = mix(col, mix(vec3(0.80, 0.84, 0.92), vec3(0.075, 0.10, 0.155), uNight), roof);
      gl_FragColor = vec4(col, 1.0);
      ${QO}
    }`,{tFar:Gk(e)})}var rA=2400,iA=[46,15,46];function aA(e){let t=sn(e+911),n=new Float32Array(rA*3),i=new Float32Array(rA*3);for(let e=0;e<rA;e++){for(let r=0;r<3;r++)n[e*3+r]=t.next()*iA[r];let r=t.next()**3;i.set([.028+r*.045,1.25-r*.45+t.next()*.35,t.next()*6.283],e*3)}let a=new f;a.setAttribute(`position`,new U(n,3)),a.setAttribute(`aFlake`,new U(i,3));let o=new at({name:`winter-snowfall`,uniforms:{uNight:GO.uNight,uTime:GO.uTime,uLamps:GO.uLamps,uScreen:{value:new z(1,1)},uLook:{value:new J},uMasts:{value:Po.map(e=>new r(e.x,e.y,e.z,1))},uAims:{value:Po.map(e=>new J(e.tx-e.x,-e.y,e.tz-e.z).normalize())}},vertexShader:`
      attribute vec3 aFlake;
      uniform float uNight;
      uniform float uTime;
      uniform vec2 uScreen;
      uniform vec3 uLook;
      uniform vec4 uMasts[4];
      uniform vec3 uAims[4];
      uniform vec4 uLamps[8];
      varying vec4 vFlake;
      varying float vSoft;
      const vec3 BOX = vec3(${iA.map(e=>e.toFixed(1)).join(`, `)});
      void main() {
        vec3 p = position;
        p += vec3(0.75, -aFlake.y, 0.35) * uTime;
        p.x += sin(uTime * 0.8 + aFlake.z) * 0.35;
        p.z += cos(uTime * 0.6 + aFlake.z * 1.7) * 0.30;
        vec3 mid = vec3(cameraPosition.x, 0.0, cameraPosition.z) + uLook * BOX.x * 0.42;
        vec3 lo = vec3(mid.x - BOX.x * 0.5, -0.05, mid.z - BOX.z * 0.5);
        p = mod(p - lo, BOX) + lo;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float dist = max(-mv.z, 0.05);

        vec3 light = vec3(0.13, 0.17, 0.26);
        for (int i = 0; i < 4; i++) {
          vec3 d = p - uMasts[i].xyz;
          float r2 = dot(d, d);
          float c = dot(d / sqrt(r2), uAims[i]);
          light += vec3(0.86, 0.93, 1.0) * smoothstep(0.40, 0.75, c) * 48.0 / (r2 + 20.0);
        }
        for (int i = 0; i < 8; i++) {
          vec3 d = p - uLamps[i].xyz;
          light += vec3(1.0, 0.62, 0.3) * uLamps[i].w * 1.7 / (dot(d, d) + 1.4);
        }
        light = min(light, vec3(1.5));
        light = mix(vec3(0.92, 0.95, 1.0), light, uNight);

        float px = projectionMatrix[1][1] * uScreen.y * 0.5;
        // ближе 6 м хлопья не в фокусе: шире, мягче и прозрачнее; ближе 1,5 м их нет
        float blur = smoothstep(6.0, 1.5, dist);
        float want = aFlake.x * (1.0 + 1.6 * blur) * px / dist;
        float size = clamp(want, 1.7, 0.035 * uScreen.y);
        float thin = min(1.0, want / size);
        float a = thin * mix(0.85, 0.22, blur) * smoothstep(0.8, 2.2, dist) * smoothstep(-0.02, 0.4, p.y);
        a *= mix(0.40, 1.0, uNight); // днём ясно: кружится лишь изморозь
        if (blur > 0.0 && fract(aFlake.z * 7.7) < 0.55 * blur) a = 0.0; // рядом с камерой их ещё и меньше
        vFlake = vec4(light, a);
        vSoft = mix(0.35, 0.0, blur);
        gl_PointSize = size;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying vec4 vFlake;
      varying float vSoft;
      void main() {
        float r = length(gl_PointCoord - 0.5) * 2.0;
        float a = vFlake.a * smoothstep(1.0, vSoft, r);
        if (a < 0.01) discard;
        gl_FragColor = vec4(vFlake.rgb * a, a);
      }
    `,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}),s=new vt(a,o);return s.name=`winter-snowfall`,s.frustumCulled=!1,s.renderOrder=6,s.layers.set(3),s.onBeforeRender=(e,t,n)=>{let r=e.getRenderTarget(),i=o.uniforms.uScreen.value;r?i.set(r.width,r.height):e.getDrawingBufferSize(i);let a=o.uniforms.uLook.value;n.getWorldDirection(a).setY(0),a.lengthSq()>1e-6&&a.normalize(),o.uniformsNeedUpdate=!0},s}var oA={snow:{repeat:!0,anisotropy:8},court_snow:{anisotropy:4},twigs:{color:!0,anisotropy:1},lm_night:{anisotropy:1},lm_day:{anisotropy:1}},sA={court_snow:`rgb(110,120,50)`,twigs:null},cA=new Set,lA=new Map;function uA(e){let t=lA.get(e);if(!t){let n=oA[e],r,i=new Promise(t=>{r=fT(`winter/${e}`,e in sA?sA[e]:`rgb(178,153,115)`,(n,r)=>{r&&cA.add(e),t(n)})});r.colorSpace=n.color?zt:``,r.wrapS=r.wrapT=n.repeat?k:I,r.minFilter=ae,r.magFilter=d,r.anisotropy=n.anisotropy,t={texture:r,ready:i},lA.set(e,t)}return t}var dA=e=>uA(e).texture,fA=e=>uA(e).ready;function pA(e,t){e.addEventListener(`dispose`,()=>t.forEach(e=>{lA.get(e)?.texture.dispose(),cA.delete(e)&&lA.delete(e)}))}var mA=8,hA=(e,t={})=>dT(`autumn/${e}`,{repeat:!0,...t});function gA(e){let t=e;for(;t.parent;)t=t.parent;return`isScene`in t}var _A=[`snow`,`twigs`,`lm_night`,`lm_day`,`court_snow`];async function vA(e,t){let[n,r,i,a,o,s,c,l,u,d]=await Promise.all([new Sp().loadAsync(`models/world/winter.glb`),hA(`grunge`,{color:!1}),hA(`brick`,{anisotropy:4}),hA(`brick_red`,{anisotropy:4}),hA(`asphalt`,{anisotropy:4}),hA(`bark`),hA(`birch`),hA(`windows`,{repeat:!1,anisotropy:2}),hA(`farhouses`),Promise.all(_A.map(fA))]),[f,p,m,h]=d,g=[r,i,a,o,s,c,l,u],_=()=>g.forEach(e=>e.dispose());if(!gA(e)){_(),n.scene.traverse(e=>e.geometry?.dispose());return}let v=()=>Zk(r,f),y={house:v,solid:v,mast:()=>Zk(r,f,{hideNear:!0}),wall:e=>e===`s`?Qk(a,f,m,h,.7,new L(.85,.74,.7)):Qk(i,f,m,h,.42,new L(.84,.82,.79)),win:()=>ok(l),led:e=>ok(l,{hideNear:e===`e`}),bark:()=>eA(s),birch:()=>eA(c),twigs:()=>tA(p),ground:()=>$k({asphalt:o,snow:f,night:m,day:h}),far:()=>nA(u)},b=[];n.scene.traverse(e=>{e.isMesh&&b.push(e)});let x=uO(b,YD),S=b.filter(e=>[`house_w`,`wall_w`,`win_w`].includes(e.name)).map(e=>{let t=e.clone();return e.name!==`house_w`&&(t.geometry=e.geometry.clone()),t});b=VD(b,[`led_n`,`led_s`,`led_w`]),b=VD(b,[`win_w`,`win_n`,`win_s`]),b=VD(b,[`wall_w`,`wall_n`]);for(let t of b){let[n,r=``]=t.name.split(`_`),i=y[n]?.(r);i&&(i.uniforms.uvScale.value=t.userData.uvScale??1,t.material.dispose(),t.material=i,t.renderOrder=n===`far`?3:n===`ground`?2:+(n===`twigs`),([`ground`,`solid`,`bark`,`birch`].includes(n)||t.name===`twigs_e`)&&t.layers.set(3),e.add(t),i.addEventListener(`dispose`,_),pA(i,_A))}e.add(fk(),Uk());let C=new Ct;C.name=`nearSideHouse`;for(let e of S){let t=y[e.name.split(`_`)[0]](`w`);t.uniforms.uvScale.value=e.userData.uvScale??1,e.material=t,e.layers.set(3),C.add(e)}C.rotation.y=Math.PI,C.position.x=mA,e.add(C);let w;if(x){w=cO(x,v(),YD,GO.uLamps.value,t);for(let t of[w.mesh,w.door])t&&(t.layers.set(3),e.add(t))}return e.updateMatrixWorld(!0),e.traverse(e=>e.matrixAutoUpdate=!1),w}function yA(e,t){let n=new Ct;n.name=`winter-city`,n.add(aA(e));let r;return{group:n,ready:vA(n,t).then(e=>void(r=e)).catch(e=>console.warn(`Зимний двор не загрузился`,e)),update(e,t){GO.uTime.value=t%600,r?.update(t)},setNight(e){GO.uNight.value=e*e*(3-2*e)}}}var bA=`
  uniform sampler2D tDay;
  uniform float uNight;
  float courtSun(vec2 p) {
    float r = texture2D(tDay, vec2(p.x + 48.0, 48.0 - p.y) / vec2(192.0, 96.0)).r;
    return max(uNight, smoothstep(0.40, 0.86, r * r * 1.35));
  }
`,xA=`
  float sfWall = min(min(${Y.halfWidth.toFixed(2)} - abs(sfP.x), ${Y.halfLength.toFixed(2)} - abs(sfP.y)), (${(Y.halfWidth+Y.halfLength-Y.corner).toFixed(2)} - abs(sfP.x) - abs(sfP.y)) * 0.7071);
  float sfAo = 0.62 + 0.38 * smoothstep(0.0, 0.9, sfWall);`,SA=`
  diffuseColor.rgb *= mix(vec3(1.055, 1.02, 0.88), vec3(1.013, 1.0, 0.932), uNight); // сухой мороз: асфальт серый — не бурый на солнце и не лиловый под синим небом
  // днём крошка не должна рябить, как щебень: зерно спокойнее, а сам асфальт вымерзший, светлее
  diffuseColor.rgb *= mix(mix(2.0, 1.0, uNight), 1.0, sfPaint) / mix(1.0, mix(0.45, 1.45, sfGrain), 0.62 * (1.0 - uNight) * (1.0 - sfPaint));
  // плёнка: сначала в ямках и бороздах, у бортов — сплошь
  vec3 sfS1 = texture2D(tSnow, sfP * 0.77).rgb;
  vec3 sfS2 = texture2D(tSnow, sfRot(sfP) * 0.21 + 0.4).rgb;
  // белая полоса — только у самого борта: дальше метра снег затоптан, иначе в нём теряется мяч
  float sfCover = min(sfMask.b, mix(1.0, 0.60, smoothstep(0.30, 1.0, sfWall)));
  float sfPack = mix(sfS1.b, sfS2.g, 0.35 + 0.4 * sfFar);
  float sfThick = sfCover + (sfPack - 0.5) * 0.45 + (0.42 - sfHeight) * mix(0.34, 0.10, sfFar);
  float sfSnow = smoothstep(0.28, 0.85, sfThick);
  float sfPile = smoothstep(0.62, 0.95, sfCover);
  sfSnow *= mix(0.70, 1.0, sfPile) * (1.0 - 0.60 * sfPaint * (1.0 - sfPile));
  vec3 sfWhite = mix(vec3(0.34, 0.35, 0.37), mix(vec3(0.40, 0.42, 0.45), vec3(0.58, 0.605, 0.64), uNight), sfPile) * mix(1.0, sfS1.g / 0.6, 0.8) * mix(0.75, 1.0, sfAo);
  diffuseColor.rgb = mix(diffuseColor.rgb, sfWhite, sfSnow);
  // позёмка: ветер тянет по полю струйки сухого снега, порывами; под ногами они не копятся
  vec2 sfD = vec2(0.94 * sfP.x + 0.34 * sfP.y, 0.94 * sfP.y - 0.34 * sfP.x);
  float sfSway = 0.35 * sin(sfD.x * 0.55 + uTime * 0.6);
  float sfD1 = texture2D(tSnow, vec2(sfD.x * 0.045 - uTime * 0.042, (sfD.y + sfSway) * 0.24), 2.0).g;
  float sfD2 = texture2D(tSnow, vec2(sfD.x * 0.10 - uTime * 0.115, (sfD.y + sfSway * 0.6) * 0.40 + 0.3), 2.6).r;
  float sfGust = clamp(0.15 + 0.85 * sin(uTime * 0.37 - sfD.x * 0.16 + sin(sfD.y * 0.21) * 1.6), 0.0, 1.0);
  float sfDrift = smoothstep(0.400, 0.462, sfD1 * sfD2) * sfGust * sfGust * (1.0 - sfSnow);
  diffuseColor.rgb = mix(diffuseColor.rgb, sfWhite, sfDrift * mix(0.20, 0.24, uNight));
  // лёд: чуть молочный, гладкий, местами процарапан
  float sfScratch = smoothstep(0.52, 0.66, sfS1.b);
  float sfIce = sfPuddle * (1.0 - sfSnow);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.055, 0.066, 0.078) + 0.10 * sfScratch, sfIce * 0.55 * (1.0 - 0.7 * sfPaint));
  sfAlpha = mix(sfAlpha, 0.045 + 0.10 * sfScratch, sfIce);
  sfAlpha = mix(sfAlpha, 0.62, sfSnow);
  sfPuddle *= 1.0 - sfSnow;
  sfDamp *= 1.0 - 0.9 * sfSnow;
  sfGrain *= 1.0 - sfSnow;
  sfNormal = normalize(vec3(sfNormal.x + (sfS1.g - 0.6) * 0.8 * sfSnow, 1.0, sfNormal.z + (sfS1.r - 0.7) * 0.8 * sfSnow));
  float sfRough = sqrt(sfAlpha);`;function CA(e){let t=ET(e,TT.pars,`${TT.pars}\n  uniform sampler2D tSnow;\n  uniform float uTime;\n${bA}`);return t=ET(t,TT.ao,xA),t=ET(t,TT.end,SA),ET(t,TT.sun,`{ float sfSun = courtSun(sfP); reflectedLight.directDiffuse *= sfSun; reflectedLight.directSpecular *= sfSun; }`)}function wA(){let e=MT(),t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.tCourt={value:dA(`court_snow`)},n.uniforms.tSnow={value:dA(`snow`)},n.uniforms.tDay={value:dA(`lm_day`)},n.uniforms.uNight=GO.uNight,n.uniforms.uTime=GO.uTime,n.fragmentShader=CA(n.fragmentShader)},e.customProgramCacheKey=()=>`sf-winter-floor`,pA(e,[`court_snow`,`snow`,`lm_day`]),e}var TA={width:.24,height:.13},EA=.2,DA=()=>({position:[],index:[]});function OA(e,t){let n=e.position.length/3,r=t[0].length;for(let n of t)for(let t of n)e.position.push(...t);for(let i=0;i+1<t.length;i++)for(let t=0;t+1<r;t++){let a=n+i*r+t;e.index.push(a,a+r,a+r+1,a,a+r+1,a+1)}}function kA(e,t,n){let r=Array.from({length:Math.ceil(t/n)+2},()=>e.next());return e=>{let t=Math.max(0,e/n),i=Math.min(Math.floor(t),r.length-2),a=Math.min(1,t-i);return r[i]+(r[i+1]-r[i])*a*a*(3-2*a)}}function AA(e){let t=sn(e+303),n={main:DA(),caps:{...DA(),ring:[],starts:[]}},r=Y.boardHeight;for(let e of gE()){n.caps.starts.push(n.caps.index.length);let i=(t,r)=>{for(let i=0;i<=t;i++)for(let a=0;a<r;a++)n.caps.ring.push(e.index+Math.min(.999,i/t))},a=(t,n,r)=>[e.x+e.dx*t+e.ox*n,r,e.z+e.dz*t+e.oz*n],o=Math.max(4,Math.round(e.length/.34)),s=kA(t,e.length,1.7),c=kA(t,e.length,.45),l=Math.abs(e.dz)<.01,u=!l&&Math.abs(e.dx)>.01,d=[];for(let t=0;t<=o;t++){let n=t/o*e.length,i=s(n)<.13?.12:1,l=(.045+.085*s(n)+.035*c(n))*i,u=.012+.03*c(n)*i;d.push([a(n,-u*.4,r-.012),a(n,-u,r+l*.45),a(n,.035,r+l*.92),a(n,EA*.5,r+l),a(n,.18000000000000002,r+l*.8),a(n,EA+u,r+l*.3),a(n,EA+u*.5,r-.02)])}OA(n.caps,d),i(o,d[0].length);let f=[],p=Math.max(6,Math.round(e.length/.26));for(let n=0;n<=p;n++){let r=n/p*e.length,i=Math.min(r,e.length-r),o=u?1:Math.exp(-((i/.85)**2))*.8,d=l?Math.min(1,Math.max(0,(Math.abs(r-e.length/2)-1.7)/.6)):1,m=(.25+.75*s(r))*(.7+.5*c(r))*d,h=Math.min(TA.width,.07+.17*m)+o*(.42+.35*c(r)),g=Math.min(TA.height,.02+.1*m)+o*(.15+.15*s(r)),_=()=>t.range(-.015,.015);f.push([a(r,-h,-.004),a(r,-h*.8+_(),g*.3),a(r,-h*.5+_(),g*.72+_()*.5),a(r,-h*.2,g),a(r,.03,g*1.04)])}OA(n.main,f);let m=Y.fenceTopSide+.016,h=[];for(let t=0;t<=o;t++){let n=t/o*e.length,r=s(e.length-n)<.22?.004:.02+.045*c(n);h.push([a(n,.1-.024,m),a(n,.084,m+r*.8),a(n,.112,m+r),a(n,.126,m)])}OA(n.caps,h),i(o,h[0].length)}n.caps.starts.push(n.caps.index.length);let i=Y.goal;for(let e of[-1,1]){let r=(e,r,a,o)=>{let s=kA(t,i.halfWidth*2,.3),c=[];for(let t=0;t<=14;t++){let n=-i.halfWidth+t/14*i.halfWidth*2,l=o*(.25+.75*s(n+i.halfWidth))*(t===0||t===14?.1:1);c.push([[n,e,r+a],[n,e+l*.8,r+a*.6],[n,e+l,r-a*.2],[n,e+l*.7,r-a*.8],[n,e,r-a]])}OA(n.main,c)};r(i.height+.03+.03,e*i.line,.042,.05),r(QE.roofY+.012,e*(i.line+QE.roof-.14),.02,.025)}return n}function jA(e=!1){let t=new Ee({color:`#d5dbe3`,roughness:.92,metalness:0});return t.onBeforeCompile=t=>{t.uniforms.tSnow={value:dA(`snow`)},t.uniforms.tDay={value:dA(`lm_day`)},t.uniforms.uNight=GO.uNight,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSnowPos;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vSnowPos = transformed;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform sampler2D tSnow;\nvarying vec3 vSnowPos;\n${bA}`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>
reflectedLight.directDiffuse *= vSnowPos.y > 0.6 ? 1.0 : courtSun(clamp(vSnowPos.xz, vec2(-9.7, -16.7), vec2(9.7, 16.7)));`).replace(`#include <map_fragment>`,`
        // на крутых краях картинку кладём сбоку: сверху она тянулась бы полосами
        vec3 sfN = abs(normalize(cross(dFdx(vSnowPos), dFdy(vSnowPos)) + 1e-9));
        vec2 sfQ = sfN.y > 0.55 ? vSnowPos.xz : vec2(sfN.x > sfN.z ? vSnowPos.z : vSnowPos.x, vSnowPos.y);
        vec3 sfT = texture2D(tSnow, sfQ * 0.9).rgb;
        diffuseColor.rgb *= mix(1.0, sfT.g / 0.6, 0.55) * mix(1.0, sfT.r / 0.7, 0.5);
        diffuseColor.rgb *= mix(0.72, 1.0, smoothstep(0.0, 0.10, vSnowPos.y)); // у асфальта сереет
        diffuseColor.rgb *= mix(vSnowPos.y > 0.6 ? 0.66 : 0.46, 1.0, uNight); // на солнце снег белый, но не выгоревший: видно зерно`),e&&(Pc(t.uniforms),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${Ac}`).replace(`#include <project_vertex>`,`#include <project_vertex>\n${jc}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n${Mc}`).replace(`#include <opaque_fragment>`,`diffuseColor.a = sfShow(vFadeAt.y > 2.0 ? -0.15 : 0.35, sfHole(${Nc.board}, vFadeAt.y > 2.0 ? 1.0 : 0.0));\n#include <opaque_fragment>`))},t.customProgramCacheKey=()=>e?`sf-winter-snow-see`:`sf-winter-snow`,pA(t,[`snow`,`lm_day`]),t}var MA=e=>{let t=new f;return t.setAttribute(`position`,new U(new Float32Array(e.position),3)),t.setIndex(e.index),t.computeVertexNormals(),t};function NA(e){let t=AA(e),n=jA(),r=new V(MA(t.main),n);r.name=`courtSnow`,r.receiveShadow=!0,r.layers.set(3);let i=MA(t.caps);i.setAttribute(`aRing`,new U(new Float32Array(t.caps.ring),1));let a=al(`courtSnowCaps`,i,t.caps.starts,n,jA(!0));for(let e of a.group.children)e.layers.set(3);return{main:r,caps:a}}var PA=new L(1,.93,.84);function FA(e){let t=new Ct;t.name=`winterCourt`;let n=new V(new Ge(CT.x,CT.z).rotateX(-Math.PI/2),wA());n.name=`courtFloor`,n.position.y=.002,n.receiveShadow=!0,n.layers.set(3);let r=SD(),i=NA(e.seed);return t.add(n,TE(e.seed).group,r.group,i.main,i.caps.group),{group:t,setNight(e){Xc.uReflectLamps.value=.08+.92*e,wT.uSfLook.value.set(.62,.24+1.56*e,1.15-.15*e),wT.uSfWater.value.set(.16*e,0,.05*e,0),wT.uSfGlint.value.set(`#ffffff`).lerp(PA,e).multiplyScalar(.3-.12*e)},hitNet:r.hitNet,update:r.update}}var IA=[0,.045,.13],LA=3.6,RA=class{heads;wait;constructor(e){this.heads=e,this.wait=new Float64Array(e.length).map((e,t)=>t*.37%1*LA)}update(e,t){for(let n=0;n<this.heads.length;n++){if(this.wait[n]-=e,this.wait[n]>0)continue;this.wait[n]=LA*(.85+Math.random()*.3);let r=this.heads[n]?.matrixWorld.elements;if(!r)continue;let[i,a,o]=IA,s=Math.sqrt(r[8]*r[8]+r[10]*r[10])||1;t(r[0]*i+r[4]*a+r[8]*o+r[12],r[1]*i+r[5]*a+r[9]*o+r[13],r[2]*i+r[6]*a+r[10]*o+r[14],r[8]/s*.45,.06,r[10]/s*.45)}}};Ao.cars;var zA=Ao.people;Ao.fir,Ao.snowman;var BA=[`#26324a`,`#5a2a2c`,`#2f3a34`,`#4a4238`,`#1f262f`,`#6a4a2c`,`#38445a`,`#3c2f45`],VA=[`#6b2226`,`#22304a`,`#c9c2b4`,`#2a2c30`,`#3f5a4a`,`#8a6a35`],HA=[`#7a2a2c`,`#c4b48c`,`#2f4a6a`,`#3a3c42`,`#55704f`],UA=[`#14161b`,`#1b1d22`,`#1c2130`,`#1e1b19`],WA=[`#141414`,`#2a201a`,`#26282c`],GA=.3;function KA(e,t,n){let r=new Ct;r.name=`winter-crowd`;let i=sn(e+47),a=[],o=[],s=(e,...n)=>[e,...n,`idle`].find(e=>e in t.clips);zA.forEach((e,n)=>{let c=e.idle===`sit`,l=n*5>>1&1?1:0,u=s(e.idle,c?`sit`:`wait`),d=i.pick(UA),f=VA[(n*5+2)%VA.length],p=n%3!=1,m=av(t.bones,{skin:i.pick($_.slice(0,2)),hair:`#2b2018`,top:p?zk(l,n).coat:BA[n*3%BA.length],bottom:d,socks:d,shoes:i.pick(WA),winter:{fan:p,hat:p?zk(l,n).hat:f,pompom:i.chance(.5)?`#d8d4ca`:f,scarf:HA[(n*2+1)%HA.length]},scale:i.range(.97,1.05)}),h=c?.56-t.clips[u].hipY*m.root.scale.y:GA;m.root.position.set(e.x,h,e.z),m.root.rotation.y=e.ry,m.root.traverse(e=>{if(e.castShadow=!1,!(`isSkinnedMesh`in e))return;let t=e;t.boundingSphere=new Be(new J(0,.95,0),1.3),t.frustumCulled=!0,e.layers.disable(0),e.layers.enable(3)}),bb([m.root]),r.add(m.root),o.push(m.byName.Head),a.push({anim:new np(m,t,u),rest:u,seated:c,team:l})});let c=new PD(kD,t,{skin:$_[0],hair:`#2b2018`,top:`#6b4a2e`,bottom:`#1b1d22`,socks:`#1b1d22`,shoes:WA[0],winter:{hat:`#3a4a5a`,pompom:`#d8d4ca`,scarf:`#a03a2e`}},r,e=>FD(e,kD.y),n);o.push(c.head);let l=new RA(o),u=new jk(a,t,i.next);return{group:r,update(e,t,n){u.update(e,n??null),c.update(e,n??null)},breathe:(e,t)=>l.update(e,t),setNight(){},cheer:(e,t)=>u.react(e,t)}}var qA=(e,t)=>new L(e).multiplyScalar(t),JA=[[-26.6,3.6,5.5,1.5,`#ff7a52`],[-26.6,3.6,-12.6,1.4,`#9dffb8`],[-26.6,3.6,23.5,1.2,`#ffc27a`],[-22.5,7,9,1,`#ffa050`],[-22.5,7,-12.4,1,`#ffa050`],[8.5,3.6,-33.6,1.2,`#ffe0c0`],[6.8,7,-29.9,1,`#ffa050`],[-7,3.6,33.6,1.2,`#ffd8a8`]],YA={uNight:{value:1},uTime:{value:0},uNightGain:{value:new L(1.12,1.12,1.2)},uDayGain:{value:new L(1,1.02,1.08)},uSun:{value:qA(`#ffe6c6`,1.9)},uSky:{value:qA(`#c8d8ee`,2)},uDusk:{value:new L(.075,.1,.165)},uWindowGain:{value:1.45},uShopGain:{value:2.1},uSignGain:{value:2.3},uLampGain:{value:9},uFogScale:{value:.3},uSkyTop:{value:new L(.035,.08,.15)},uSkyLow:{value:new L(.15,.13,.17)},uHazeNight:{value:new L(.05,.062,.105)},uHazeDay:{value:new L(.47,.55,.64)},uGlints:{value:JA.map(([e,t,n,i])=>new r(e,t,n,i))},uGlintColor:{value:JA.map(e=>new L(e[4]))}};function XA(e,t,n,r){let i=ek(e,t,n,r);return Object.assign(i.uniforms,YA),i}var ZA=e=>`
  ${e===`uv1`?`attribute vec2 uv1;`:``}
  attribute vec4 _light;
  uniform float uNight;
  uniform vec3 uNightGain;
  uniform vec3 uSun;
  uniform vec3 uSky;
  uniform vec3 uDusk;
  varying vec3 vLight;
  vec3 nyLight(vec2 day) {
    vec3 root = _light.rgb * _light.a;
    return mix(uSun * day.x + uSky * (0.12 + 0.88 * day.y), root * root * 6.0 * uNightGain + uDusk * day.y, uNight);
  }
`,QA=`
  uniform sampler2D tShine;
  vec3 shineAt(vec2 uv) { vec3 c = textureLod(tShine, uv, 0.0).rgb; return c * c * 6.0; }
  vec3 shine(vec3 r) {
    vec2 uv = vec2(0.5 + atan(r.x, -r.z) * 0.15915494, clamp(0.5 + asin(clamp(r.y, -1.0, 1.0)) * 0.31830989, 0.006, 0.994) * 0.5);
    return mix(shineAt(uv), shineAt(uv + vec2(0.0, 0.5)), uNight);
  }
`;function $A(e,t,n={}){return XA(`ny-solid`,`${KO}${ZA(`uv`)}
    void main() {
      ${qO}
      vLight = nyLight(vMap);
      ${JO}
      ${n.hideNear?rk:``}
    }`,`${ZO}
    uniform sampler2D tGrunge;
    uniform vec4 uGlints[${JA.length}];
    uniform vec3 uGlintColor[${JA.length}];
    varying vec3 vLight;
    ${QA}
    void main() {
      float gloss = vAlbedo.a;
      vec3 n = normalize(vNrm);
      vec2 g = abs(n.y) > 0.7 ? vWorld.xz : vec2(vWorld.x + vWorld.z, vWorld.y);
      float dirt = texture2D(tGrunge, g * 0.6).r * 1.62;
      vec3 col = vAlbedo.rgb * mix(dirt, 1.0, smoothstep(0.55, 0.8, gloss)) * vLight;
      vec3 v = normalize(cameraPosition - vWorld);
      float nv = clamp(abs(dot(n, v)), 0.0, 1.0);
      vec3 r = reflect(-v, n);
      float f = gloss * gloss * (0.05 + 0.75 * pow(1.0 - nv, 5.0));
      // лак и стёкла отражают саму улицу, остальное мокрое — только небо
      float lacquer = smoothstep(0.78, 0.84, gloss);
      col = mix(col, mix(vec3(dot(col, vec3(0.3, 0.59, 0.11))), col, 0.88) * 0.80, lacquer);
      float glass = smoothstep(0.95, 0.99, gloss);
      col += mix(skyIn(r) * f, shine(normalize(vec3(r.x, abs(r.y) * 0.8 + 0.14, r.z))) * (mix(0.10, 0.30, glass) + 0.70 * pow(1.0 - nv, 4.0)) * mix(0.9, 1.6, uNight), lacquer);
      if (gloss > 0.6) { // лак машин ловит вывески и фонари
        for (int i = 0; i < ${JA.length}; i++) {
          vec3 l = uGlints[i].xyz - vWorld;
          float d = max(length(l), 0.5);
          float s = max(dot(r, l / d), 0.0);
          col += min(uGlintColor[i] * uGlints[i].w * pow(s, 90.0) * f * 4.5 / (1.0 + d * 0.06), vec3(0.55)) * uNight;
        }
      }
      gl_FragColor = vec4(col, 1.0);
      ${QO}
    }`,{tGrunge:tk(e),tShine:tk(t)})}var ej=`vec3(0.2206, 0.0554, 0.0365)`;function tj(e,t,n){return XA(`ny-wall`,`${KO}
    attribute vec2 uv1;
    varying vec2 vLm;
    void main() {
      ${qO}
      vLm = uv1;
      ${JO}
    }`,`${ZO}
    uniform sampler2D tBrick;
    uniform sampler2D tNight;
    uniform sampler2D tDay;
    uniform vec3 uNightGain;
    uniform vec3 uSun;
    uniform vec3 uSky;
    varying vec2 vLm;
    void main() {
      vec3 root = texture2D(tNight, vLm).rgb;
      vec3 day = texture2D(tDay, vLm).rgb;
      vec3 lamp = root * root * 4.0 * uNightGain;
      lamp = mix(vec3(dot(lamp, vec3(0.3, 0.59, 0.11))), lamp, 0.72); // отсвет вывесок не заливает кирпич чистым цветом
      vec3 light = mix(uSun * day.r + uSky * (0.12 + 0.88 * day.g), lamp + uDusk * day.g, uNight);
      vec3 t = texture2D(tBrick, vMap).rgb;
      float l = dot(t, vec3(0.3, 0.59, 0.11)) / 0.1026;
      vec3 brick = mix(vec3(l), t / ${ej}, vAlbedo.a) * vAlbedo.rgb;
      brick = mix(vec3(dot(brick, vec3(0.3, 0.59, 0.11))), brick, 0.80);
      gl_FragColor = vec4(brick * light, 1.0);
      ${QO}
    }`,{tBrick:tk(e),tNight:tk(t),tDay:tk(n)})}function nj(e){let t=XA(`ny-paint`,`${KO}${ZA(`uv1`)}
    void main() {
      ${qO}
      vLight = nyLight(uv1);
      ${JO}
    }`,`${ZO}
    uniform sampler2D tPaint;
    varying vec3 vLight;
    void main() {
      vec4 c = texture2D(tPaint, vMap);
      if (c.a < 0.02) discard;
      gl_FragColor = vec4(c.rgb * vAlbedo.rgb * vLight, c.a);
      ${QO}
    }`,{tPaint:tk(e)});return t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!0,t.polygonOffsetFactor=-2,t.polygonOffsetUnits=-2,t}var rj=`
  uniform sampler2D tReflect;
  uniform sampler2D tReflectBlur;
  uniform mat4 uReflectMatrix;
  uniform vec4 uReflectRects[3];
  uniform float uReflect;
  ${el}
  vec3 mirrorBlur(vec4 rect, vec2 uv) { return texture2D(tReflectBlur, rect.xy + clamp(uv, 0.003, 0.997) * rect.zw).rgb; }
  /** soft: 0 — гладкая лужа, 1 — мокрый шершавый асфальт (огни тянутся к зрителю). */
  vec3 mirror(vec2 shift, float soft) {
    vec4 q = uReflectMatrix * vec4(vWorld, 1.0);
    vec2 uv = q.xy / q.w + shift;
    vec3 calm = mix(sfLamps(texture2D(tReflect, clamp(uv, 0.002, 0.998)).rgb), mirrorBlur(uReflectRects[0], uv), 0.35);
    vec3 rough = mix(mirrorBlur(uReflectRects[1], uv), mirrorBlur(uReflectRects[2], uv), 0.55);
    vec2 edge = smoothstep(vec2(0.0), vec2(0.04), uv) * smoothstep(vec2(0.0), vec2(0.04), 1.0 - uv);
    return mix(calm, rough, soft) * edge.x * edge.y;
  }
`;function ij(e){return XA(`ny-ground`,`${KO}
    varying vec2 vLm;
    void main() {
      ${qO}
      vLm = vec2(world.x + 48.0, 48.0 - world.z) / vec2(192.0, 96.0);
      ${JO}
    }`,`${ZO}
    uniform sampler2D tAsphalt;
    uniform sampler2D tNight;
    uniform sampler2D tDay;
    uniform vec3 uNightGain;
    uniform vec3 uSun;
    uniform vec3 uSky;
    varying vec2 vLm;
    ${rj}
    ${eO}
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 lm = clamp(vLm, vec2(0.002), vec2(0.498, 0.998));
      vec3 root = texture2D(tNight, lm).rgb;
      vec3 mask = texture2D(tDay, lm).rgb;
      vec3 light = mix(uSun * mask.r + uSky * mask.g, root * root * 4.0 * uNightGain + uDusk * mask.g * 0.5, uNight);
      float beyond = smoothstep(43.0, 47.5, max(abs(vWorld.x), abs(vWorld.z)));
      light = mix(light, mix(uSun * 0.35 + uSky * 0.8, vec3(0.13, 0.15, 0.2), uNight), beyond);
      light = light * carShade(vWorld.xz) + carBeam(vWorld.xz) * uNight;
      float pud = mask.b * (1.0 - beyond);
      vec3 a = texture2D(tAsphalt, vMap).rgb;
      vec3 b = texture2D(tAsphalt, vMap * 0.37 + 0.21).rgb;
      float la = a.g;
      vec3 base;
      if (vAlbedo.a > 0.5) {
        // плиты 1.5 м, у каждой свой тон; швы тёмные
        vec2 g = vWorld.xz / 1.5;
        vec2 w = fwidth(g) + 0.012;
        vec2 e = min(fract(g), 1.0 - fract(g));
        float joint = 1.0 - min(smoothstep(0.004, 0.004 + w.x, e.x), smoothstep(0.004, 0.004 + w.y, e.y));
        float tone = 0.86 + 0.24 * hash(floor(g));
        base = vec3(0.245, 0.236, 0.218) * tone * (0.55 + 4.0 * la) * (0.7 + 2.7 * b.g) * (1.0 - 0.55 * joint / (1.0 + 30.0 * max(w.x, w.y)));
      } else {
        base = mix(vec3(la), a, 0.6) * vec3(0.62, 0.63, 0.65) * (0.62 + 3.4 * b.g);
      }
      base *= 1.0 - 0.5 * pud;
      vec3 col = base * light;
      vec3 v = normalize(cameraPosition - vWorld);
      float bump = (la - 0.11) * (1.0 - pud);
      float f = 0.035 + 0.965 * pow(1.0 - clamp(v.y, 0.0, 1.0), 5.0);
      float wet = mix(vAlbedo.a > 0.5 ? 0.45 : 0.85, 1.25, pud);
      vec3 sky = skyIn(vec3(-v.x, abs(v.y), -v.z)) * mix(0.35, 0.8, uNight) * smoothstep(0.06, 0.5, v.y);
      vec3 glass = mirror(vec2(bump * 0.10, bump * 0.05), 1.0 - 0.85 * pud) * 1.35;
      // под днищем неба не видно — нечему и отражаться: иначе мокрый блеск светится под машиной и она «висит»
      float open = mix(0.1, 1.0, smoothstep(0.02, 0.28, mask.g));
      col += mix(sky, glass, uReflect) * f * wet * open * (0.55 + 4.0 * la * (1.0 - pud));
      gl_FragColor = vec4(col, 1.0);
      ${QO}
    }`,{...Xc,...$D,tAsphalt:tk(e.asphalt),tNight:tk(e.night),tDay:tk(e.day)})}function aj(e,t,n,r={}){return XA(`ny-window`,`${KO}
    void main() {
      ${qO}
      vAlbedo = _albedo;
      ${JO}
      ${r.hideNear?rk:``}
    }`,`${ZO}
    uniform sampler2D tRooms;
    uniform sampler2D tShops;
    uniform vec3 uSun;
    uniform vec3 uSky;
    uniform float uWindowGain;
    uniform float uShopGain;
    uniform float uSignGain;
    uniform float uLampGain;
    ${QA}
    ${UO}
    void main() {
      vec3 col;
      vec3 n = normalize(vNrm);
      vec3 v = normalize(cameraPosition - vWorld);
      vec2 dx = dFdx(vMap);
      vec2 dy = dFdy(vMap);
      if (vMap.x < -0.5) {
        vec3 lamp = vAlbedo.rgb * vAlbedo.rgb;
        col = mix(vec3(0.4) + lamp * 0.5, lamp * vAlbedo.a * uLampGain, uNight);
      } else if (vMap.x > 1.5 && vAlbedo.g > 0.5) {
        vec3 sign = textureGrad(tShops, vMap - vec2(2.0, 0.0), dx, dy).rgb;
        float lum = max(sign.r, max(sign.g, sign.b));
        // неоновая трубка изредка моргает
        if (vMap.x > 2.5 && vMap.y < 0.125) lum *= 1.0 - 0.7 * step(0.94, lwHash(floor(uTime * 9.0) + lwSeed(vAlbedo.b) * 7.0)) * step(0.7, lwHash(floor(uTime * 0.31)));
        col = sign * mix(uSun * 0.28 * max(dot(n, vec3(0.6)), 0.0) + uSky * 0.7, vec3(uSignGain * (0.35 + 0.9 * lum) * vAlbedo.a), uNight);
      } else {
        float nv = max(dot(n, v), 0.18);
        vec3 t = normalize(cross(vec3(0.0, 1.0, 0.0), n));
        float tint = vAlbedo.r * 1.2;
        float seed = lwSeed(vAlbedo.b);
        vec2 side = -vec2(dot(v, t), v.y) / nv;
        if (vMap.x > 1.5) {
          // витрина: зал на 0.9 м глубже стекла, ячейка — 6.8 × 3.4 м
          vec2 shift = clamp(side * 0.9, vec2(-0.38, -0.18), vec2(0.38, 0.18)) / vec2(6.8, 3.4) * 0.25;
          vec3 room = textureGrad(tShops, vMap - vec2(2.0, 0.0) + shift, dx, dy).rgb;
          room = mix(room, lwShop(room, fract((vMap - vec2(2.0, 0.0) + shift * 0.5) * 4.0), seed), uNight);
          float lum = max(room.r, max(room.g, room.b));
          col = room * tint * mix(vec3(0.5), vec3(vAlbedo.a * uShopGain * (0.6 + 1.1 * lum * lum)), uNight);
        } else {
          vec2 shift = clamp(side * 0.30, -0.19, 0.19) / 1.84;
          shift.x *= vAlbedo.g > 0.5 ? -1.0 : 1.0;
          float on = vAlbedo.a;
          vec2 at = lwRoom(vMap, seed, on);
          vec3 room = textureGrad(tRooms, at + shift * vec2(0.125, 0.25), dx, dy).rgb;
          float lum = max(room.r, max(room.g, room.b));
          vec3 night = max(lwLight(room * (0.80 + 1.0 * lum * lum), at, seed) * tint * on * uWindowGain, room * tint * 0.16);
          col = mix(room * tint * 0.42, night, uNight);
        }
        // у каждого стекла свой наклон — небо и дома напротив отражаются вразнобой
        vec3 gn = normalize(n + t * (vAlbedo.b - 0.5) * 0.10 + vec3(0.0, (fract(vAlbedo.b * 7.3) - 0.5) * 0.12, 0.0));
        vec3 r = reflect(-v, gn);
        float f = 0.06 + 0.8 * pow(1.0 - clamp(dot(gn, v), 0.0, 1.0), 4.0);
        // днём стекло через улицу отражает дома напротив, а выше крыш — светлое небо
        col += shine(r) * mix(0.10 + f, f * 0.9, uNight);
      }
      gl_FragColor = vec4(col, 1.0);
      ${QO}
    }`,{tRooms:tk(e),tShops:tk(t),tShine:tk(n)})}function oj(e,t){let n=(t,n)=>{if(!e.vertexShader.includes(t))throw Error(`Нью-Йорк: в шейдере ${e.name} нет «${t}»`);e.vertexShader=e.vertexShader.replace(t,n)};return n(`attribute vec4 _light;`,`attribute vec4 _light;
attribute vec2 uv1;
uniform vec3 uSun;
uniform vec3 uSky;`),n(`uDayGain * _nrm.w`,t),n(`uDusk * _nrm.w`,`uDusk * uv1.y`),Object.assign(e.uniforms,YA),e}var sj=e=>oj(sk(e),`uSun * uv1.x + uSky * uv1.y`),cj=e=>hk(oj(ck(e),`(uSun * (0.12 + uv1.x) + uSky * uv1.y) * 0.9`));function lj(e){return XA(`ny-skyline`,`${KO}
    void main() {
      ${qO}
      ${JO}
    }`,`${ZO}
    uniform sampler2D tFar;
    uniform vec3 uHazeNight;
    uniform vec3 uHazeDay;
    uniform vec3 uSun;
    uniform vec3 uSky;
    void main() {
      float kind = floor(vAlbedo.a * 3.0 + 0.5);
      vec2 cell = vec2(mod(kind, 2.0), 1.0 - floor(kind / 2.0));
      // клетка атласа повторяется: мип-уровень — по гладким координатам, у краёв клетки — запас
      vec2 q = (cell + clamp(fract(vMap), 0.004, 0.996)) * vec2(0.25, 0.5);
      vec2 dx = dFdx(vMap) * vec2(0.25, 0.5);
      vec2 dy = dFdy(vMap) * vec2(0.25, 0.5);
      float roof = step(vMap.x, -5.0);
      vec3 wall = mix(textureGrad(tFar, q, dx, dy).rgb, vec3(0.05), roof);
      vec3 lamps = textureGrad(tFar, q + vec2(0.5, 0.0), dx, dy).rgb * (1.0 - roof);
      // у каждой башни свой оттенок камня
      float who = fract(vAlbedo.r * 137.0);
      wall *= vAlbedo.rgb * mix(vec3(1.10, 1.0, 0.88), vec3(0.88, 0.96, 1.06), who);
      vec3 n = normalize(vNrm);
      float d = distance(cameraPosition, vWorld);
      float high = smoothstep(0.0, 110.0, vWorld.y);
      float haze = 1.0 - exp(-max(d - 55.0, 0.0) * 0.0052);
      haze *= mix(1.0, 0.7, high);
      float sun = max(dot(n, normalize(vec3(0.62, 0.52, 0.58))), 0.0);
      vec3 day = wall * (uSun * sun * 0.85 + uSky * mix(0.30, 0.44, high));
      day = mix(day, uHazeDay, clamp(haze * 1.05 + 0.04, 0.0, 0.88));
      // вечер: стены ловят остаток неба (с юго-запада теплее), у земли — отсвет улиц
      vec3 dusk = mix(vec3(0.085, 0.120, 0.195), vec3(0.165, 0.150, 0.205), 0.5 + 0.5 * n.x) * mix(0.9, 1.6, high);
      dusk += vec3(0.16, 0.085, 0.035) * exp(-vWorld.y * 0.075);
      vec3 night = wall * dusk + lamps * mix(2.2, 4.2, max(lamps.r, lamps.b)) * vAlbedo.g;
      night = mix(night, uHazeNight * mix(1.2, 0.85, high), haze * 0.72);
      gl_FragColor = vec4(mix(day, night, uNight), 1.0);
      ${QO}
    }`,{tFar:tk(e)})}var uj=[[-26.2,3.5,5.6,5.4,`#ff6a40`],[-26.2,3.4,-13.2,5,`#8dffa8`],[-26.2,3.5,23.6,4.6,`#ffb45a`],[-26.2,3.5,33,4.2,`#7fd0ff`],[8.6,3.5,-33.2,4.2,`#ffd9b0`],[-7.4,3.5,33.2,4.2,`#ffd9b0`],[12,3.5,33.2,4,`#c89aff`],[-26,3,-3.4,2.4,`#ffb060`],[-26,3,1.9,2,`#ffb060`]];function dj(){let e=[...uj,...nT.map(e=>{let t=1.6/Math.hypot(e.face[0],e.face[1]);return[e.x+e.face[0]*t,e.h-.05,e.z+e.face[1]*t,3.6,`#ff9a42`]}),...rT.map(e=>[e.x+e.arm[0]*(e.len-.3),5.6,e.z+e.arm[1]*(e.len-.3),1.7,`#36ff9a`]),...tO],t=new f;t.setAttribute(`position`,new U(new Float32Array(e.flatMap(([e,t,n])=>[e,t,n])),3)),t.setAttribute(`aSize`,new U(new Float32Array(e.map(e=>e[3])),1)),t.setAttribute(`aColor`,new U(new Float32Array(e.flatMap(e=>new L(e[4]).toArray())),3));let n=new at({name:`ny-glow`,uniforms:{...$D,uNight:YA.uNight,uScreen:{value:new z(1,1)}},vertexShader:`
      attribute float aSize;
      attribute vec3 aColor;
      uniform vec2 uScreen;
      varying vec3 vColor;
      ${nO}
      void main() {
        float power = 1.0;
        vec3 at = aSize < 0.0 ? carGlow(position, power) : position;
        vColor = aColor * power;
        vec4 mv = modelViewMatrix * vec4(at, 1.0);
        mv.xyz *= 1.0 - 0.5 / max(-mv.z, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = min(abs(aSize) * projectionMatrix[1][1] * uScreen.y * 0.5 / max(-mv.z, 0.5), 480.0);
      }
    `,fragmentShader:`
      uniform float uNight;
      varying vec3 vColor;
      void main() {
        float g = max(0.0, 1.0 - length(gl_PointCoord - 0.5) * 2.0);
        gl_FragColor = vec4(vColor * (g * g * 0.11 + pow(g, 6.0) * 0.38) * uNight, 1.0);
      }
    `,blending:2,depthWrite:!1,transparent:!0}),r=new vt(t,n);return r.name=`lamp-glow`,r.frustumCulled=!1,r.onBeforeRender=e=>{let t=e.getRenderTarget(),r=n.uniforms.uScreen.value;t?r.set(t.width,t.height):e.getDrawingBufferSize(r),n.uniformsNeedUpdate=!0},r}var fj=11;function pj(){let[e,t]=iT.stack,n=[...iT.holes.map(([e,t])=>[e,.05,t,1]),[e,2.6,t,1.5]],r=new Xe;r.setAttribute(`position`,new U(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute(`aVent`,new We(new Float32Array(n.flatMap(e=>Array.from({length:fj},()=>[...e]).flat())),4)),r.setAttribute(`aPhase`,new We(new Float32Array(n.flatMap((e,t)=>Array.from({length:fj},(e,n)=>(n+.37*t)/fj))),1)),r.instanceCount=n.length*fj;let i=new at({name:`ny-steam`,uniforms:{uNight:YA.uNight,uTime:YA.uTime},vertexShader:`
      attribute vec4 aVent;
      attribute float aPhase;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vSeed;
      varying float vHeight;
      void main() {
        float age = fract(uTime * 0.115 + aPhase);
        float turn = fract(sin(aPhase * 91.7 + aVent.x) * 437.5);
        vec3 c = aVent.xyz + vec3(0.25 * sin(age * 5.0 + turn * 6.3), 0.0, 0.0);
        c.y += (0.25 + 3.3 * age) * aVent.w;
        c.z += (1.5 * age * age + 0.3 * sin(age * 4.0 + turn * 9.0)) * aVent.w;
        float size = (0.28 + 1.25 * age) * aVent.w;
        vec4 mv = viewMatrix * vec4(c, 1.0);
        mv.xy += position.xy * size;
        gl_Position = projectionMatrix * mv;
        vUv = position.xy;
        vSeed = vec3(turn * 40.0, uTime * 0.12 + turn * 7.0, age);
        vHeight = c.y;
      }
    `,fragmentShader:`
      uniform float uNight;
      varying vec2 vUv;
      varying vec3 vSeed;
      varying float vHeight;
      float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        float r = length(vUv);
        if (r > 1.0) discard;
        vec2 p = vUv * 1.7 + vSeed.xx;
        float w = n(p + vec2(0.0, -vSeed.y)) * 0.6 + n(p * 2.3 + vSeed.y) * 0.4;
        float a = smoothstep(1.0, 0.1, r + (w - 0.5) * 0.9) * smoothstep(0.0, 0.12, vSeed.z) * pow(1.0 - vSeed.z, 1.4);
        // снизу пар подсвечен витринами и фарами, выше — холодным небом
        vec3 night = mix(vec3(0.42, 0.33, 0.27), vec3(0.17, 0.21, 0.30), smoothstep(0.3, 4.0, vHeight));
        gl_FragColor = vec4(mix(vec3(0.86, 0.87, 0.88), night, uNight), a * mix(0.34, 0.46, uNight));
      }
    `,blending:1,depthWrite:!1,transparent:!0}),a=new V(r,i);return a.name=`steam`,a.frustumCulled=!1,a}function mj(e){let t=new Ct,n=pj();return n.layers.set(e),n.renderOrder=5,t.add(dj(),n),t}var hj=8;function gj(e){let t=e;for(;t.parent;)t=t.parent;return`isScene`in t}var _j=new Set([`ground`,`bark`,`litter`,`mark`,`solid`]);async function vj(e){let t={color:!1},[n,...r]=await Promise.all([new Sp().loadAsync(`models/world/newyork.glb`),dT(`autumn/grunge`,{color:!1,repeat:!0}),dT(`autumn/brick_red`,{repeat:!0,anisotropy:4}),dT(`autumn/asphalt`,{repeat:!0,anisotropy:8}),dT(`autumn/bark`,{repeat:!0}),dT(`autumn/leaves`),dT(`autumn/windows`,{anisotropy:2}),dT(`newyork/shops`,{anisotropy:4}),dT(`newyork/paint`,{anisotropy:8}),dT(`newyork/skyline`),dT(`newyork/shine`,{repeat:!0}),dT(`newyork/lm_night`,t),dT(`newyork/lm_day`,t)]),[i,a,o,s,c,l,u,d,f,p,m,h]=r,g=()=>r.forEach(e=>e.dispose());if(!gj(e)){g(),n.scene.traverse(e=>e.geometry?.dispose());return}let _={house:()=>$A(i,p),solid:()=>$A(i,p),mast:()=>$A(i,p,{hideNear:!0}),wall:()=>tj(a,m,h),win:()=>aj(l,u,p),led:()=>aj(l,u,p,{hideNear:!0}),paint:()=>nj(d),mark:()=>nj(d),bark:()=>sj(s),leaves:()=>cj(c),litter:()=>cj(c),ground:()=>ij({asphalt:o,night:m,day:h}),far:()=>lj(f)},v=[];n.scene.traverse(e=>{e.isMesh&&v.push(e)});let y=uO(v,XD),b=v.filter(e=>[`house_w`,`wall_w`,`win_w`,`paint_w`].includes(e.name)).map(e=>{let t=e.clone();return e.name!==`house_w`&&(t.geometry=e.geometry.clone()),t});v=VD(v,[`wall_w`,`wall_n`,`wall_s`]),v=VD(v,[`win_w`,`win_n`,`win_s`]),v=VD(v,[`paint_w`,`paint_n`]),v=VD(v,[`leaves_w`,`leaves_n`,`leaves_s`]),v=VD(v,[`bark_w`,`bark_n`,`bark_s`]);let x=zO(aT,.13,v.filter(e=>e.name===`solid_w`||e.name===`solid_n`));for(let t of v){let n=t.name.split(`_`)[0],r=_[n]?.();r&&(r.uniforms.uvScale.value=t.userData.uvScale??1,t.material.dispose(),t.material=r,t.renderOrder=n===`far`?3:n===`ground`?2:+(n===`leaves`),_j.has(n)&&t.layers.set(3),e.add(t),r.addEventListener(`dispose`,g))}if(x){let t=new V(x,$A(i,p));t.name=`ledge`,t.layers.set(3),e.add(t)}e.add(mj(3));let S=new Ct;S.name=`nearSideHouse`;for(let e of b){let t=_[e.name.split(`_`)[0]]();t.uniforms.uvScale.value=e.userData.uvScale??1,e.material=t,e.layers.set(3),S.add(e)}S.rotation.y=Math.PI,S.position.x=hj,e.add(S);let C;return y&&(C=cO(y,$A(i,p),XD,YA.uGlints.value),C.mesh.layers.set(3),e.add(C.mesh)),e.updateMatrixWorld(!0),e.traverse(e=>e.matrixAutoUpdate=!1),C}function yj(){let e=new Ct;e.name=`new-york`;let t;return{group:e,ready:vj(e).then(e=>void(t=e)).catch(e=>console.warn(`Нью-Йорк не загрузился`,e)),update(e,n){Number.isFinite(n)&&(YA.uTime.value=n%600,t?.update(n))},setNight(e){YA.uNight.value=e*e*(3-2*e)}}}var bj=5.6,xj=1.5,Sj=Y.boardHeight,Cj=.2,wj=.025,Tj=e=>[e%4*256,512+Math.floor(e/4)*256,256,256],Ej=[{run:0,at:4,cell:[0,0,1024,256],width:3.9,height:.975,y:0},{run:0,at:13,cell:Tj(3),width:.95,height:.95,y:0},{run:6,at:8,cell:[0,0,1024,256],width:3.9,height:.975,y:0},{run:6,at:14.6,cell:Tj(4),width:.85,height:.85,y:.06},{run:6,at:20.6,cell:Tj(1),width:.95,height:.95,y:0},{run:6,at:26,cell:Tj(7),width:.95,height:.95,y:0},{run:4,at:3.4,cell:Tj(0),width:.95,height:.95,y:0},{run:4,at:12.6,cell:[0,256,1024,256],width:3.9,height:.975,y:0},{run:2,at:6.2,cell:Tj(2),width:.9,height:.9,y:.04},{run:2,at:15,cell:Tj(5),width:.85,height:.85,y:.06},{run:2,at:24.4,cell:Tj(6),width:.95,height:.95,y:0}],Dj=[[0,wj,0],[.977,wj,.977],[.984,.004,.98],[1.085,0,1.085],[1.11,.014,Sj],[1.28,.186,Sj],[1.3,Cj,1.085],[1.4,Cj,.98]];function Oj(){let e=[],t=[],n=[],r=[],i=[],a=[],o=[],s=gE();function c(o){let c=s[(o.index+s.length-1)%s.length],l=(i,s,c,l)=>(e.push(i,s,c),t.push(.13,l),n.push(-9,-9),r.push(0,0,0,0),a.push(o.index),e.length/3-1),u=[o.x+c.ox*Cj,o.z+c.oz*Cj],d=[o.x+o.ox*Cj,o.z+o.oz*Cj],f=Sj-.004;i.push(l(o.x,f,o.z,.8),l(d[0],f,d[1],.82),l(u[0],f,u[1],.82));let p=[l(u[0],0,u[1],.1),l(u[0],f,u[1],.72),l(d[0],f,d[1],.72),l(d[0],0,d[1],.1)];i.push(p[0],p[1],p[2],p[0],p[2],p[3])}for(let l of s){o.push(i.length),c(l);let s=e=>l.index+Math.min(.999,Math.max(0,e/l.length)),u=Ej.filter(e=>e.run===l.index),d=[0,l.length,...u.flatMap(e=>[e.at-e.width/2,e.at+e.width/2])].filter(e=>e>=0&&e<=l.length).sort((e,t)=>e-t),f=l.index*1.37;for(let o=0;o+1<d.length;o++){let c=d[o],p=d[o+1];if(p-c<1e-4)continue;let m=u.find(e=>Math.abs((c+p)/2-e.at)<e.width/2),h=m?.cell??[0,0,0,0],g=e.length/3;for(let i of[c,p])for(let[o,c,u]of Dj)e.push(l.x+l.dx*i+l.ox*c,u,l.z+l.dz*i+l.oz*c),t.push((i+f)/bj,Math.min(Math.max(o/xj,.004),.996)),m?n.push((i-m.at)/m.width+.5,(o-m.y)/m.height):n.push(-9,-9),r.push(h[0]/1024,1-(h[1]+h[3])/1024,h[2]/1024,h[3]/1024),a.push(s(i));let _=Dj.length;for(let e=0;e+1<_;e++){let t=g+e;i.push(t,t+_,t+_+1,t,t+_+1,t+1)}let v=e.length/3;for(let[i,o]of[[c,.98],[p,.98],[p,0],[c,0]])e.push(l.x+l.dx*i+l.ox*.18000000000000002,o,l.z+l.dz*i+l.oz*.18000000000000002),t.push((i+f)/bj,Math.max(o/xj,.004)),n.push(-9,-9),r.push(0,0,0,0),a.push(s(i));i.push(v,v+1,v+2,v,v+2,v+3)}}let l=new f;return l.setAttribute(`position`,new U(new Float32Array(e),3)),l.setAttribute(`uv`,new U(new Float32Array(t),2)),l.setAttribute(`aPaint`,new U(new Float32Array(n),2)),l.setAttribute(`aPaintRect`,new U(new Float32Array(r),4)),l.setAttribute(`aRing`,new U(new Float32Array(a),1)),l.setIndex(i),o.push(i.length),l.userData.starts=o,l.computeVertexNormals(),l}function kj(e,t,n){let r=fT(`newyork/${e}`,n);return r.colorSpace=t?zt:``,r.wrapS=k,r.wrapT=I,r.anisotropy=8,r}var Aj={from:.97,to:.99,lift:.45};function jj({color:e,relief:t,art:n},r){let i=new Ee({map:e,normalMap:t,roughness:1,metalness:0});return i.defines={...i.defines,USE_PACKED_NORMALMAP:``},yT(i,[e,t,n]),i.onBeforeCompile=e=>{e.uniforms.tPaint={value:n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aPaint;
attribute vec4 aPaintRect;
varying vec2 vPaint;
varying vec4 vPaintRect;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPaint = aPaint;
vPaintRect = aPaintRect;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tPaint;
varying vec2 vPaint;
varying vec4 vPaintRect;`).replace(`#include <color_fragment>`,`
        float nyTone = dot(diffuseColor.rgb, vec3(0.333));
        vec2 nyIn = step(vec2(0.002), vPaint) * step(vPaint, vec2(0.998));
        vec4 nyPaint = texture2D(tPaint, vPaintRect.xy + clamp(vPaint, 0.004, 0.996) * vPaintRect.zw);
        nyPaint.a *= nyIn.x * nyIn.y;
        // баллончик лежит на кладке: шов, скол и грязь видны сквозь него, краска выгорела
        float nyWear = nyTone / 0.075;
        nyPaint.rgb = mix(vec3(dot(nyPaint.rgb, vec3(0.3, 0.59, 0.11))), nyPaint.rgb, 0.78);
        nyPaint.a *= smoothstep(0.12, 0.6, nyWear) * 0.94;
        diffuseColor.rgb = mix(diffuseColor.rgb, nyPaint.rgb * clamp(0.62 * nyWear, 0.10, 0.80), nyPaint.a);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(texture2D(normalMap, vNormalMapUv).b, 0.45, nyPaint.a * 0.7);`),r&&CE(e,Aj)},i.customProgramCacheKey=()=>r?`ny-boards-see`:`ny-boards`,i}function Mj(){let e=Oj(),t={color:kj(`boards_c`,!0,`rgb(79,87,80)`),relief:kj(`boards_n`,!1,mT),art:kj(`graffiti`,!0,null)};return al(`courtWalls`,e,e.userData.starts,jj(t,!1),jj(t,!0))}var Nj=e=>e.toFixed(3),Pj=`
  // асфальт сине-серый, без бурого подтона (низкое солнце и так тёплое)
  float nyGrey = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
  diffuseColor.rgb = mix(diffuseColor.rgb, nyGrey * vec3(0.84, 1.0, 1.20), 0.9 * (1.0 - sfPaint));
  // днём асфальт подсох: крупинки спорят слабее, полотно ровнее и светлее (uSfLook.z: ночь 1, день 2.3)
  float nyDay = clamp((uSfLook.z - 1.0) / 1.3, 0.0, 1.0) * (1.0 - sfPaint);
  float nyEven = pow(max(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)), 1e-4) / 0.05, -0.38);
  diffuseColor.rgb *= mix(vec3(1.0), clamp(nyEven, 0.5, 2.2) * vec3(1.02, 1.12, 1.22), nyDay);
  // цветная краска площадки: стёрта мячом и подошвами, в ямках асфальта держится дольше
  float nyEnd = 1.0 - smoothstep(${Nj(bT.area-.02)}, ${Nj(bT.area+.03)}, length(vec2(sfP.x, abs(sfP.y) - ${Nj(bT.end)})));
  nyEnd *= step(abs(sfP.y), ${Nj(bT.end)});
  float nyMid = 1.0 - smoothstep(${Nj(bT.circle-.02)}, ${Nj(bT.circle+.03)}, length(sfP));
  float nyRub = sfNB.b * 0.5 + sfTexB.g * 0.9 + sfHeightA * 0.25 + (sfTone - 1.0) * 0.45;
  float nyKeep = mix(0.38, 1.0, smoothstep(0.22, 0.66, nyRub)) * (1.0 - 0.55 * sfPuddle) * (1.0 - sfPaint);
  vec3 nyColor = mix(vec3(0.030, 0.074, 0.140), vec3(0.170, 0.050, 0.034), nyMid) * (0.65 + 1.1 * sfTexB.g);
  diffuseColor.rgb = mix(diffuseColor.rgb, nyColor * uSfLook.z * mix(0.55, 1.0, sfAo), max(nyEnd, nyMid) * nyKeep * 0.8);
`,Fj=e=>ET(e,TT.end,`${TT.end}\n${Pj}`);function Ij(){let e=MT(),t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.fragmentShader=Fj(n.fragmentShader)},e.customProgramCacheKey=()=>`ny-wet-floor`,e}function Lj(e){let t=new Ct;t.name=`newYorkCourt`;let n=new V(new Ge(CT.x,CT.z).rotateX(-Math.PI/2),Ij());n.name=`courtFloor`,n.position.y=.002,n.receiveShadow=!0,n.layers.set(3);let r=SD(),i=zT(e.seed);return t.add(n,Mj().group,r.group,i.mesh),{group:t,setNight(e){Xc.uReflectLamps.value=.05+.95*e,wT.uSfLook.value.set(.62,.85+.65*e,2.3-1.3*e),wT.uSfWater.value.set(.26*e,0,.08,0),wT.uSfGlint.value.setRGB(.4,.3,.19)},hitNet:r.hitNet,update(e,t){r.update(e,t),i.update(e,t)},stir:i.stir}}var Rj={"moscow-autumn":({court:e},t)=>{let n=new OO(fO);return{court:CD(e),parts:[Bk(e.seed,t,{visit:n}),bk(e.seed,n)],visit:n}},"moscow-winter":({court:e},t)=>{let n=new OO(pO);return{court:FA(e),parts:[KA(e.seed,t,n),yA(e.seed,n)],visit:n}},newyork:({court:e},t)=>({court:Lj(e),parts:[Bk(e.seed,t,{people:aT,look:`city`}),yj()]})};function zj(e,t,n){let r=new Ct;r.name=`world:${t.id}`;let{court:i,parts:a,visit:o=null}=Rj[t.kit](t,n);r.add(i.group,...a.map(e=>e.group)),e.add(r);let s=null;return{location:t,timeScale:1,visit:o,begin:()=>o?.begin(),ready:Promise.all(a.map(e=>e.ready)),update(t,n){s??=e.getObjectByName(`ball`)??null,i.update(t*(this.timeScale>0?this.timeScale:1),s?.position??null),o?.update(t);for(let e of a)e.update?.(t,n,s?.position??null)},setNight(e,t){i.setNight(e,t);for(let t of a)t.setNight(e)},hitNet(e,t,n,r){i.hitNet(e,t,n,r)},stir(e,t,n,r,a){i.stir?.(e,t,n,r,a)},breathe(e,t){for(let n of a)n.breathe?.(e,t)},cheer(e,t){for(let n of a)n.cheer?.(e,t)},dispose(){e.remove(r),eE(r)}}}var Bj={city:`sf.city.v1`,time:`sf.time.v1`,colour:`sf.colour.v1`},Vj=document.getElementById(`loading`),Hj=!1;function Uj(e,t){if(Hj)return;Vj?.style.setProperty(`--p`,`${Math.round(e*100)}%`);let n=Vj?.querySelector(`.ld-text`);n&&(n.textContent=t)}async function Wj(){let e=new mo(document.getElementById(`root`)),t=document.getElementById(`frame`),n=ho(e.now);go(t,n);let r=qa();Uj(.1,`Загружаем двор…`);let i=Number(r.params.get(`seed`));Number.isFinite(i)&&r.params.has(`seed`)&&(Math.random=sn(i).next,Cn(i));let a=document.getElementById(`game`),o=document.getElementById(`ui`),s=lT(r.params.get(`city`)??so(Bj.city,cT.map(e=>e.id),`moscow`)),c=new Lx(new Sx(Cx(r)),e=>{l.setQuality(e),_(),ve()}),l=new bS(a,c.tier);l.resize(n.w,n.h,n.dpr);let u=new Nt,d=0;l.renderer.debug.onShaderError=(e,t,n,r)=>{if(l.glass?.owns(e.getShaderSource(n))){console.warn(`Стекло интерфейса не собралось — рисуем стилями`,e.getShaderInfoLog(n),e.getShaderInfoLog(r)),l.glass.force(`off`);return}d++;let i=[e.getProgramInfoLog(t),e.getShaderInfoLog(n),e.getShaderInfoLog(r)].filter(Boolean).join(`
`).slice(0,600);f=!0,p.setNoEnvironment(),u.environment=null,rv();let a=document.getElementById(`gpu-error`);a||(a=document.createElement(`div`),a.id=`gpu-error`,document.body.append(a),a.addEventListener(`click`,()=>a.remove()));let o=e.getExtension(`WEBGL_debug_renderer_info`),s=o?e.getParameter(o.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER);a.textContent=`Видеокарта: ${s}\nОшибка шейдера №${d} — включён упрощённый режим.\n${i}`};let f=!1,p=new hx(u,s.mood),m=new wS(u,r.coarsePointer?500:800),h=new _C({mix:WS()}),g=new ex(u),_=()=>p.setShadowMapSize(l.quality.shadowMapSize,l.quality.shadowLights);_();let v=new Hl(o,s.kit,!r.reducedMotion,r.params.get(`view`)),y=new Oo(a,r.reducedMotion),b=r.params.get(`cam`)?.split(`,`).map(Number),x=b?.length===6&&b.every(Number.isFinite);x&&y.setFixed(new J(b[0],b[1],b[2]),new J(b[3],b[4],b[5]));let S=x?y.camera:new le(40,1,.5,400);S.layers.enable(3);let C=v.look,w=()=>v.match.snap(),T=()=>{x||ee.active||C.active||v.operator.active||v.sync(S)&&m.setViewport(l.sceneSize.height,S.fov)},E=r.params.get(`mode`)===`watch`,D=r.params.has(`compare`),O=!E&&!D&&!r.params.has(`scenario`)&&(!r.params.has(`manual`)||r.params.has(`start`)||r.params.has(`demo`)),k=!r.params.has(`day`)&&so(Bj.time,[`evening`,`day`],`evening`)===`evening`,A=(r.params.get(`noir`)??so(Bj.colour,[`1`,`0`],`1`))!==`0`,j=wo(),M=null,N=null,ee,P=!1,F=null,I,te=null,ne=e=>{I.dispose(),s=lT(e),I=zj(u,s,Oe),Ne()};function L(){Vj&&(Vj.classList.add(`done`),Promise.allSettled(Vj.getAnimations().map(e=>e.finished)).then(()=>{Vj.classList.contains(`done`)&&H.glass.cover(!1)}))}function re(e){ne(e);let t=I;Uj(0,`Едем в другой двор…`),Vj?.classList.toggle(`under`,!!H.cardOpen),Vj?.classList.remove(`done`),H.loading(0),H.glass.cover(!0);let n=Qa(`change`,e=>{I===t&&(H.loading(e),Uj(e,`Едем в другой двор…`))});Ae().then(()=>{n(),c.reset(),I===t&&(L(),H.loading(null))})}let ie=()=>N?.humanMode??!E;function R(){M.showreel.stop(),M.showcase(),M.match.restart(),ee.stop(),!x&&!r.reducedMotion&&ee.loop(),H.film(`off`),H.start()}function z(){M&&P&&(ee.stop(),H.hideResult(),H.film(`demo`),M.demo()||R())}async function ae(e){let{SceneShow:t}=await Uh(async()=>{let{SceneShow:e}=await import(`./scenes-D4P4sKBV.js`);return{SceneShow:e}},__vite__mapDeps([0,1,2,3]),import.meta.url);ee.stop(),M.begin(!0),H.film(`demo`),new t(N,e=>H.caption(e),e,r.params.get(`seed`),r.params.get(`cell`)).start()}let B=[],oe=0;function se(e){if(e)B.length||u.traverse(e=>{let t=e;t.isLight&&t.shadow&&B.push(t)}),oe^=1,B.forEach((e,t)=>e.shadow.autoUpdate=t%2===oe);else{for(let e of B)e.shadow.autoUpdate=!0;B=[]}}function ce(e){C.enter(S,N.shot.ball,e,!r.reducedMotion)}function ue(){C.active&&(C.exit(),N.showMarkers=!0,w())}let de=(e=s.id)=>({city:e,night:k,noir:A,play:ie(),quality:Nx(),level:j,mix:h.mix,loudInSilent:h.loudInSilent,cam:v.mode,camView:v.view}),V=1,fe=h.mix.music||IS.music,H=qw(o,[...cT],{onReady:e=>N?.ready(e),onAimHelp:e=>{V=e,N?.setAimHelp(e)},onShoot:(e,t)=>N?.shoot(e,Il(jl(S),t,N.facing)),onPass:e=>N?.pass(e),onThrough:e=>N?.through(e),onChip:()=>N?.chip(),onCharge:e=>{N&&(N.charge=e)},onFeint:e=>N?.feint(e?Fl(jl(S),e,N.facing):0),onTackle:e=>N?.tackle(e),onHalf:()=>{H.hideResult(),N?.resumeHalf()},onContinue:()=>Se.proceed(),onPlay:()=>{ee.stop(),M.begin(!0),he()},onDemo:()=>z(),onInspect:()=>{if(!N||x)return;let e=N;e.showMarkers=!1,ce(e.humanRoots.map(e=>e.position)),H.film(`inspect`)},film:{onSkip:()=>{if(H.filming===`demo`)return R();H.filming===`inspect`&&H.film(`off`),ue(),N?.skipReplay()},onFree:()=>{N&&!x&&(N.replay.explore(),ee.replay(null,0),ce([]),H.film(`replay-free`))},onGrab:()=>C.grab(),onRotate:(e,t,n)=>C.rotate(e,t,n),onZoom:e=>C.zoom(e),onRelease:e=>C.release(e)},onLevel:e=>{j=e,To(e),N?.setDifficulty(e),he()},onSwitch:()=>N?.switchPlayer(),onMenu:e=>{e&&P&&Be(),N&&(N.paused=e),e||v.remeasure()},onCity:e=>{co(Bj.city,e),P?e!==s.id&&re(e):(F=e,H.setState(de(e)))},onNight:e=>{k=e,co(Bj.time,e?`evening`:`day`),p.setNight(e),Me(),he()},onNoir:e=>{co(Bj.colour,e?`1`:`0`),Pe(e)},onMode:e=>{N&&(N.humanMode=e),he()},onQuality:e=>{Px(e),he()},onRestart:()=>{ee.stop(),M.begin(ie())},onCamera:e=>v.setMode(e),onCameraView:e=>v.setView(e),onCameraReset:()=>v.resetView(),onSound:e=>{h.setEnabled(e),he()},onVolume:(e,t)=>{h.setMix({[e]:t}),h.preview(e)},onLoudInSilent:e=>h.setLoudInSilent(e),onMusic:e=>{let{on:t,music:n}=h.mix;!t||!n?h.setMix({on:!0,music:fe}):e||(fe=n,h.setMix({music:0})),he()}},n),pe=l.glass=new tS(H.glass,l.renderer),U=r.params.get(`glass`)??[``,`lite`,`lite`,`off`][Number(r.params.get(`safe`)??0)];(U===`lite`||U===`off`)&&pe.force(U),l.setQuality(l.quality);let me=0,he=()=>{me=0,H.setState(de())};v.onChange=he,v.glass=H.glass,he(),O&&(H.start(),Vj?.classList.add(`under`)),H.glass.cover(!0);let ge=Qa(s.kit,e=>{P||H.loading(e),Uj(e,`Загружаем двор…`)});O&&H.loading(0);function _e(e){n=e,go(t,e),l.resize(e.w,e.h,e.dpr),v.resize(e.w,e.h),y.resize(e.w,e.h),x||Eo(S,e.w/e.h),H.resize(e),ve()}function ve(){N&&(T(),m.setViewport(l.sceneSize.height,S.fov))}let ye=Yw(),be=null,xe=null,Se=new Ya({screen:e,apply:_e,frame:(e,t,n)=>be?.(e,t,n),rest:e=>{H.glass.step(e),l.hold=!0,l.render(u,S)},repaint:()=>l.repaint(),canvas:e=>a.style.visibility=e?``:`hidden`,show:e=>ye.show(e),state:e=>{H.turned(e),h.hush(e===`off`&&P)},live:()=>P&&!D&&!H.menuOpen&&!H.cardOpen&&H.filming!==`inspect`,begun:()=>P&&!(M.attracting&&H.cardOpen)});Se.byHand=r.params.has(`manual`),a.addEventListener(`webglcontextlost`,()=>Se.setLost(!0)),a.addEventListener(`webglcontextrestored`,()=>Se.setLost(!1));let Ce=!1;$a((t,n,r)=>{!Ce&&!e.settling&&document.documentElement.classList.toggle(`open`,Ce=!0);let i=xe;xe=null,Se.tick(t,r),i?.(),h.setMenu(H.startOpen),H.startOpen&&H.soundWaits(h.asleep)},()=>{c.reset(),l.repaint()});let we=jt(),Te=r.params.get(`body`),Ee=Te&&new URL(Te,window.location.href).origin===window.location.origin?[{id:`*`,url:Te}]:on,De=r.params.get(`people`);Zg(D&&De===`new`?`both`:De);let[Oe,ke]=await Promise.all([we,eb(),r.params.has(`figures`)?Promise.resolve(!1):T_(``),s.snow&&!r.params.has(`figures`)?s_(``):null,we.then(e=>$m(Ee,e.bones))]);ke&&$y(Oe,ke),I=zj(u,s,Oe);let Ae=()=>Promise.race([Promise.all([I.ready,te?.ready]),new Promise(e=>setTimeout(e,2e4))]);await Ae();let je=new Vb(new Hb(u,e=>{let t=[`#1c222d`,`#20262f`][e%2],n=av(Oe.bones,{skin:$_[0],hair:`#2b2018`,top:t,bottom:`#1a1d24`,socks:`#1a1d24`,shoes:`#15171b`,winter:{hat:[`#14171d`,`#2a211b`][e%2],pompom:`#14171d`,scarf:t},scale:1});return new np(n,Oe,`idle`).update(.01,0),n.root}));ee=new zx(je,e=>{ee?.held&&(o.style.visibility=`hidden`,H.glass.invalidate()),W.showMarkers=!e,e||w()},x?null:r.params.get(`shot`)),M=new Wy({scene:u,lib:Oe,surface:pn[s.court.surface.kind],puffs:m,sound:h,difficulty:j,world:()=>I,hud:()=>H,onShot:(e,t)=>{ee.replay(e&&!e.view?e.shot:null,t),e||w()},onDemoEnd:()=>R()});let W=N=M.match;W.setAimHelp(V),W.humanMode=!E,te=new tb(W.views,()=>Mb(u,W.humanRoots)),hs(window,()=>{H.menuOpen||H.cardOpen||Se.turn.frozen||M.skipJoy()});function Me(){let e=k?s.env.night:s.env.day,t=`${s.id}:${k}`;if(!f)return ab(l.renderer,e).then(e=>{`${s.id}:${k}`!==t||f||(u.environment=e,l.repaint())},e=>console.warn(`Панорама неба не загрузилась — играем без неё`,e))}a.addEventListener(`webglcontextrestored`,()=>{ob(),Me()});function Ne(){p.setMood(s.mood),p.setDrama(A&&!s.mood.grade?1:0),l.setCityGrade(p.grade),l.setNight(p.nightAmount),l.reflection.enabled=s.court.surface.kind===`wet`||s.kit===`moscow-winter`,te.season(s.snow),jb(u,W.humanRoots),l.ink.setInk(s.mood.ink,40,140),yC(+!!s.snow,s.snow?1:.7),M.setSurface(s.court.surface.kind,pn[s.court.surface.kind],s.snow,s.id),v.setYard(s.kit,u),I.setNight(p.nightAmount,p.sky.horizon),Me(),he()}function Pe(e){A=e,l.ink.setNoir(e),p.setDrama(e&&!s.mood.grade?1:0),he()}p.setNight(k,!0),r.params.get(`lines`)===`1`&&l.ink.setLines(!0),Pe(A),Ne(),H.setScore(W.score),a.addEventListener(`webglcontextrestored`,()=>me=0),_e(n),Se.turn.screen===`start`&&h.fetchAhead();let G=l.renderer.getContext(),Fe=G.getExtension(`WEBGL_debug_renderer_info`),K=String(Fe?G.getParameter(Fe.UNMASKED_RENDERER_WEBGL):G.getParameter(G.RENDERER)),q=0,Ie=2.5,Le=-1,Re=[()=>{f=!0,p.setNoEnvironment(),u.environment=null,rv()},()=>l.disableMsaa(),()=>iv()],ze=new Dx,Be=()=>H.setDiag(`${ze.text(l.quality.name)} Видеокарта: ${K}. Люди: ${tv()}; видимость ${Le<0?`—`:(Le*100).toFixed(1)+`%`}; сглаживание ${l.msaa?`MSAA ×`+l.msaa:`выкл`}; свет неба ${f?`выкл`:`вкл`}; разрешение ${l.sceneSize.width}×${l.sceneSize.height}; ошибок шейдера ${d}.`);function Ve(e){e<Ie||q>Re.length||ee.active||C.active||W.replay.active||(Ie=e+1.5,Zy(S,W.humanRoots)<2||(Le=Qy(l.renderer,u,S,l.msaa),Le>5e-4?q=Re.length+1:q<Re.length?(Re[q++](),Mb(u,W.humanRoots)):q++,Be()))}for(let e=0;e<Math.min(Re.length,Number(r.params.get(`safe`)??0));e++)Re[q++]();q&&Mb(u,W.humanRoots),Be(),await Promise.race([Me(),new Promise(e=>setTimeout(e,4e3))]),O&&(M.showcase(),!x&&!r.reducedMotion&&ee.loop());let He=new J,Ue=!1,We=new So(()=>W.ballMesh),Ge=null;r.params.has(`volumes`)&&Uh(()=>import(`./volumes-DU737U29.js`).then(e=>Ge=new e.Volumes(u,W.views,W.sim)),__vite__mapDeps([4,5,2]),import.meta.url);let Ke=(e,t,i)=>{let a=performance.now();!C.active&&!l.hold&&c.sample(i);let d=v.stick.update(e,jl(S),H.stick.active);W.replay.active||Pl(d,H.stick,W.input),M.update(e),Ge?.update();let f=W.shot,_=f.ball;v.play(e,W,M.playing&&W.humanMode,H.stick.active);let b=x?null:v.film(e,S,W)??ee.update(e,S,f);C.active&&(W.replay.active&&C.aimAt(_),C.update(e,S));let w=C.active,E=w||!!b||W.replay.active;(E||B.length)&&se(E),T(),!b&&!w&&M.clearView(e,S,n.w,n.h),l.dof.focus=b?.focus??10,l.dof.strength=b?.dof??0,p.floods.wide=b?.wide??!1,v.clear(e,S,W,!!b,b?.wide??w,W.replay.active?1:b||w||x?0:.8,b?.mesh??!0),y.update(e),w?p.update(e,S,C.center.x,C.center.z):p.update(e,S,b?_.x:v.match.focus.x,b?_.z:v.match.focus.z),g.setStrength(p.contact),g.update(W.bodies),u.environmentIntensity=p.envIntensity,I.setNight(p.nightAmount,p.sky.horizon),I.timeScale=W.replay.active?W.replay.speed:1,I.update(e,t);let D=p.nightAmount;l.setNight(D),h.setListener(S.position,S.getWorldDirection(He)),h.setTimeScale(W.replay.active?W.replay.speed:1),I.visit?Ul(h,I.visit):h.setRadio(null),h.update(e),m.setNight(D),M.effects(e,D),m.update(e),l.ink.update(e,t,S),H.glass.step(e),me=H.menuOpen&&Vj?.classList.contains(`done`)?me+e:0,l.hold=me>2.5,We.show(S,o.clientHeight,E),l.render(u,S),We.hide(),M.playing&&ze.add(i,performance.now()-a),l.hold||Ve(t),Ue||(Ue=!0,ge(),P=!0,F&&F!==s.id||(xe=L),r.params.has(`demo`)&&!x&&z(),r.params.has(`scenario`)&&ae(r.params.get(`scenario`)),H.loading(null),h.fetchMusic(),F&&F!==s.id&&(re(F),he())),O&&P&&!M.showreel.active&&!W.humanMode&&M.showreel.prepare(1.5)},qe=D?await(await Uh(async()=>{let{openCompare:e}=await import(`./scene-B58JPTMA.js`);return{openCompare:e}},__vite__mapDeps([6,5,2,1,3,7]),import.meta.url)).openCompare({scene:u,lib:Oe,camera:S,surface:pn[s.court.surface.kind],snow:!!s.snow,lighting:p,contact:g,gfx:l,glass:H.glass,ui:o,width:()=>n.w,params:r.params,world:()=>I,match:W.group}):null;qe&&(ge(),P=!0,xe=L),be=qe?.frame??Ke,Se.ready=!0,(Se.byHand||r.params.has(`probe`))&&Wl({match:W,hud:H,camera:S,heading:()=>v.heading(S),renderer:l.renderer,frame:(e,t,n)=>Se.step(e,t,n),debug:{gfx:l,scene:u,lighting:p,cinema:je,reel:ee,stage:M,deck:v,sound:h,gate:Se,screen:e,compare:qe,world:()=>I,volumes:()=>Ge}})}Wj().catch(e=>{console.error(e),Uj(0,`Двор не загрузился. Проверь интернет и коснись экрана`),Hj=!0,Vj?.classList.remove(`under`,`done`),Vj?.addEventListener(`click`,()=>window.location.reload())});export{Qv as a,$m as c,nu as d,gs as f,Mb as i,df as l,HE as n,Rv as o,ps as p,$ as r,av as s,lD as t,Lu as u};