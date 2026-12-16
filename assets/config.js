/* 공용 설정: 가격·서비스·회사 정보. 여기 숫자만 고치면 모든 화면이 바뀝니다. (금액 단위: 원, VAT 별도) */
window.HB=(function(){
const DEFAULT_COMPANY={name:"클릭메디",operator:"클릭듀",ceo:"박준",bizno:"326-25-01995",addr:"",biztype:"서비스",bizitem:"광고대행·마케팅",tel:"",email:"info@clickmedi.clickdew.com",kakao:"",bank:"",manager:"대표 박준",site:"https://clickmedi.clickdew.com"};
const getCompany=()=>Object.assign({},DEFAULT_COMPANY,JSON.parse(localStorage.getItem("hb_company")||"{}"));
const setCompany=c=>localStorage.setItem("hb_company",JSON.stringify(c));
const DRAFT=false; // 가격 확정 전 true. false면 "초안" 표시가 사라집니다.
const CATS=["콘텐츠 (월)","운영 (월)","처음 한 번만"];
const ITEMS=[
 {k:"blog",cat:0,name:"네이버 블로그 글",unit:36000,per:"편",max:30,step:4,desc:"검색어 조사부터 발행까지 한 편씩 새로 씁니다.",inc:["검색어 조사·주제 기획","원고 작성 (환자 질문 1개에 답하는 글)","이미지·썸네일 배치","의료광고 점검표 대조 → 원장님 확인 후 발행","발행 URL 보고"]},
 {k:"insta",cat:0,name:"인스타그램 게시물",unit:31000,per:"건",max:30,step:4,desc:"카드뉴스·사진 게시물을 만들고 병원 계정에 등록합니다.",inc:["카드뉴스·사진 제작","캡션·해시태그","등록(예약 게시)","의료광고 점검"]},
 {k:"threads",cat:0,name:"스레드 글",unit:39000,per:"건",max:40,step:4,desc:"짧은 정보 글을 작성하고 등록합니다.",inc:["글 작성","등록","의료광고 점검"]},
 {k:"video",cat:0,name:"숏폼 영상 제작",unit:150000,per:"편",max:12,step:1,desc:"30~60초 영상 편집·자막·썸네일 (촬영 소스는 병원 제공 또는 별도 협의).",inc:["컷 편집·자막","썸네일","의료광고 점검","원장님 확인"]},
 {k:"videoreg",cat:0,name:"영상 등록 SNS 수",unit:10000,per:"곳",max:4,step:1,mult:"video",desc:"인스타 릴스·유튜브 쇼츠·틱톡·스레드 중 몇 곳에 올릴지 (영상 1편당, 곳마다).",inc:["채널별 규격 맞춤","제목·설명·태그","예약 등록"]},
 {k:"plan",cat:1,name:"기획·관리",unit:200000,per:"월",toggle:true,desc:"한 달 콘텐츠를 미리 계획하고, 일정과 보고를 관리합니다.",inc:["월간 콘텐츠 캘린더","검색어·주제 선정","원장님 확인 일정 관리","월 보고서 (발행 URL·검색어 순위·다음 달 주제)"]},
 {k:"daangn",cat:1,name:"당근 비즈프로필 관리",unit:150000,per:"월",toggle:true,desc:"동네 환자에게 보이는 당근 프로필을 꾸준히 관리합니다.",inc:["소식 글 등록","쿠폰·단골 혜택 점검 (의료법 범위 안)","채팅 응대 문구 관리"]},
 {k:"ads",cat:1,name:"SNS 광고 등록·운영",unit:300000,per:"월",toggle:true,desc:"소재·문구 제작, 등록, 성과 점검. 광고비는 병원이 직접 결제합니다.",inc:["광고 소재·문구 제작","등록·운영","주간 성과 점검","의료광고 심의 대응 지원"]},
 {k:"hpcare1",cat:1,name:"홈페이지 유지보수 · 지원관리",unit:50000,per:"월",toggle:true,desc:"가벼운 수정만 필요한 병원용. 유지보수 3단계 중 하나만 고릅니다.",inc:["팝업·배너 제작 월 1회","이미지 수정 월 2회","텍스트 내용 수정 월 3회","관리자 페이지 사용법 안내"]},
 {k:"hpcare2",cat:1,name:"홈페이지 유지보수 · 전문관리",unit:100000,per:"월",toggle:true,desc:"수정이 잦은 병원용. 유지보수 3단계 중 하나만 고릅니다.",inc:["팝업·배너 제작 월 3회","이미지 수정 월 5회","텍스트 내용 수정 월 10회","기술지원·상담(html/css) 월 2회","서브페이지 추가 연 1회"]},
 {k:"hpcare",cat:1,name:"홈페이지 유지보수 · 프리미엄 관리",unit:200000,per:"월",toggle:true,desc:"운영을 통째로 맡기는 병원용. 유지보수 3단계 중 하나만 고릅니다. (플레이스 수정·보수와 달리 프리미엄 패키지에서도 별도 항목입니다)",inc:["팝업·배너 제작 월 5회","이미지·텍스트 수정 (넉넉한 횟수, 협의)","기술지원·상담(html/css) 월 4회","서브페이지 추가 연 2회","메인페이지 리뉴얼 연 1회","오류·보안 보수, 서버·도메인·SSL 점검"]},
 {k:"hptpl",cat:2,name:"템플릿 홈페이지 제작",unit:1000000,per:"1회",toggle:true,once:true,desc:"자체 제작한 템플릿으로 간편하게 만드는 홈페이지. 홈페이지 3종 중 하나만 고릅니다. 도메인·호스팅 비용은 고객이 부담합니다.",inc:["템플릿 기반 디자인 적용","병원 로고·색상·문구 반영","PC·모바일 반응형","예약·문의 연결","서버 세팅·도메인 연결","도메인·호스팅 비용은 고객 부담"]},
 {k:"landing",cat:2,name:"원페이지 홈페이지 제작",unit:2500000,per:"1회",toggle:true,once:true,desc:"한 페이지에 진료·의료진·오시는 길이 모두 보이는 랜딩페이지 형식. 홈페이지 3종 중 하나만 고릅니다. 도메인·호스팅 비용은 고객이 부담합니다.",inc:["구성·카피 기획","맞춤 디자인·개발 (반응형)","예약·문의 연결","서버 세팅·도메인 연결","도메인·호스팅 비용은 고객 부담"]},
 {k:"daangnset",cat:2,name:"당근 비즈프로필 세팅",unit:300000,per:"1회",toggle:true,once:true,desc:"업체 정보·사진·소개글·쿠폰 초기 세팅.",inc:["업체 정보 등록","대표 사진·소개글","쿠폰·단골 혜택 세팅"]},
 {k:"kakaoset",cat:2,name:"카카오톡 채널 세팅",unit:200000,per:"1회",toggle:true,once:true,desc:"카카오톡 채널을 열고 소개글·채널홈·간편채팅 메뉴까지 한 번에 세팅합니다.",inc:["채널 개설·프로필 이미지","소개글·채널홈 구성","간편채팅 메뉴(소개영상·가격·자주 묻는 질문 등)","채널 공개·검색 설정"]},
 {k:"adsset",cat:2,name:"SNS 광고 계정·픽셀 세팅",unit:200000,per:"1회",toggle:true,once:true,desc:"광고 계정 개설과 전환 추적 설정, 첫 소재 제작.",inc:["광고 계정 개설","전환 추적(픽셀) 설정","첫 소재 제작"]},
 {k:"homepage",cat:2,name:"맞춤형 홈페이지 제작",unit:4000000,per:"1회",toggle:true,once:true,desc:"진료과목·의료진·오시는 길 등 메뉴별로 페이지가 나뉜 일반적인 홈페이지. 홈페이지 3종 중 하나만 고릅니다. 도메인·호스팅 비용은 고객이 부담합니다.",inc:["구성·카피 기획","맞춤 디자인·개발 (메뉴별 페이지, 반응형)","예약·문의 연결","서버 세팅·도메인 연결","도메인·호스팅 비용은 고객 부담"]},
 {k:"placefix",cat:2,name:"네이버 플레이스 수정·보수",unit:200000,per:"1회",toggle:true,once:true,desc:"플레이스 정보·소개글·사진·소식을 점검하고 고칩니다. 프리미엄은 무료로 포함됩니다.",inc:["기본 정보·소개글 수정","대표 사진·소식 정비","오류·노출 점검"]},
];
const TIERS=[
 {id:"light",name:"라이트",price:740000,tag:"블로그를 꾸준히 시작하고 싶은 병원",sel:{blog:8,insta:4,threads:8,plan:1},once:{}},
 {id:"std",name:"스탠다드",price:1490000,tag:"블로그·SNS·영상을 함께 쓰는 병원",sel:{blog:12,insta:8,threads:12,video:2,videoreg:3,plan:1,daangn:1},once:{daangnset:1}},
 {id:"pre",name:"프리미엄",price:2390000,tag:"홈페이지부터 광고까지 한 번에",sel:{blog:16,insta:12,threads:16,video:4,videoreg:4,plan:1,daangn:1,ads:1},once:{daangnset:1,adsset:1,placefix:1},onceFree:["placefix"]},
];

/* 왜 해야 하는가: 시대 상황 후킹 문구. 숫자는 출처가 있는 것만 쓰고, 출처 없는 항목은 의견임을 표시한다. {thr}은 지역 스레드 연결률로 바뀐다. */
const HOOKS=[
 {k:"blog",ch:"블로그",title:"검색이 AI 답변으로 바뀌는 시대, 답의 재료는 블로그 글입니다",body:"네이버는 2026년 6월 AI탭을 선보였고, 답변은 카페·블로그·지식iN에 쌓인 글을 재료로 만들어집니다. 업계 보도에 따르면 네이버 검색에서 AI 브리핑이 뜨는 비율도 2025년 12월 20%대에서 2026년 7월 27%로 늘었습니다.",risk:"글을 쌓지 않은 병원은 환자의 질문에 AI가 답할 때 이름이 오를 재료조차 없습니다.",src:"네이버 AI탭 서비스브리프(2026.11.09), 업계 칼럼 RM360(2026.10.03)"},
 {k:"insta",ch:"인스타",title:"병원 이름을 들은 환자는 먼저 인스타를 열어 봅니다",body:"소개를 받든 광고를 보든, 사진과 짧은 영상으로 정보를 보는 시대입니다. 최근 소식과 원내 분위기를 직접 확인하고 나서 예약을 결정하는 환자가 적지 않습니다.",risk:"계정이 없거나 마지막 게시가 오래된 병원은 '지금도 진료하는 곳일까?'라는 의문을 남깁니다.",src:"자체 의견 (통계 아님)"},
 {k:"threads",ch:"스레드",title:"아직 아무도 차지하지 않은 자리, 먼저 쌓은 계정이 먼저 기억됩니다",body:"인스타 계정만 있으면 바로 시작되는 Meta의 텍스트 SNS입니다. 자체 수집 기준으로 분석한 병원 중 스레드를 연결한 곳은 {thr}%뿐입니다.",risk:"경쟁 병원이 모두 들어온 뒤에 시작하면, 그때는 따라가는 입장이 됩니다.",src:"자체 수집 (네이버 지도·홈페이지 링크 기준, 2026.11)"},
 {k:"daangn",ch:"당근",title:"병원 가까이 사는 이웃은 이미 당근에 모여 있습니다",body:"당근 가입자는 4,300만 명, 월간 이용자는 2,000만 명이 넘습니다. 이웃이 '근처 병원'을 찾는 순간 보이는 병원이 동네 환자의 첫 접점이 됩니다.",risk:"비즈프로필이 없는 병원은 우리 동네에서 이름 없이 지나쳐집니다.",src:"당근 비즈니스(business.daangn.com), 2026년 1월 기준"}
];

/* 글만 많이 쓴다고 되지 않는다: SEO 노하우 메시지 (고객 홈·브로셔·이메일 공용) */
const SEO={head:"글만 많이 쓰면 될까요? 아닙니다.",body:"구글과 네이버의 검색 로봇이 글을 읽어 가는 기준, 곧 SEO(검색엔진 최적화)에 맞춰 써야 검색 결과와 AI 답변에 오를 수 있습니다. 이제는 '무엇을'보다 '어떻게'를 아는 쪽이 답을 얻는 시대입니다. 그 방법을 아는 저희가 원장님을 돕겠습니다.",short:"글만 많이 쓴다고 되지 않습니다. 구글·네이버 검색 로봇이 읽는 기준(SEO)에 맞춰 써야 합니다. 그 방법을 아는 저희가 돕겠습니다.",
 points:[["검색어부터","지역 + 진료 + 환자 질문을 조사해, 글 한 편에 검색어 하나를 정합니다."],["첫 문단에서 답하기","제목과 첫 문단에 질문의 답을 먼저 쓰고, 소제목·표·FAQ로 구조를 잡습니다."],["로봇이 읽는 형태","이미지 설명(대체 텍스트), 적정 분량, 제목 순서, 관련 글 연결을 갖춥니다."],["정보 일치","병원 이름·주소·전화·진료시간을 블로그·플레이스·홈페이지에서 똑같이 맞춥니다."],["홈페이지 SEO","진료과별 페이지, 모바일 속도, 구조화된 진료 정보로 검색 로봇이 읽기 쉽게 만듭니다."],["발행 뒤 확인","검색어별 순위와 수집 여부를 매달 보고하고 다음 글에 반영합니다."]],
 note:"※ 순위와 AI 답변 노출은 보장하지 않습니다. 검색 기준은 수시로 바뀌므로 매달 점검하며, 의료광고 점검과 함께 진행합니다."};
const INTRO="저희는 약 10여 년 동안 블로그와 홈페이지 제작, 유튜브, SNS를 해 온 전문가들로 구성된 병원 홍보 대행사입니다. 병원마다 환자가 검색하고 병원을 고르는 길이 다르기에, 진료과와 지역을 먼저 분석한 뒤 꼭 필요한 채널만 제안합니다. 모든 글과 영상은 구글·네이버 검색 기준(SEO)에 맞춰 만들고, 의료광고 점검과 원장님 확인을 거쳐 발행합니다. 계정은 병원 명의로 만들어 계약이 끝나면 그대로 넘겨 드리며, 순위를 장담하는 대신 약속한 편수와 월 보고서로 평가받습니다. 가격은 항목별로 공개하니 필요한 것만 골라 시작하세요.";
const hookText=(h,pct)=>h.body.replace("{thr}",pct==null?"극소수":pct);
/* 세팅 시 고객(병원)에게 요구할 사항 */
const SETUP=[
 {k:"common",ch:"공통 (모든 채널 전에)",items:[
  ["계약서 서명본과 사업자등록증 사본","당근 등 사업자 인증이 필요한 채널에 사용합니다"],
  ["의료기관 개설 신고 확인 자료 (상호·주소·대표자 일치 확인용)",""],
  ["담당자 1명 (이름·직함·연락처·이메일)과 원장님 확인용 연락 채널 (카카오톡 방 등)","원고 확인 회신은 영업일 2일 이내 (계약서 제9조)"],
  ["쓰면 안 되는 표현·주제, 알리고 싶지 않은 진료",""],
  ["병원 로고 원본(AI·PNG), 대표 색상, 병원 소개 한 줄",""],
  ["진료과목과 주력 진료 3가지, 진료시간·휴진일·점심시간",""],
  ["주소·주차·대중교통 안내",""],
  ["의료진 약력(공개 가능한 범위), 전문의 자격(실제 자격 범위 안), 프로필 사진",""],
  ["원내·장비·의료진 사진 (환자 얼굴·진료 기록 없는 것, 사용 권리가 확인된 것)","촬영이 필요하면 일정을 정합니다"]]},
 {k:"blog",ch:"네이버 블로그",need:["blog"],items:[
  ["병원 명의 네이버 계정과 블로그 주소 (없으면 개설 동의, 블로그 이름·대표 사진·소개 문구 결정)","계정은 병원 명의로 만듭니다 (계약서 제5조)"],
  ["작성·발행 권한을 받는 방법 정하기","2단계 인증을 쓰는 경우 로그인 협조 방식을 먼저 합의합니다. 비밀번호는 메신저로 주고받지 않는 것을 권합니다"],
  ["기존 글 목록과 고치거나 내릴 글 (의료광고 표현 점검에 동의)",""],
  ["첫 3개월 동안 먼저 알릴 진료와 주제 후보",""],
  ["블로그 스킨·대표 이미지를 새로 꾸며도 되는지",""]]},
 {k:"insta",ch:"인스타그램",need:["insta"],items:[
  ["병원 인스타 계정 아이디 (없으면 개설 동의), 프로페셔널(비즈니스) 계정으로 전환 동의",""],
  ["계정 접근 방식 정하기","비밀번호 공유 대신 Meta 비즈니스 도구의 권한 부여 방식을 권합니다. 실제 화면은 수시로 바뀌니 개설 시 최신 안내를 확인합니다"],
  ["프로필 사진·소개 문구·링크(예약·홈페이지) 확정",""],
  ["의료진·원내 사진 사용 동의 (초상권)",""],
  ["카드뉴스 톤·색상, 고정(하이라이트)에 넣을 항목",""]]},
 {k:"threads",ch:"스레드",need:["threads"],items:[
  ["인스타 계정 확인 (스레드는 인스타 계정으로 시작합니다)",""],
  ["병원 계정으로 운영할지 원장님 개인 계정으로 할지 결정",""],
  ["글 말투(존댓말·반말), 금지 표현, 원장님 한 줄 소개 확정",""]]},
 {k:"homepage",ch:"홈페이지·랜딩페이지",need:["hptpl","landing","homepage","hpcare1","hpcare2","hpcare"],items:[
  ["도메인 보유 여부, 등록업체, 소유자 명의 계정 (없으면 도메인 후보 3개)","도메인은 병원 명의로 등록하고 비용은 병원이 부담합니다"],
  ["호스팅(서버) 이용 계약: 병원 명의로 가입하고 결제","비용은 병원 부담이며, 상품 선택과 가입 방법은 저희가 안내합니다"],
  ["기존 홈페이지 주소·호스팅 업체·관리자 계정 (리뉴얼인 경우), 기존 자료 백업 동의",""],
  ["하단 사업자 정보: 상호·대표자·사업자번호·주소·전화, 개인정보처리방침 문구",""],
  ["진료과목별 소개 내용 (진료 순서·소요시간·주의사항·부작용), 의료진 소개",""],
  ["예약·문의 연결 수단: 전화, 네이버 예약, 카카오 채널, 상담 폼 수신 이메일·번호",""],
  ["참고하고 싶은 홈페이지와 싫은 홈페이지 각 3곳",""],
  ["로고·색상·사진 원본 (저작권이 확인된 이미지만)",""],
  ["의료광고 사전심의 대상 여부와 필수 표기 문구 확인 (병원 책임자 지정)",""],
  ["검색 등록: 네이버 서치어드바이저·구글 서치콘솔에 사이트를 등록할 병원 계정 (소유권 확인 권한)","검색 로봇이 사이트를 읽게 하는 첫 단계입니다"],
  ["방문 분석: 네이버 애널리틱스·구글 애널리틱스(GA4) 계정 또는 신규 개설 동의",""],
  ["문의 수신: 상담 폼 알림을 받을 이메일·휴대폰 번호",""],
  ["랜딩페이지인 경우: 한 가지 목표(예: 특정 진료 상담 예약)와 대표 진료 1개 확정",""]]},
 {k:"daangn",ch:"당근 비즈프로필",need:["daangn","daangnset"],items:[
  ["사업자 인증: 사업자등록증과 본인 인증을 할 휴대폰 (대표자 또는 담당자)","인증 문자가 오는 순간 병원 쪽 협조가 필요합니다"],
  ["업체 이름·위치·영업시간·전화",""],
  ["대표 사진 5장 이내와 소개글 (의료법 점검 후 확정)",""],
  ["소식 글 소재 (진료 안내·휴진·의료진 소식)",""],
  ["쿠폰·단골 혜택은 의료법상 가능한 범위에서만 협의","할인·무료 진료처럼 환자를 유인하는 혜택은 만들지 않습니다"],
  ["채팅 응대 담당자와 응대 시간, 자동 응답 문구",""],
  ["비즈프로필 관리 권한을 받는 방법 정하기",""]]},
 {k:"place",ch:"네이버 플레이스",need:["placefix"],items:[
  ["스마트플레이스 등록 여부와 관리자 계정 (공동 관리자로 초대받는 방식 권장)",""],
  ["대표 사진·영업시간·휴게시간·진료 안내·예약 연결 확정",""],
  ["리뷰 응대 방침","리뷰 작성에 대가를 제공하는 것은 하지 않습니다"]]},
 {k:"ads",ch:"SNS 광고",need:["ads","adsset"],items:[
  ["광고 계정은 병원 명의로 개설하고, 결제수단은 병원이 직접 등록","광고비는 병원이 플랫폼에 직접 결제합니다"],
  ["의료광고 사전심의 대상 매체 여부와 신청 책임자",""],
  ["월 광고비 상한, 광고를 보여 줄 지역, 목표(전화·예약)",""],
  ["전환 추적 설치 동의 (홈페이지·랜딩에 코드를 넣을 권한)",""]]}
];

/* 세팅 시 역할 분담: 병원(고객)이 할 일 / 우리가 할 일 */
const ROLES=[
 {k:"web",ch:"홈페이지 · 랜딩페이지",cost:"도메인·호스팅 비용은 병원이 부담합니다 (병원 명의로 가입). 제작·세팅은 저희가 합니다.",phases:[
  {p:"1. 신청·준비",you:["도메인 구입 (병원 명의, 이미 있으면 등록업체 계정 공유)","호스팅(서버) 가입·결제 (병원 명의)","홈페이지 관리 계정 정보 전달"],we:["도메인·호스팅 상품 고르는 방법과 가입 순서 안내","가입할 때 필요한 설정값 정리해 드리기","랜딩이면 목표 한 가지와 대표 진료 1개 정하기 도와드리기"]},
  {p:"2. 자료 전달",you:["로고·색상·원내·의료진 사진 (사용 권리 확인된 것)","의료진 약력, 진료과목별 설명 내용","주소·전화·진료시간·오시는 길","하단 사업자 정보, 개인정보처리방침 문구","예약·문의 수단 (전화·네이버 예약·카카오 채널), 문의 알림 받을 이메일·휴대폰","좋아하는 사이트·싫어하는 사이트 3곳씩"],we:["기본 50페이지 범위의 사이트 구성 기획","페이지별 문구(카피) 초안 작성","필요한 자료 목록과 제출 방법 안내","참고 사이트 분석 후 시안 방향 제안"]},
  {p:"3. 제작·확인",you:["시안 확인과 수정 의견 (영업일 2일 이내 회신)","의학 내용 감수"],we:["디자인·개발 (모바일 화면 포함)","서버 세팅, 도메인 연결, 보안 인증서(SSL)","예약·문의 버튼과 알림 연결","검색 로봇이 읽는 구조 (제목 순서, 이미지 설명, 진료과별 페이지)"]},
  {p:"4. 점검·오픈",you:["최종 확인과 오픈 승인","의료광고 사전심의 대상인지 판단하고 책임질 담당자 지정"],we:["모바일·속도 점검","검색 등록 (네이버 서치어드바이저·구글 서치콘솔, 병원 계정으로)","방문 분석 설치 (애널리틱스)","오픈과 관리 방법 안내"]},
  {p:"5. 운영",you:["진료시간 변경·휴진 등 수정 요청","도메인·호스팅 갱신 결제"],we:["유지보수(월 5만·10만·20만원 중 선택)를 고르면: 팝업·이미지·내용 수정, 오류·보안 보수, 서버 점검"]}]},
 {k:"blog",ch:"네이버 블로그",cost:"계정은 병원 명의입니다. 글 작성과 발행은 저희가 합니다.",phases:[
  {p:"1. 신청·준비",you:["병원 명의 네이버 계정과 블로그 준비 (없으면 개설 동의)","발행 권한 협조 방법 정하기 (2단계 인증을 쓰는 경우 로그인 협조)","로고·대표 사진·소개 문구 결정"],we:["블로그 이름·스킨·대표 이미지 제안","기존 글 점검 (의료광고 표현 확인)","권한 받는 방법 안내"]},
  {p:"2. 기획",you:["첫 3개월 먼저 알릴 진료와 주제 후보","쓰면 안 되는 표현·주제 알려 주기"],we:["지역 + 진료 + 환자 질문 검색어 조사","월간 주제표와 발행 일정 만들기"]},
  {p:"3. 작성·확인",you:["원고 확인 (영업일 2일 이내 회신)","의학 내용 감수"],we:["원고 작성, 이미지·썸네일, 의료광고 점검표 대조","검색 로봇이 읽는 구조로 작성"]},
  {p:"4. 발행·운영",you:["월 보고서 확인과 다음 달 방향 의견"],we:["발행과 URL 보고","검색어별 순위·수집 여부 월 보고서"]}]},
 {k:"insta",ch:"인스타그램",cost:"계정은 병원 명의입니다. 게시물 제작과 등록은 저희가 합니다.",phases:[
  {p:"1. 신청·준비",you:["병원 계정 아이디 (없으면 개설 동의), 프로페셔널 계정 전환 동의","권한 부여 (비밀번호 공유 대신 Meta 비즈니스 도구 권한 방식 권장)","프로필 사진·소개 문구·링크 확정","의료진·원내 사진 사용 동의"],we:["프로필 세팅 (소개 문구, 링크, 하이라이트 구성)","권한 받는 방법 안내","톤·색상 가이드 제안"]},
  {p:"2. 제작·확인",you:["게시 전 확인 (영업일 2일 이내 회신)"],we:["카드뉴스·사진 게시물 제작, 캡션, 해시태그","의료광고 점검"]},
  {p:"3. 운영",you:["월 보고서 확인"],we:["예약 게시와 월 보고"]}]},
 {k:"threads",ch:"스레드",cost:"스레드는 인스타 계정으로 시작합니다.",phases:[
  {p:"1. 신청·준비",you:["인스타 계정 확인","병원 계정으로 할지 원장님 개인 계정으로 할지 결정","말투(존댓말·반말), 금지 표현, 원장님 한 줄 소개 확정"],we:["스레드 시작 세팅과 프로필 문구 제안","글 톤 가이드 제안"]},
  {p:"2. 운영",you:["필요할 때 글 확인"],we:["글 작성·등록","월 보고"]}]},
 {k:"daangn",ch:"당근 비즈프로필",cost:"사업자 인증은 병원 쪽 휴대폰 인증이 필요합니다.",phases:[
  {p:"1. 신청·준비",you:["사업자등록증, 본인 인증할 휴대폰 (인증 문자가 오는 순간 협조)","업체명·위치·영업시간·전화","대표 사진 5장 이내"],we:["비즈프로필 개설 절차 안내와 대행","소개글 초안 작성 (의료법 점검)"]},
  {p:"2. 세팅",you:["소개글 확인","채팅 응대 담당자와 응대 시간 지정","쿠폰·혜택은 의료법 범위에서만 협의"],we:["프로필 꾸미기","채팅 응대 문구 설계","쿠폰·단골 혜택 의료법 점검"]},
  {p:"3. 운영",you:["소식 소재 전달 (진료 안내·휴진·의료진 소식)","채팅 응대"],we:["소식 글 작성·등록","월 관리 보고"]}]},
 {k:"place",ch:"네이버 플레이스",cost:"플레이스 수정·보수는 프리미엄 패키지에 무료로 포함됩니다.",phases:[
  {p:"1. 준비",you:["스마트플레이스 등록 여부와 관리자 계정 (공동 관리자 초대 권장)","대표 사진·영업시간·휴게시간·진료 안내·예약 연결 확정","리뷰 응대 방침 (리뷰에 대가를 제공하지 않습니다)"],we:["현재 정보·소개글·사진 점검","홈페이지·블로그와 정보 일치 확인"]},
  {p:"2. 수정·보수",you:["수정 내용 확인"],we:["정보·소개글·소식 수정과 오류·노출 점검 (1회)"]}]},
 {k:"ads",ch:"SNS 광고",cost:"광고비는 병원이 플랫폼에 직접 결제합니다.",phases:[
  {p:"1. 신청·준비",you:["광고 계정은 병원 명의로 개설하고 결제수단 등록","월 광고비 상한, 광고를 보여 줄 지역, 목표(전화·예약)","홈페이지·랜딩에 추적 코드를 넣을 권한","의료광고 사전심의 대상 매체 여부와 신청 책임자 지정"],we:["계정 개설 방법 안내","전환 추적(픽셀) 설치","첫 소재·문구 제작"]},
  {p:"2. 운영",you:["소재 확인","광고비 결제"],we:["광고 등록·운영","주간 성과 점검","심의 대응 지원"]}]}
];
const TERMS=[[1,"1개월 시범",0],[3,"3개월",0],[6,"6개월",0],[12,"12개월 (1년 선납)",0.10]];
const byK=k=>ITEMS.find(i=>i.k===k);
const won=n=>Math.round(n).toLocaleString("ko-KR")+"원";
const man=n=>{const m=n/10000;return (Number.isInteger(m)?m:+m.toFixed(1))+"만원"};
const lineAmt=(i,q)=>{const n=q[i.k]||0;if(!n)return 0;return i.mult?i.unit*n*(q[i.mult]||0):i.unit*n};
function tierMatch(q){return TIERS.find(t=>ITEMS.every(i=>(q[i.k]||0)===(t.sel[i.k]??t.once[i.k]??0)))}
function tierToQ(t){const q={};ITEMS.forEach(i=>q[i.k]=t.sel[i.k]??t.once[i.k]??0);return q}
/* 견적 계산: q={항목:수량}, term=개월수 */
function calc(q,term,baseId){
 const T=TERMS.find(t=>t[0]===term)||TERMS[0];
 const ex=tierMatch(q);
 const tm0=t=>ITEMS.reduce((a,i)=>i.once?a:a+lineAmt(i,t.sel),0);
 let t=ex,rate=0;
 /* 고른 패키지(baseId) 기준으로 항목을 같거나 더 늘리면 같은 할인율 적용, 하나라도 줄이면 할인 없음 */
 if(!t&&baseId){const bt=TIERS.find(x=>x.id===baseId);if(bt&&Object.keys(bt.sel).every(k=>(q[k]||0)>=bt.sel[k])){t=bt;rate=1-bt.price/tm0(bt)}}
 let m0=0,once0=0;const lines=[];
 ITEMS.forEach(i=>{const a=lineAmt(i,q);if(!a)return;lines.push({k:i.k,name:i.name,qty:i.toggle?"":(q[i.k]+i.per),mult:!!i.mult,amount:a,once:!!i.once});i.once?once0+=a:m0+=a});
 const free=t?(t.onceFree||[]).reduce((a,k)=>a+((q[k]||0)>0?byK(k).unit:0),0):0;
 const baseM=ex?ex.price:(t?Math.round(m0*(1-rate)/1000)*1000:m0);
 const pkgDisc=t?m0-baseM:0;
 const termDisc=Math.round(baseM*T[2]/1000)*1000;
 const monthly=baseM-termDisc;
 const once=once0-free;
 const supply=monthly*T[0]+once;
 const vat=Math.round(supply*0.1);
 return {lines,m0,once0,tier:t,exact:!!ex,pkgRate:ex?(1-ex.price/tm0(ex)):rate,pkgDisc,termDisc,termRate:T[2],termName:T[1],months:T[0],monthly,once,free,supply,vat,total:supply+vat};
}
function toast(msg){let t=document.querySelector(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1600)}
function copy(txt,msg){navigator.clipboard.writeText(txt).then(()=>toast(msg||"복사했어요"))}
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function bizValid(n){n=String(n||"").replace(/\D/g,"");if(n.length!==10)return false;const w=[1,3,7,1,3,7,1,3,5];let s=0;for(let i=0;i<9;i++)s+=+n[i]*w[i];s+=Math.floor(+n[8]*5/10);return (10-s%10)%10===+n[9]}
function fmtBiz(n){n=String(n||"").replace(/\D/g,"");return n.length===10?n.slice(0,3)+"-"+n.slice(3,5)+"-"+n.slice(5):n}
function today(d=new Date()){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
/* 공통 머리말/꼬리말 (공개 화면은 마우스를 올리면 아래로 펼쳐지는 큰 메뉴) */
const MEGA_CSS=`
.mh{position:sticky;top:0;z-index:300;font-family:"Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif;letter-spacing:-.01em}
.mh *{box-sizing:border-box}
.mh-bar{background:rgba(9,10,12,.86);backdrop-filter:saturate(1.4) blur(16px);-webkit-backdrop-filter:saturate(1.4) blur(16px);border-bottom:1px solid rgba(255,255,255,.08);position:relative;z-index:2}
.mh-in{max-width:1280px;margin:0 auto;padding:0 28px;height:72px;display:flex;align-items:center;gap:34px}
.mh-logo img{height:30px;display:block}
.mh-nav{display:flex;gap:4px;flex:1}
.mh-nav>a,.mh-nav>button{font:inherit;font-size:16px;font-weight:700;color:#d7dae0;background:none;border:0;padding:10px 16px;border-radius:12px;cursor:pointer;display:flex;align-items:center;gap:6px;transition:.2s;text-decoration:none}
.mh-nav>button::after{content:"";width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-2px);transition:.25s;opacity:.7}
.mh-nav>a:hover,.mh-nav>button:hover,.mh-nav>.open,.mh-nav>.on{color:#fff;background:rgba(255,255,255,.1)}
.mh-nav>.open::after{transform:rotate(-135deg) translateY(-2px)}
.mh-r{display:flex;gap:10px;align-items:center}
.mh-r a{font-size:15px;font-weight:700;text-decoration:none;color:#d7dae0;padding:10px 14px}
.mh-r a.cta{background:#fff;color:#0b0c0e;border-radius:12px;padding:11px 20px;transition:.2s}.mh-r a.cta:hover{background:#59c7bf}
.mh-panel{position:absolute;left:0;right:0;top:100%;display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.2,.8,.2,1);pointer-events:none;z-index:1}
.mh.open .mh-panel{grid-template-rows:1fr;pointer-events:auto}
.mh-clip{overflow:hidden;min-height:0}
.mh-sheet{background:#fff;border-bottom:1px solid #e5e7eb;box-shadow:0 40px 80px rgba(0,0,0,.28);opacity:0;transform:translateY(-14px);transition:.4s .05s}
.mh.open .mh-sheet{opacity:1;transform:none}
.mh-wrap{max-width:1280px;margin:0 auto;padding:40px 28px 44px;display:none;grid-template-columns:1fr 340px;gap:40px}
.mh-wrap.on{display:grid;animation:mhIn .4s}
@keyframes mhIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.mh-h small{display:block;color:#1b7f79;font-weight:800;letter-spacing:.16em;font-size:12px}
.mh-h b{display:block;font-size:30px;letter-spacing:-.04em;margin-top:6px;color:#0b0c0e;line-height:1.25}
.mh-g{display:grid;grid-template-columns:repeat(2,1fr);gap:6px 28px;margin-top:26px}
.mh-g a{display:flex;gap:16px;padding:16px 14px;border-radius:18px;text-decoration:none;color:#0b0c0e;transition:.2s}
.mh-g a:hover{background:#f3f5f7;transform:translateX(4px)}
.mh-g i{flex:none;width:46px;height:46px;border-radius:14px;background:#e4f1ef;color:#1b7f79;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:800;font-size:15px}
.mh-g b{display:block;font-size:19px;letter-spacing:-.03em}.mh-g span{display:block;font-size:14.5px;color:#6b7280;margin-top:3px;line-height:1.5}
.mh-side{background:linear-gradient(160deg,#eef3f2,#dfe8f2);border-radius:26px;padding:30px;display:flex;flex-direction:column}
.mh-side em{font-style:normal;font-size:46px;font-weight:800;letter-spacing:-.05em;color:#0b0c0e;line-height:1}
.mh-side p{margin:14px 0 24px;color:#4b5563;font-size:15.5px;line-height:1.65}
.mh-side a{margin-top:auto;display:flex;justify-content:center;align-items:center;height:52px;border-radius:14px;background:#0b0c0e;color:#fff;font-weight:700;text-decoration:none}
.mh-bg{position:fixed;inset:0;top:72px;background:rgba(5,6,8,.5);opacity:0;pointer-events:none;transition:.35s;z-index:0}
.mh.open .mh-bg{opacity:1}
.mh-hbg{display:none;margin-left:auto;width:44px;height:44px;background:none;border:0;cursor:pointer;position:relative}
.mh-hbg i,.mh-hbg i::before,.mh-hbg i::after{content:"";position:absolute;left:10px;right:10px;height:2px;background:#fff;transition:.3s}
.mh-hbg i{top:21px}.mh-hbg i::before{left:0;right:0;top:-7px}.mh-hbg i::after{left:0;right:0;top:7px}
.mm{display:none}
@media(max-width:960px){
 .mh-nav,.mh-r,.mh-panel,.mh-bg{display:none}
 .mh-in{height:62px;padding:0 18px}.mh-hbg{display:block}
 .mm{position:fixed;left:0;right:0;top:62px;bottom:0;background:#0b0c0e;color:#fff;padding:8px 22px 40px;overflow:auto;z-index:299;transform:translateY(-8px);opacity:0;pointer-events:none;transition:.3s;display:block}
 .mh.mo .mm{opacity:1;transform:none;pointer-events:auto}
 .mm h5{margin:26px 0 6px;font-size:13px;color:#59c7bf;letter-spacing:.14em}
 .mm a{display:block;padding:14px 2px;font-size:20px;font-weight:700;color:#fff;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.09)}
}
.mf{background:#0b0c0e;color:#9ca3af;padding:70px 0 120px;font-size:14px;line-height:1.85;font-family:"Pretendard Variable",Pretendard,-apple-system,sans-serif}
.mf .in{max-width:1280px;margin:0 auto;padding:0 28px}
.mf img{height:28px;display:block;margin-bottom:18px}
.mf a{color:#e5e7eb;font-weight:600;margin-right:20px;text-decoration:none}.mf a:hover{color:#59c7bf}
`;
const MEGA=[
 {k:"svc",t:"서비스",eye:"SERVICES",h:"병원 마케팅 4가지를 한 팀이 맡습니다",items:[["01","홈페이지 제작","진료과별 페이지·모바일·검색 구조","index.html#svc-home"],["02","영상 제작","기획부터 편집·자막·썸네일까지","index.html#svc-video"],["03","블로그 대행","검색어 조사·원고·점검·발행","index.html#svc-blog"],["04","SNS 대행","인스타그램·스레드 제작과 운영","index.html#svc-sns"]],side:["3,879곳","지역 병원·의원의 검색 노출과 채널 현황을 분석했습니다.","우리 병원 무료 진단 →","diagnose.html"]},
 {k:"pf",t:"포트폴리오",eye:"PORTFOLIO",h:"만들 수 있는 모습을 먼저 보여 드립니다",items:[["10","홈페이지 샘플 10종","진료과별 첫 화면 콘셉트","portfolio.html"],["10","블로그 템플릿 10종","병원 블로그 글 레이아웃 예시","blog-templates.html"]],side:["샘플 보기","샘플은 콘셉트 시안이며 실제 병원 사례가 아닙니다.","홈페이지 샘플 보기 →","portfolio.html"]},
 {k:"why",t:"왜 클릭메디",eye:"WHY CLICKMEDI",h:"숫자로 먼저 확인하고 시작합니다",items:[["↗","왜 지금인가","AI·블로그·인스타 시대의 병원 노출","index.html#why"],["✎","병원 블로그 글 쓰는 법","검색어부터 발행 뒤 확인까지 6단계","index.html#how"],["◎","진행 과정","진단 → 견적 → 검수 후 발행 → 월 보고","index.html#process"],["?","세팅 안내","병원과 저희가 각각 할 일","setup.html"]],side:["무료 진단","병원 이름만 입력하면 지도·블로그 순위와 개선 포인트를 확인합니다.","무료 진단 시작 →","diagnose.html"]}
];
function mega(base,active){
 if(!document.getElementById("mega-css"))document.head.insertAdjacentHTML("beforeend",`<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"><style id="mega-css">${MEGA_CSS}</style>`);
 const L=h=>base+h;
 const panels=MEGA.map(m=>`<div class="mh-wrap" data-m="${m.k}"><div><div class="mh-h"><small>${m.eye}</small><b>${esc(m.h)}</b></div><div class="mh-g">${m.items.map(i=>`<a href="${L(i[3])}"><i>${i[0]}</i><div><b>${esc(i[1])}</b><span>${esc(i[2])}</span></div></a>`).join("")}</div></div><div class="mh-side"><em>${esc(m.side[0])}</em><p>${esc(m.side[1])}</p><a href="${L(m.side[3])}">${esc(m.side[2])}</a></div></div>`).join("");
 const mm=MEGA.map(m=>`<h5>${m.eye}</h5>${m.items.map(i=>`<a href="${L(i[3])}">${esc(i[1])}</a>`).join("")}`).join("")+`<h5>MORE</h5><a href="${L("price.html")}">가격·견적</a><a href="${L("diagnose.html")}">무료 진단</a><a href="${L("index.html#contact")}">상담 신청</a>`;
 document.body.insertAdjacentHTML("afterbegin",`<header class="mh" id="mh"><div class="mh-bar"><div class="mh-in"><a class="mh-logo" href="${L("index.html")}"><img src="${L("assets/img/logo-lockup-dark.svg")}" alt="클릭메디"></a><nav class="mh-nav">${MEGA.map(m=>`<button type="button" data-m="${m.k}">${m.t}</button>`).join("")}<a href="${L("price.html")}" class="${active==="price.html"?"on":""}">가격·견적</a><a href="${L("setup.html")}" class="${active==="setup.html"?"on":""}">세팅 안내</a></nav><div class="mh-r"><a href="${L("diagnose.html")}">무료 진단</a><a class="cta" href="${L("index.html#contact")}">상담 신청</a></div><button class="mh-hbg" aria-label="메뉴"><i></i></button></div></div><div class="mh-panel"><div class="mh-clip"><div class="mh-sheet">${panels}</div></div></div><div class="mh-bg"></div><div class="mm">${mm}</div></header>`);
 const H=document.getElementById("mh"),btns=[...H.querySelectorAll(".mh-nav>button")],ws=[...H.querySelectorAll(".mh-wrap")];let t;
 const show=k=>{clearTimeout(t);btns.forEach(b=>b.classList.toggle("open",b.dataset.m===k));ws.forEach(w=>w.classList.toggle("on",w.dataset.m===k));H.classList.add("open")};
 const hide=()=>{t=setTimeout(()=>{H.classList.remove("open");btns.forEach(b=>b.classList.remove("open"))},180)};
 btns.forEach(b=>{b.addEventListener("mouseenter",()=>show(b.dataset.m));b.addEventListener("click",()=>H.classList.contains("open")&&b.classList.contains("open")?hide():show(b.dataset.m))});
 H.querySelectorAll(".mh-nav>a").forEach(a=>a.addEventListener("mouseenter",hide));
 H.addEventListener("mouseleave",hide);H.querySelector(".mh-panel").addEventListener("mouseenter",()=>clearTimeout(t));
 H.querySelector(".mh-bg").addEventListener("click",hide);
 document.addEventListener("keydown",e=>{if(e.key==="Escape")hide()});
 H.querySelector(".mh-hbg").onclick=()=>H.classList.toggle("mo");
 H.querySelectorAll(".mm a").forEach(a=>a.addEventListener("click",()=>H.classList.remove("mo")));
}
function chrome(mode,active,opt){
 const base=location.pathname.includes("/internal/")?"../":"";
 if(!document.querySelector('link[rel="icon"]'))document.head.insertAdjacentHTML("beforeend",`<link rel="icon" type="image/png" sizes="32x32" href="${base}assets/img/favicon-32.png"><link rel="icon" type="image/png" sizes="48x48" href="${base}assets/img/favicon-48.png"><link rel="apple-touch-icon" href="${base}assets/img/apple-touch-icon.png">`);
 if(mode==="pub"){document.body.classList.add("pub");mega(base,active);
  document.body.insertAdjacentHTML("beforeend",`<footer class="mf"><div class="in"><img src="${base}assets/img/logo-lockup-dark.svg" alt="클릭메디"><div style="margin-bottom:12px"><a href="${base}index.html">서비스</a><a href="${base}homepage.html">홈페이지 제작</a><a href="${base}portfolio.html">홈페이지 샘플</a><a href="${base}blog-templates.html">블로그 템플릿</a><a href="${base}price.html">가격·견적</a><a href="${base}setup.html">세팅 안내</a><a href="${base}diagnose.html">무료 진단</a></div>${(()=>{const c=getCompany();return [c.name,c.operator?"운영 "+c.operator:"",c.ceo?"대표 "+c.ceo:"",c.bizno?"사업자등록번호 "+c.bizno:"",c.email].filter(x=>x&&!/^\[|\[.*\]/.test(x)).map(esc).join(" · ")})()}<br>본 사이트의 순위·점수는 네이버 공개 검색 결과를 자체 수집한 참고 자료이며 외부 기관의 공식 평가가 아닙니다. 의료광고 관련 최종 책임은 광고주(병원)에게 있어, 모든 콘텐츠는 원장님 확인 후 게시합니다.</div></footer>`);
  if(!(opt&&opt.nomotion)){const sc=document.createElement("script");sc.src=base+"assets/motion.js";document.body.appendChild(sc)}
  return}
 const nav=`<a href="admin.html" class="${active==="admin"?"on":""}">관리자</a><a href="field.html" class="${active==="field"?"on":""}">현장 (견적·계약)</a><a href="../index.html">고객용 화면 ↗</a>`;
 document.body.insertAdjacentHTML("afterbegin",`<header class="hd"><div class="wrap"><a class="logo" href="admin.html"><img src="${base}assets/img/logo-lockup-light.svg" alt="${esc(getCompany().name==="[회사명]"?"병원 마케팅 대행":getCompany().name)}" height="34" style="display:block;height:34px;width:auto"><small>내부용</small></a><nav class="nav">${nav}</nav></div></header>`);
}
return {INTRO,ROLES,SEO,HOOKS,hookText,SETUP,getCompany,setCompany,DEFAULT_COMPANY,DRAFT,CATS,ITEMS,TIERS,TERMS,byK,won,man,lineAmt,tierMatch,tierToQ,calc,toast,copy,esc,bizValid,fmtBiz,today,chrome};
})();
