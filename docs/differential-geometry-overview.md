# 미분기하 개관

# 개요

미분기하(differential geometry)는 미적분이 되는 공간 위에서 휘어진 정도를 재는 분야다. 지구 위에 세 도시를 꼭짓점으로 하는 큰 삼각형을 그리면 세 각의 합이 $180^\circ$ 보다 크고, 넘친 양은 삼각형이 덮는 넓이에 비례한다. 각 점에서 휘어진 정도를 수로 정의하고 그것을 넓이에 걸쳐 더하면, 이런 넘침과 곡면의 구멍 수 같은 전체의 모양이 그 합으로 계산된다.

처음 읽는 사람은 [다양체](manifolds.md)에서 시작한다. 위상 불변량 쪽은 [위상수학 개관](topology-overview.md)에 있다.

# 지도

```mermaid
graph TD
  DV["미분"] --> MF["다양체"]
  TP["위상 공간"] --> MF
  AL["곡선의 길이"] --> CV["곡률"]
  IP["내적 공간"] --> CV
  MF --> DF["미분형식"]
  MF --> VB["벡터다발"]
  VB --> TB["접다발"]
  VB --> CN["접속"]
  VB --> PB["주다발"]
  MF --> RM["Riemann 계량"]
  CV --> RM
  DF --> DR["de Rham 코호몰로지"]
  DF --> SY["심플렉틱 다양체"]
  SY --> CT["여접다발"]
  TB --> CT
  CT --> HM["Hamilton 역학"]
  HM --> IS["적분가능계"]
  DR --> HT["Hodge 이론"]
  RM --> HT
  EC["Euler 지표"] --> GB["Gauss–Bonnet 정리"]
  RM --> GB
  GB --> PH["Poincaré–Hopf 정리"]
  GB --> IX["지표 정리"]
  HT --> IX
  HT --> KM["Kähler 다양체"]
  IX --> RR["Riemann–Roch 정리"]
  RM --> H3["쌍곡 3 다양체"]
  LA["Lie 대수"] --> LG["Lie 군"]
  CS2["덮개공간"] --> LG
  LG --> PB
  LG --> CS["Chern–Simons 이론"]
  DR --> CS
  CS --> WZ["Wess–Zumino–Witten 모형"]
```

# 갈래

처음 읽는 사람은 다양체와 미분형식, Lie 군과 다발, 계량과 곡률의 순서로 읽는다. 심플렉틱 기하와 역학은 다발을 읽은 뒤 어디서나 들어갈 수 있고, Hodge 이론과 지표 정리는 계량과 곡률 다음에 오며, 게이지 이론은 주다발과 지표 정리를 모두 쓰므로 마지막이다.

## 다양체와 미분형식

먼저 읽을 것: [미분](derivative.md)(해석 개관), [위상 공간](topology.md)(위상 개관). 시작 문서: [다양체](manifolds.md).

- [다양체](manifolds.md): 국소적으로 유클리드 공간인 위상공간과 매끄러운 구조
- [벡터다발](vector-bundles.md): 점마다 하나씩 둔 벡터 공간, 전이함수와 접속, 곡률
- [접다발](tangent-bundle.md): 접공간을 모은 다발, 좌표변환의 [Jacobi 행렬](jacobian-matrix.md)이 전이함수, 평행화 가능성
- [단위분할](partitions-of-unity.md): 국소에서 정의한 대상을 전역으로 붙이는 매끄러운 무게 함수족
- [Sard 정리](sard-theorem.md): 매끄러운 사상의 임계값 집합이 측도 $0$ 이라는 정리, 정칙값을 일반적 위치로 고르는 근거
  - [횡단성](transversality.md): 교점마다 접공간의 합이 전체를 채우는 조건, 매개변수 횡단성 정리와 교차수
  - [Whitney 매장 정리](whitney-embedding.md): $n$ 차원 다양체가 $\mathbb R^{2n}$ 에 매장된다는 정리, 좌표 사상을 단위분할로 묶는 구성
- [벡터장](vector-fields.md): 접다발의 단면, 흐름과 Lie 괄호, 영점의 지수
  - [Ehresmann 정리](ehresmann-theorem.md): 전사이고 고유한 침몰은 국소 자명 올다발이라는 정리, 올린 벡터장의 흐름으로 만드는 자명화와 모노드로미
- [미분형식](differential-forms.md): 좌표에 의존하지 않는 적분과 외미분
  - [Poincaré 보조정리](poincare-lemma.md): 별 모양 영역의 닫힌 형식이 완전하다는 정리, 선분 적분으로 만드는 원뿔 작용소와 호모토피 공식
- [Lie 미분](lie-derivative.md): 흐름으로 끌어온 텐서장의 미분, Cartan 공식과 불변성 판정
  - [Frobenius 적분가능성 정리](frobenius-integrability-theorem.md): 점마다 지정한 부분공간에 접하는 부분다양체가 있을 조건이 Lie 괄호로 닫히는 것이라는 정리, 1형식으로 쓴 판정과 극대 적분다양체
    - [엽층](foliations.md): 국소적으로 평행한 판으로 나눈 분할, 원환면의 무리수 기울기 엽층, Reeb 성분과 Novikov 정리, Euler 지표 장애
    - [Chow–Rashevskii 정리](chow-rashevskii-theorem.md): 허용된 방향의 Lie 괄호가 모든 방향을 채우면 수평 곡선으로 어느 두 점도 이어진다는 정리, 네 걸음 고리의 변위, 부분 Riemann 거리
- [Morse 이론](morse-theory.md): 매끄러운 함수의 임계점이 주는 세포 구조와 Betti 수의 하한
  - [소멸 사이클](vanishing-cycles.md): 정칙 함수의 임계점에서 줄어드는 호몰로지류, Picard–Lefschetz 공식

## Lie 군과 다발

먼저 읽을 갈래: 다양체와 미분형식. 먼저 읽을 것: [Lie 대수](lie-algebras.md)(대수 개관), [덮개공간](covering-spaces.md), [de Rham 코호몰로지](de-rham-cohomology.md)(위상 개관). 시작 문서: [Lie 군](lie-groups.md).

- [Lie 군](lie-groups.md): 군 구조와 매끄러운 구조를 함께 가진 공간
  - [Heisenberg 군](heisenberg-group.md): 평면 이동에 휩쓴 넓이를 셋째 좌표로 더한 3 차원 멱영 Lie 군, 확대와 Carnot–Carathéodory 거리, 반지름의 4 제곱으로 자라는 공의 부피, 이산 군의 4 차 증가
    - [Carnot 군](carnot-groups.md): 첫 층과 그 괄호로 층을 이룬 Lie 대수를 갖는 군, 층의 차수만큼의 확대, 공과 상자의 비교, 동차 차원, 거의 모든 점에서 존재하는 Pansu 미분
- [등질공간](homogeneous-spaces.md): 군이 추이적으로 작용하는 다양체, 안정자로 적은 잉여류 공간과 불변 텐서장
- [접속](connection.md): 다발 단면을 미분하는 규칙, 평행이동과 비틀림, Levi-Civita 접속의 유일성
- [주다발](principal-bundles.md): 구조군이 섬유에 자유롭게 작용하는 다발, 틀다발과 결합다발, 구조군의 축소와 주접속
- [특성류](characteristic-classes.md): 곡률의 불변 다항식이 주는 코호몰로지류, Chern–Weil 이론
- [스핀 구조](spin-structures.md): 회전군 틀다발의 이중덮개 들어올림, 둘째 [Stiefel–Whitney 류](stiefel-whitney-classes.md)의 소멸과 Dirac 작용소

## 심플렉틱 기하와 역학

먼저 읽을 갈래: Lie 군과 다발. 먼저 읽을 것: [변분법](calculus-of-variations.md)(해석 개관). 시작 문서: [심플렉틱 다양체](symplectic-manifolds.md).

- [심플렉틱 다양체](symplectic-manifolds.md): 닫힌 비퇴화 2 형식, Hamilton 벡터장과 Darboux 정리
  - [접촉 구조](contact-structures.md): θ∧dθ 가 어디서도 0 이 아닌 초평면 분포, 표준형 dz − y dx, Legendre 부분다양체와 Reeb 벡터장
- [여접다발](cotangent-bundle.md): 좌표 없이 정의되는 표준 1 형식과 그 외미분이 주는 심플렉틱 구조, 정준변환
- [Lagrangian 부분다양체](lagrangian-submanifolds.md): 심플렉틱 형식이 소멸하는 절반 차원 부분다양체, 생성함수와 Weinstein 근방 정리
  - [모멘트 사상](moment-map.md): 심플렉틱 작용의 보존량을 Lie 대수 쌍대공간에 모은 사상, Marsden–Weinstein 축소와 모멘트 다면체
- [Hamilton 역학](hamiltonian-mechanics.md): 속도를 운동량으로 바꾼 1차 방정식계, 에너지 보존과 흐름의 심플렉틱 성질
  - [Hamilton–Jacobi 방정식](hamilton-jacobi-equation.md): 생성함수가 만족하는 1차 편미분방정식, Jacobi 정리와 변수분리
  - [심플렉틱 적분기](symplectic-integrators.md): 심플렉틱 2형식을 보존하는 수치 사상, leapfrog 와 수정 Hamiltonian 이 주는 유계 에너지 오차
    - [심플렉틱 Runge–Kutta 방법](symplectic-runge-kutta-methods.md): 계수가 bᵢaᵢⱼ + bⱼaⱼᵢ = bᵢbⱼ 를 만족해 한 걸음 사상이 심플렉틱인 Runge–Kutta 방법, 이차 불변량 보존, 양함수 방법의 불가능성, Gauss 방법
      - [분할 Runge–Kutta 방법](partitioned-runge-kutta-methods.md): 위치와 운동량에 다른 Runge–Kutta 계수를 쓰는 방법, 분할 심플렉틱 조건, Lobatto IIIA–IIIB 쌍과 Störmer–Verlet 방법, 분리 가능한 Hamilton 함수의 양함수 심플렉틱 방법
        - [RATTLE 방법](rattle-method.md): 고정된 거리를 지키는 계를 Störmer–Verlet 걸음과 위치·속도 두 번의 제약 힘 보정으로 푸는 방법, SHAKE 방법, 제약 다양체 위의 심플렉틱성, Lobatto IIIA–IIIB 쌍과 맺는 관계
- [적분가능계](integrable-systems.md): 자유도만큼의 대합적 보존량, Arnold–Liouville 정리와 작용-각 좌표
  - [Birkhoff 정규형](birkhoff-normal-form.md): 교란 Hamilton 함수에서 비공명 모드를 소거하는 정준변환, 소분모와 최적 절단
- [Kolmogorov–Arnold–Moser 정리](kam-theorem.md): 교란에서 살아남는 불변 원환면, Diophantine 조건과 작은 분모
  - [Nekhoroshev 추정](nekhoroshev-estimate.md): 모든 초기조건에서 작용 변수가 지수적으로 긴 시간 동안 머무는 상한, 준볼록 조건과 공명 구역 분해
  - [Chirikov 표준 사상](standard-map.md): 주기적으로 쳐서 돌리는 막대의 넓이 보존 사상, 고정점의 안정성, Moser 비틀림 정리로 남는 회전 불변 곡선과 Poincaré–Birkhoff 섬 사슬, 마지막 곡선의 세기 0.9716 과 4/3 이상에서 곡선이 없다는 Mather 정리
- [Lax 쌍](lax-pairs.md): 흐름을 등스펙트럼 변형으로 적는 두 행렬, Toda 격자와 미분연산자 판본
  - [역산란 변환](inverse-scattering-transform.md): 산란 자료로 옮겨 선형이 되는 Korteweg–de Vries 방정식의 흐름, Gelfand–Levitan–Marchenko 방정식과 고립파

## 계량과 곡률

먼저 읽을 갈래: Lie 군과 다발. 먼저 읽을 것: [내적 공간](inner-product-spaces.md)(선형대수 개관), [곡선의 길이](arc-length.md)(해석 개관), [Soddy 육구](soddy-hexlet.md)(복소해석 개관). 시작 문서: [곡률](curvature.md).

- [곡률](curvature.md): 곡선과 곡면의 휘어짐, Gauss 곡률과 평균 곡률
  - [네 꼭짓점 정리](four-vertex-theorem.md): 단순 닫힌 평면 곡선의 곡률이 극대와 극소를 두 번씩 갖는다는 정리, 볼록 곡선의 적분 증명, 곡률 반지름의 Fourier 계수, 꼭짓점이 둘인 달팽이꼴, 역과 공간 곡선의 판본
  - [곡선의 전곡률](total-curvature-of-curves.md): 진행 방향이 돈 각의 합과 접선 지표의 길이, 닫힌 곡선의 하한 2π 인 Fenchel 정리, 매듭진 곡선의 하한 4π 인 Fáry–Milnor 정리, 교량수
  - [Willmore 에너지](willmore-energy.md): 평균곡률 제곱의 적분, 구면의 최솟값 4π, Möbius 변환에 대한 불변성, 원환면의 2π² 인 Willmore 추측, Li–Yau 부등식
  - [Dupin 사이클라이드](dupin-cyclides.md): 원환면을 구 반전한 곡면, 두 가족의 곡률선이 모두 원이고 곡률구가 곡률선을 따라 일정함, 세 구에 접하는 구들의 포락면, 표준형과 초점 타원과 쌍곡선
    - [Lie 구 기하](lie-sphere-geometry.md): 유향 구를 부호 (n+1,2) 이차형식의 영벡터로 적는 좌표, 접촉이 직교가 되는 것, 반지름을 고르게 바꾸는 평행 변환, Dupin 성질의 불변성과 사이클라이드의 Lie 동치
      - [Laguerre 기하](laguerre-geometry.md): 유향 원과 유향 직선의 유향 접촉, 사이클을 Minkowski 공간의 점으로 적는 모형, 접선 거리, Laguerre 변환과 Minkowski 닮음의 대응, 세 사이클에 접하는 사이클이 많아야 둘인 것
      - [등매개 초곡면](isoparametric-hypersurfaces.md): 주곡률이 모두 상수인 초곡면, 등위면이 평행한 함수, Cartan 항등식과 Euclid 공간의 분류, 서로 다른 주곡률 개수를 1, 2, 3, 4, 6 으로 제한하는 Münzner 정리
- [극소곡면](minimal-surfaces.md): 평균곡률이 0 인 곡면, 넓이의 일차 변분과 현수면, Bernstein 정리와 Plateau 문제
  - [평균곡률 흐름](mean-curvature-flow.md): 넓이를 가장 빨리 줄이는 방향으로 곡면을 움직이는 비선형 [열방정식](heat-equation.md), 볼록 곡면의 수축과 목의 특이점
- [Weierstrass–Enneper 표현](weierstrass-enneper.md): 등온 좌표의 극소곡면을 정칙함수와 유리형함수 쌍으로 적는 공식, 전곡률과 법벡터가 피하는 점
  - [Scherk 곡면](scherk-surface.md): 변수분리로 얻은 이중 주기 극소곡면, 정사각형 위의 무한 경계값과 법벡터가 피하는 네 점
- [Riemann 계량](riemannian-metrics.md): 접공간의 내적, Levi-Civita 접속, 측지선 방정식
  - [대칭공간](symmetric-spaces.md): 점마다 측지선을 뒤집는 등거리변환을 갖는 다양체, Cartan 분해와 세 유형의 분류
  - [쌍곡평면](hyperbolic-plane.md): 높이로 나눈 길이를 쓰는 상반평면, 실수축에 직각인 반원 측지선, 실계수 Möbius 변환의 등거리변환군, 거리 공식과 삼각형 넓이 π−(α+β+γ)
    - [Fuchs 군](fuchsian-groups.md): 쌍곡평면의 등거리변환의 이산 부분군, 고유 불연속 작용과 기본 영역, 유한 위수의 타원형 원소, 종수와 고정점과 첨점으로 쓴 공부피 공식, 최소 공부피 π/21
      - [Poincaré 다각형 정리](poincare-polygon-theorem.md): 변 짝짓기와 꼭짓점 순환의 각 합 2π/m 조건으로 생성된 군이 Fuchs 군이고 다각형이 기본 영역이 되는 판정, 짝짓기 관계와 순환 관계로 쓴 표시, 모듈러 군의 표시와 종수 2 팔각형
        - [Dirichlet 영역](dirichlet-domains.md): 궤도의 한 점에 가장 가까운 곳을 모은 볼록 기본 다각형, 수직이등분선 반평면의 교집합, 변 짝짓기가 군을 생성함, 공부피 유한이면 변이 유한 개, 등거리원으로 만든 Ford 영역
  - [쌍곡 3 다양체](hyperbolic-3-manifolds.md): 3 차원에서 쌍곡 계량이 위상으로 결정된다
    - [Bianchi 군](bianchi-groups.md): 허수이차체 정수 성분의 PSL₂ 가 쌍곡 3 공간에 작용하는 이산군, Picard 군의 기본 다면체와 Poincaré 다면체 정리, cusp 개수가 류수라는 것과 Humbert 부피 공식
  - [양의 질량 정리](positive-mass-theorem.md): 스칼라 곡률이 음이 아닌 점근적으로 평탄한 3 다양체의 무한원 질량은 음이 아니다, 극소곡면 증명과 스피너 증명
  - [Yamabe 문제](yamabe-problem.md): 등각류 안에서 스칼라 곡률이 상수인 계량의 존재, 임계 Sobolev 지수와 Aubin 판정
  - [Nash 매장 정리](nash-embedding-theorem.md): 모든 Riemann 다양체가 유클리드 공간에 길이를 지키며 놓인다는 정리, 매끄러운 경우의 차원과 C¹ 경우의 Nash–Kuiper 정리
    - [h 원리](h-principle.md): 도함수를 자유로운 변수로 둔 형식적 해가 실제 해로 변형된다는 성질, Smale–Hirsch 정리와 구면 뒤집기, 넉넉한 관계의 볼록 적분
- [Laplace–Beltrami 연산자](laplace-beltrami-operator.md): 계량으로 정의한 기울기의 발산, 콤팩트 다양체의 스펙트럼과 Lichnerowicz·Cheeger 하한, 스펙트럼이 정하는 것
  - [Weyl 법칙](weyl-law.md): 고윳값이 λ 이하인 것의 개수가 부피와 차원으로 정해지는 점근식, 정육면체의 격자점 계산과 Dirichlet–Neumann 괄호 매김, 열 대각합
    - [양자 혼돈](quantum-chaos.md): 측지선 흐름이 혼돈적일 때 Laplace 고윳값의 간격 통계와 고유함수의 분포, Shnirelman 정리
    - [Courant 마디 영역 정리](courant-nodal-domain-theorem.md): k 번째 Dirichlet 고유함수의 마디 영역은 k 개 이하다, 유일 연속 정리를 쓴 증명과 Weyl 법칙과 Faber–Krahn 부등식에서 나오는 Pleijel 정리
      - [Bogomolny–Schmit 추측](bogomolny-schmit-conjecture.md): 혼돈적인 영역의 고유함수가 갖는 마디 영역의 개수를 임계 결합 침투의 클러스터 개수로 예측한 값 (3√3−5)/π 와 Nazarov–Sodin 정리
    - [Pólya 추측](polya-conjecture.md): Dirichlet 고윳값 개수가 Weyl 주항 이하라는 진술, 평면을 덮는 영역과 공에서 성립한다는 증명, Li–Yau 부등식
  - [열핵 전개](heat-kernel-asymptotics.md): 짧은 시간에서 열핵을 시간의 거듭제곱으로 전개한 식, 곡률로 정해지는 계수와 곡면의 [Euler 지표](euler-characteristic.md), Varadhan 공식
    - [제타 정규화 행렬식](zeta-regularized-determinant.md)
    - [등스펙트럼 다양체](isospectral-manifolds.md): 고윳값이 중복도까지 같고 등거리가 아닌 다양체, Milnor 의 16 차원 평탄 원환면과 Sunada 의 Gassmann 삼중쌍, 평면의 등스펙트럼 다각형: 고윳값 zeta 함수의 원점 도함수로 정한 Laplace 작용소의 행렬식, 열핵 전개와 해석적 비틀림
  - [Cheeger 부등식](cheeger-inequality.md): 첫 고윳값이 Cheeger 상수의 제곱의 1/4 이상이다, 여면적공식을 쓴 증명과 곡률 하한 아래의 Buser 역부등식
- [Killing 벡터장](killing-vector-fields.md): 계량을 보존하는 흐름, 측지선을 따르는 보존량과 차원 상한
  - [등거리변환군](isometry-groups.md): 계량을 보존하는 미분동형의 Lie 군, 한 점의 값과 미분으로 정해지는 원소와 차원 상한
- [측지선](geodesics.md): 가속도의 접성분이 0 인 곡선, 지수사상과 Hopf–Rinow 정리, 켤레점
  - [Jacobi 장](jacobi-fields.md): 측지선의 변분을 미분한 벡터장과 Jacobi 방정식, 켤레점과 지수사상의 특이점, 지표 형식과 Morse 지표 정리
    - [측지선의 비교정리](geodesic-comparison-theorems.md): 곡률의 상한과 하한으로 Jacobi 장을 상수곡률 모형과 견준다, Rauch 와 Cartan–Hadamard 와 Bonnet–Myers
      - [Synge 정리](synge-theorem.md): 양의 단면곡률을 갖는 짝수 차원 콤팩트 가향 다양체는 단순연결, 홀수 차원은 가향, 닫힌 측지선의 홀로노미와 2차 변분, 실사영공간과 원환면의 예
      - [Toponogov 비교 정리](toponogov-theorem.md): 단면곡률의 하한이 측지선 삼각형의 각과 경첩의 거리를 상수곡률 모형과 견주게 한다, 지름 구면 정리와 비콤팩트 다양체 구조론의 도구
        - [CAT(0) 공간](cat0-spaces.md): 삼각형이 평면 비교 삼각형보다 홀쭉한 거리 공간, 측지선의 유일성과 Bruhat–Tits 고정점 정리, 나무와 곡률이 0 이하인 다양체의 예
        - [Alexandrov 공간](alexandrov-spaces.md): 삼각형이 비교 삼각형보다 뚱뚱한 거리 공간으로 정의한 곡률 하한, 볼록 다면체 겉면의 예, 극한에 대한 닫힘과 Perelman 안정성 정리
        - [영혼 정리](soul-theorem.md): 곡률이 0 이상인 완비 비콤팩트 다양체가 콤팩트한 영혼의 법다발과 미분동형이라는 정리, 원기둥과 [Möbius 띠](mobius-strip.md)와 포물면, Perelman 의 정리
  - [공간형](space-forms.md): 단면곡률이 상수인 완비 다양체, 세 모형 공간의 이산 등거리변환군에 의한 몫과 Bieberbach 정리
    - [Bieberbach 정리](bieberbach-theorems.md): 결정군의 평행이동 격자와 유한 점군, 차원마다 유한 개인 결정군과 콤팩트 평탄 다양체의 분류
- [Gauss–Bonnet 정리](gauss-bonnet.md): 곡률 적분이 Euler 지표를 준다
  - [Poincaré–Hopf 정리](poincare-hopf.md): 벡터장의 특이점 지수의 합도 Euler 지표다
- [Ricci 흐름](ricci-flow.md): 계량을 Ricci 곡률로 변형하는 열방정식 꼴 흐름, 특이점과 수술
  - [Ricci 솔리톤](ricci-solitons.md): 확대에 변하지 않는 자기상사해, 특이점의 모형

## Hodge 이론과 지표 정리

먼저 읽을 갈래: 계량과 곡률. 시작 문서: [Hodge 이론](hodge-theory.md).

- [Hodge 이론](hodge-theory.md): 코호몰로지류마다 조화형식 대표원이 하나
- [Kähler 다양체](kahler-manifolds.md): 복소구조와 계량이 양립할 때의 분해
  - [Calabi 추측](calabi-conjecture.md): 첫 Chern 류의 대표 형식을 Ricci 형식으로 갖는 Kähler 계량의 존재와 유일성, Kähler 퍼텐셜의 행렬식 방정식과 연속법
    - [Kähler–Einstein 계량](kahler-einstein-metrics.md): Ricci 형식이 Kähler 형식의 상수배인 계량, c₁ 의 부호, c₁ 이 음일 때의 존재와 Fano 다양체의 Futaki 불변량과 K-안정성
      - [Kähler–Ricci 흐름](kahler-ricci-flow.md): Kähler 계량을 Ricci 형식만큼 깎는 흐름, 류가 c₁ 방향으로 움직이는 직선과 최대 존재 시간, c₁ 이 음이거나 0 일 때의 수렴과 Fano 다양체의 Perelman 추정
        - [Kähler–Ricci 솔리톤](kahler-ricci-solitons.md): Ricci 형식과 Kähler 형식의 차이가 정칙 벡터장의 Lie 미분인 계량, 고친 Futaki 불변량과 Tian–Zhu 유일성, 원환 Fano 다양체의 존재, 흐름의 수렴
      - [Miyaoka–Yau 부등식](miyaoka-yau-inequality.md): c₁ 이 음인 복소 곡면의 Chern 수가 c₁² ≤ 3c₂ 를 만족하고 등호는 공의 몫뿐이라는 정리, Kähler–Einstein 계량의 곡률 적분으로 보인 증명
      - [극값 Kähler 계량](extremal-kahler-metrics.md): 한 Kähler 류 안에서 스칼라 곡률의 제곱 적분을 가장 작게 하는 계량, 정칙인 곡률 기울기, cscK 계량과 Cauchy–Schwarz 하한, Futaki 불변량과 Matsushima–Lichnerowicz 정리, 한 점에서 부풀린 사영평면의 Calabi 계량, 유일성
  - [K3 곡면](k3-surfaces.md): 어디서도 0 이 아닌 정칙 2 형식을 갖고 정칙 1 형식이 없는 콤팩트 복소곡면, 사차곡면의 19 개 매개변수, Euler 표수 24 와 b₂ = 22, 짝수 단모듈러 K3 격자, 주기와 전역 Torelli 정리, Picard 수. 위상 개관의 교차형식을 먼저 읽는다
    - [Enriques 곡면](enriques-surfaces.md): 정칙 1, 2 형식이 없고 표준다발의 제곱만 자명한 곡면, 고정점 없는 대합으로 나눈 K3 곡면의 몫, 기본군 Z/2, Euler 표수 12, 격자 U ⊕ E₈(−1), Castelnuovo 판정법으로 유리곡면과 가르기
- [지표 정리](index-theorem.md): 타원작용소의 해석적 지표가 위상적 지표와 같다
  - [Riemann–Roch 정리](riemann-roch.md): 곡선 위 선다발의 단면 차원을 세는 공식
- [K-안정성](k-stability.md): Fano 다양체의 시험 배치마다 매겨지는 Donaldson–Futaki 불변량의 부호, 토릭 Fano 다양체의 무게중심 판정, Chen–Donaldson–Sun 정리, Fujita–Li 값매김 판정법과 한 점에서 부풀린 사영평면의 β = −4/3, K-모듈라이. 대수 개관의 Fano 다양체를 먼저 읽는다
  - [Tian α 불변량](tian-alpha-invariant.md): 반표준 인자의 로그 정준 문턱의 하한, 사영직선의 1/2 와 사영평면의 1/3, α > n/(n+1) 이면 Kähler–Einstein 계량이 있다는 Tian 의 판정, Eckardt 점으로 갈리는 삼차곡면의 2/3 과 3/4, 평균 중복도로 정한 δ 불변량과 Blum–Jonsson 부등식
- [Dirac 작용소](dirac-operator.md): 스피너 다발의 공변미분에 Clifford 곱을 합성한 1 계 작용소, Weitzenböck 공식과 소멸 정리

## 게이지 이론

먼저 읽을 갈래: Hodge 이론과 지표 정리. 시작 문서: [Yang–Mills 이론](yang-mills-theory.md).

- [Yang–Mills 이론](yang-mills-theory.md): 곡률의 $L^2$ 노름 범함수, 4 차원의 순간자와 Donaldson 의 대각화 정리
  - [Donaldson 불변량](donaldson-invariants.md): 순간자 모듈라이의 교차수, 대각화 정리와 소실 정리
- [Seiberg–Witten 이론](seiberg-witten-theory.md): 4 차원 다양체의 $\mathrm{spin}^c$ 구조마다 꼬인 Dirac 방정식과 곡률 방정식을 묶은 모듈라이 공간의 불변량
- [Chern–Simons 이론](chern-simons.md): 3 차원 다양체 위의 위상적 게이지 이론
  - [Wess–Zumino–Witten 모형](wess-zumino-witten.md): 경계의 공형장론과 맺는 대응

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [다양체](manifolds.md)
- [곡률](curvature.md)
- [Lie 군](lie-groups.md)

#differential_geometry #topology #overview
