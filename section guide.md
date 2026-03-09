Zellerfeld Clone - Asset Mapping \& Implementation Guide



본 문서는 로컬 폴더(images/, video/)에 생성된 에셋들을 Zellerfeld 클론 웹사이트의 각 섹션에 어떻게 배치하고 구현해야 하는지 안내하는 맵핑 가이드입니다.



2\. Global Components (글로벌 컴포넌트)



Header Mega Menu (우측 배너 영역)



타겟 파일: images/Header Mega Menu (우측 배너용 이미지).png



적용 방식: Shop 버튼을 눌렀을 때 전체 화면을 덮는 Mega Menu의 우측 하이라이트 영역에 <img src="..." class="object-cover w-full h-full"> 형태로 삽입합니다.



3\. Main Page Sections (메인 페이지 섹션)



Section 1: Hero Carousel (메인 배너 슬라이더)



타겟 파일:



video/Hero Section (hero 섹션 비디오배경 1).mp4



video/Hero Section (hero 섹션 비디오배경 2).mp4



적용 방식: 슬라이더의 각 슬라이드 배경으로 비디오 태그를 사용합니다. 브라우저 정책상 자동 재생을 위해 반드시 아래 속성을 포함해야 합니다.



<video autoplay loop muted playsinline class="absolute inset-0 w-full h-full object-cover">

&nbsp; <source src="video/Hero Section (hero 섹션 비디오배경 1).mp4" type="video/mp4" />

</video>





Section 2 \& Section 4: Top 10 / Featured New Releases (상품 슬라이더)



타겟 파일:



images/Product Image Cards image 1.png



images/Product Image Cards 2.png ~ images/Product Image Cards 10.png



적용 방식: 배경이 제거된(누끼) 신발 이미지들입니다. 카드 컴포넌트 중앙에 배치하며, <img src="..." class="object-contain w-full h-auto drop-shadow-lg"> 등을 적용해 입체감을 줍니다.



Section 5: Value Proposition (특장점 소개)



타겟 파일: images/Value Proposition.png



적용 방식: 좌우 50:50 분할 레이아웃 중 좌측 영역을 꽉 채우는 배경 이미지로 사용합니다. <div style="background-image: url('images/Value Proposition.png');" class="bg-cover bg-center"> 형태로 텍스처를 살려 배치합니다.



Section 8: Zellerfeld in the wild (라이프스타일 갤러리)



타겟 파일:



images/Zellerfeld in the wild Image 1.png



images/Zellerfeld in the wild Image 2.png



images/Zellerfeld in the wild Image 3.png



적용 방식: 3개의 이미지를 불규칙한 Masonry Grid 또는 Flexbox 레이아웃을 사용해 나열합니다. 이미지 비율이 깨지지 않도록 object-cover와 border-radius (예: rounded-2xl)를 적용합니다.



Section 10: Community CTA (크리에이터 모집)



타겟 파일:



images/Community CTA (Section 10 크리에이터 메인 이미지).png



(또는 images/Community CTA.png)



적용 방식: 해당 섹션 전체를 덮는 커다란 배경 이미지입니다. 이 이미지 위에 "Be a part of the footwear revolution" 타이틀과 버튼이 올라가야 하므로, 텍스트 가독성을 위해 CSS로 어두운 오버레이(bg-black/40 등)를 이미지 위에 덧씌워주는 것이 좋습니다.



Section 11: Selected Creators (크리에이터 프로필)



타겟 파일: images/Selected Creators (크리에이터 프로필 사진 4종).png



적용 방식: 파일 하나에 4명의 사진이 뭉쳐져 있다면, CSS background-position (스프라이트 기법)을 사용해 잘라서 쓰거나, 이미지 에디터로 4등분하여 각각의 크리에이터 카드 상단 프로필 이미지(object-cover aspect-square)로 삽입합니다.



Section 12: Testimonials (리뷰 섹션 - 3D Coverflow)



타겟 파일: images/Testimonials (리뷰 섹션 배경 이미지).png



적용 방식: 3D 슬라이더의 각 리뷰 카드(Card)의 백그라운드 텍스처로 사용합니다. 카드의 최상위 div에 background-image로 지정하고, 그 안에 하얀색 리뷰 텍스트 박스(bg-white p-6)를 정중앙에 띄우는 형태로 구현해야 3D 원근감 효과가 극대화됩니다.



(참고: Everyday\_Practical\_Purpose\_version\_1.png 등 나머지 미지정 생성 이미지들은 Section 6 카테고리 썸네일이나 빈 곳에 유동적으로 활용하면 됩니다.)
(참고2 : 이 .md 파일은 각 섹션의 단순한 가이드 지침 정도 입니다 현재 웹사이트 의 섹션 및 컴포넌트 구조 가 이 가이드와 다르다면 능동적으로 스스로 생각하여 알맞게 설정하세요 ) 

