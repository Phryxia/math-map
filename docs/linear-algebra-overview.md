# 선형대수 개관

# 개요

선형대수(linear algebra)는 더하기와 상수배만으로 적히는 관계를 다루는 분야다. 미지수가 셋인 일차방정식 세 개를 동시에 푸는 문제, 평면의 도형을 돌리거나 한 방향으로 늘리는 변환이 이 꼴이다. 이런 문제는 수를 직사각형으로 늘어놓은 [행렬](matrices.md) 하나로 적히고, 그 행렬을 더 단순한 꼴로 바꾸면 풀린다.

처음 읽는 사람은 [벡터 공간](vector-spaces.md)에서 시작한다.

# 지도

```mermaid
graph TD
  VS["벡터 공간"] --> LM["선형사상"] --> MX["행렬"] --> DT["행렬식"] --> EV["고윳값"]
  VS --> IP["내적 공간"] --> ST["스펙트럼 정리"] --> SVD["특이값 분해"] --> PCA["주성분 분석"]
  EV --> MP["최소다항식"] --> JC["Jordan 표준형"]
  EV --> ST
  LM --> GL["그래프 Laplacian"] --> EX["Expander 그래프"]
  EV --> EX
  EV --> WS["Wigner 반원법칙"] --> TW["Tracy–Widom 분포"]
  IP --> HS["Hilbert 공간"] --> BO["유계 작용소"] --> FO["Fredholm 작용소"]
  DT --> LT["격자"]
  IP --> LT
  LM --> TP["텐서곱"]
  LM --> LA["Lie 대수"] --> RS["근계"]
  EV --> GR["군의 표현"]
```

# 갈래

처음 읽는 사람은 공간과 사상, 고윳값과 스펙트럼의 순서로 읽는다. 그 뒤는 관심사에 따라 고른다. 무한차원 작용소와 표현론은 두 기초 갈래만 있으면 읽히고, 수치 선형대수와 통계와 데이터는 무한차원 작용소의 완비성 논의를 쓴다. 그래프의 스펙트럼, 랜덤 행렬, 격자와 부호는 서로 독립이며 각각 그래프, 확률, 정수론의 문서를 하나씩 더 요구한다.

## 공간과 사상

먼저 읽을 것: [함수](functions.md). 시작 문서: [벡터 공간](vector-spaces.md).

- [벡터 공간](vector-spaces.md): 덧셈과 스칼라배가 따르는 공리, 기저와 차원
- [선형사상](linear-maps.md): 두 연산을 보존하는 함수와 그 행렬 표현
  - [쌍대 공간](dual-space.md): 벡터에 스칼라를 대응시키는 범함수 전체와 전치
  - [텐서곱](tensor-products.md): 다중선형 사상을 선형사상으로 바꾸는 공간
- [행렬](matrices.md): 합성을 계산하는 행렬 곱, 역행렬, 전치와 대각합, 비가환 환 $M_n(F)$
- [Gauss 소거법](gaussian-elimination.md): 식의 상수배를 빼서 미지수를 없애는 절차, 행 사다리꼴과 계수, 해집합의 구조
  - [Lights Out](lights-out.md): 칸을 누르면 그 칸과 이웃의 불이 뒤바뀌는 퍼즐, 원소가 0 과 1 인 체 위의 연립방정식 Ax = b, 5×5 판의 계수 23 과 조용한 누름 둘, 끌 수 있는 배치는 네 개에 하나, 불 쫓기. 유한체(추상대수 개관)를 먼저 읽는다
- [외대수](exterior-algebra.md): 반대칭 곱, 좌표를 쓰지 않는 행렬식의 정의

## 고윳값과 스펙트럼

먼저 읽을 것: [그래프](graphs.md)(그래프 개관), [완비성](completeness.md)(해석학 개관). 먼저 읽을 갈래: 공간과 사상. 시작 문서: [행렬식](determinants.md).

- [행렬식](determinants.md): 열에 다중선형이고 교대적인 유일한 함수, 부피 배율과 가역성 판정
  - [Cauchy–Binet 공식](cauchy-binet-formula.md): 직사각행렬 곱의 행렬식을 소행렬식 곱의 합으로 쓰는 공식, Gram 행렬식과 Lagrange 항등식
  - [Vandermonde 행렬](vandermonde-matrices.md): 수들의 거듭제곱을 행마다 늘어놓은 행렬, 행렬식이 차의 곱이라는 공식과 열 연산 증명, 다항식 보간의 유일성, 교대다항식, 1 의 거듭제곱근을 마디로 둔 유니터리성과 실수 마디점의 조건수
    - [완전 음 아닌 행렬](totally-nonnegative-matrices.md): 소행렬식이 모두 0 이상인 행렬, 평면 그래프의 경로 행렬과 기본 이중대각 행렬의 곱으로 쓰는 Loewner–Whitney 정리, n² 개 소행렬식의 판정, 서로 다른 양의 고윳값과 부호 변화의 Gantmacher–Krein 정리, 변동 감소. 조합론 개관의 Lindström–Gessel–Viennot 보조정리를 먼저 읽는다
  - [Cauchy 행렬](cauchy-matrices.md): 성분이 1/(xᵢ−yⱼ) 인 행렬, 극을 정한 분수식의 보간, 차의 곱으로 적히는 Cauchy 행렬식과 역행렬, 계수 1 의 변위 구조와 O(n²) 풀이, 1/(xᵢ+xⱼ) 의 양의 정부호성, 최대 거리 분리 부호. 추상대수 개관의 부분분수 분해를 먼저 읽는다
  - [원뿔곡선](conic-sections.md): 원뿔의 단면인 타원, 포물선, 쌍곡선, 초점과 준선, 판별식 b²−4ac 와 축 회전에 의한 분류, 사영평면에서 셋이 동치임
    - [Dandelin 구](dandelin-spheres.md): 원뿔과 자르는 평면에 함께 접하는 구, 접점이 초점이고 접선의 길이가 같아 두 초점까지의 거리의 합이 일정함, 접원의 평면이 주는 준선과 이심률 sin β / cos α
- [고윳값](eigenvalues.md): 방향을 바꾸지 않는 벡터와 그 배율, 대각화 가능성
  - [최소다항식](minimal-polynomial.md): 선형사상을 소멸시키는 최소 차수 다항식, 중근 없음과 대각화의 동치
    - [Jordan 표준형](jordan-canonical-form.md): 대각화되지 않는 행렬의 유사 불변량
      - [Jordan–Chevalley 분해](jordan-chevalley-decomposition.md): 선형사상을 교환하는 반단순 부분과 멱영 부분의 합으로 쓰는 분해, 두 부분이 원래 사상의 다항식이라는 존재 증명, 딸림사상의 분해와 곱셈꼴
    - [유리 표준형](rational-canonical-form.md): 고윳값이 체 밖에 있을 때 쓰는 유사 불변량
    - [가제어성](controllability.md): 입력으로 선형계의 상태를 어디로든 옮길 수 있는 성질, Kalman 계수 조건과 Hautus 판정, 가관측성과 이루는 쌍대성, 극배치
      - [Luenberger 관측기](luenberger-observer.md): 출력과 모형 출력의 차이로 고쳐 가며 재지 않는 상태를 추정하는 장치, 오차가 따르는 A−LC, 쌍대성으로 얻는 관측기 고윳값 배치, 데드비트 관측기, 검출 가능성, 분리 원리
      - [최소 실현](minimal-realization.md): 임펄스 응답을 내는 상태공간 모형 가운데 상태가 가장 적은 것, 가제어이고 가관측인 것과 동치임, [Hankel 행렬](hankel-matrices.md)의 계수와 Ho–Kalman 알고리즘, 닮음 변환에 의한 유일성, Kalman 분해, 극과 영점의 소거
      - [되먹임 선형화](feedback-linearization.md): 비선형 항을 입력으로 지워 닫힌 계를 선형계로 만드는 설계, 진자의 중력 항 지우기, Lie 미분과 상대 차수, 입출력 선형화와 영 동역학, 정규형, 최소 위상과 국소 안정화, Lie 괄호로 쓴 상태 선형화 조건
        - [미분 평탄성](differential-flatness.md): 상태와 입력이 한 출력과 그 도함수로 적히는 성질, 진자를 1 초에 옮기는 삼차식 궤적과 입력, 궤적 계획, 입력 하나일 때 되먹임 선형화와 동치임, 바퀴 달린 수레의 평탄 출력
  - [Perron–Frobenius 정리](perron-frobenius.md): 음이 아닌 행렬의 최대 고윳값이 단순하고 고유벡터가 양이라는 정리
    - [Leslie 행렬](leslie-matrices.md): 나이대별 개체 수를 옮기는 행렬, Perron 근으로 정해지는 장기 성장률과 안정 나이 분포, Euler–Lotka 방정식
  - [거듭제곱법](power-iteration.md): 행렬을 거듭 곱해 절댓값이 가장 큰 고윳값의 고유벡터로 가는 반복, 고윳값 비의 수렴률, 이동 역반복과 부분공간 반복
  - [Gershgorin 원판 정리](gershgorin-circle-theorem.md): 고윳값이 대각성분 중심, 비대각 절댓값 합 반지름의 원판들 안에 있다는 정리, Levy–Desplanques 정리와 성분별 개수, 대각 닮음
- [내적 공간](inner-product-spaces.md): 길이와 각도를 정하는 양의 정부호 쌍선형 형식
  - [Cauchy–Schwarz 부등식](cauchy-schwarz.md): 내적의 절댓값이 노름의 곱을 넘지 않는다는 부등식, 각의 정의와 삼각부등식의 근거
- [Gram 행렬](gram-matrix.md): 벡터들의 내적을 늘어놓은 행렬, 양의 반정부호성과 일차독립 판정, 행렬식이 평행체 부피의 제곱이라는 것과 Hadamard 부등식
- [벡터곱](cross-product.md): 3 차원 벡터 둘에 수직이고 길이가 평행사변형의 넓이인 벡터, Lagrange 항등식과 오른손 방향, 스칼라 삼중곱과 부피, Jacobi 항등식과 so(3)
- [직교행렬](orthogonal-matrices.md): 전치가 역행렬인 행렬, 내적과 길이의 보존, 행렬식 ±1, 평면의 회전과 반사, 공간 회전의 축, 유니터리 행렬
  - [Euler 회전 정리](euler-rotation-theorem.md): 공간의 회전이 한 축 둘레의 회전이라는 정리, 대각합으로 구하는 각, Rodrigues 공식, 합성의 비가환성, 사원수 표현
  - [Euler 각](euler-angles.md): 회전을 좌표축 둘레의 회전 세 번으로 쓰는 세 각, 행렬 성분으로 구하는 식, 가운데 각이 ±90° 인 짐벌 잠김, 특이점 없는 세 각이 없다는 Stuelpnagel 의 결과
  - [구면 선형 보간](slerp.md): 두 회전 사이를 일정한 각속도로 도는 중간 회전, 단위 사원수 사이 큰원 호의 보간 공식, 정규화 선형 보간과 비교, 회전군의 측지선
- [스펙트럼 정리](spectral-theorem.md): 자기수반 연산자가 정규직교 고유기저를 갖는다는 정리
  - [유한 프레임](finite-frames.md): 기저보다 많을 수 있는 생성 벡터족, 프레임 한계와 프레임 연산자, 표준 쌍대 프레임의 재구성 공식, Naimark 정리, 프레임 퍼텐셜의 하한 N²/d
  - [Kantorovich 부등식](kantorovich-inequality.md): 양의 정부호 행렬과 그 역행렬로 잰 두 이차형식의 곱이 (M+m)²/(4Mm) 배 이하라는 부등식, 고윳값 1 과 3 의 골짜기에서 걸음마다 1/4 배가 되는 최급강하법, 두 끝 고유벡터를 반씩 섞은 등호, 최급강하법의 수렴률 ((κ−1)/(κ+1))², 최소제곱의 효율. 해석 개관의 산술-기하 평균 부등식을 먼저 읽는다
- [Rayleigh 몫](rayleigh-quotient.md): 이차형식을 벡터 길이의 제곱으로 나눈 값. 극값이 고윳값이고 Courant–Fischer 정리가 중간 고윳값을 준다
  - [Cauchy 끼움 정리](cauchy-interlacing.md): 주부분행렬의 고윳값이 원래 고윳값 사이에 하나씩 놓인다는 정리, Poincaré 분리 정리와 역의 성립, 독립집합의 고윳값 상한
    - [끼움 족](interlacing-families.md): 평균 다항식의 가장 큰 근으로 어느 한 다항식의 가장 큰 근을 누르는 다항식 모임, 공통 끼움과 실근 볼록결합의 동치, Ramanujan 그래프와 Kadison–Singer 문제
      - [실안정 다항식](real-stable-polynomials.md): 위 반평면의 점에서 0 이 되지 않는 다변수 실계수 다항식, 양의 준정부호 행렬의 행렬식, 미분과 실수 대입으로 유지되는 실안정성, 혼합 특성다항식의 실근과 Kadison–Singer 문제, [강한 Rayleigh 측도](strongly-rayleigh-measures.md)
  - [Weyl 고윳값 부등식](weyl-eigenvalue-inequality.md): 대칭 섭동에서 각 고윳값의 이동이 섭동의 고윳값 범위 안에 있다는 부등식, 계수 1 섭동의 엇갈림, Hoffman–Wielandt 부등식, 특이값의 꼴
    - [Davis–Kahan sin θ 정리](davis-kahan-theorem.md): 섭동이 고유벡터를 돌리는 각의 사인이 섭동의 크기를 고윳값 간격으로 나눈 값 이하라는 정리, 주각과 부분공간의 꼴, 간격의 필요성, 특이벡터의 Wedin 정리
- [특이값 분해](singular-value-decomposition.md): 직사각행렬을 회전, 축별 확대, 회전의 합성으로 쪼개는 분해
  - [Moore–Penrose 의사역행렬](moore-penrose-pseudoinverse.md): 네 Penrose 조건으로 정한 일반 행렬의 역, 유일성, 열공간과 행공간 위로 내리는 정사영, 최소제곱 최소노름해, 계수가 바뀌는 점의 불연속
  - [Bourgain–Tzafriri 제한 가역성 정리](restricted-invertibility.md): 길이 1 인 열에서 n/‖A‖² 에 비례하는 개수를 골라 가장 작은 특이값을 아래로 유계로 두는 정리, Spielman–Srivastava 의 퍼텐셜 증명
  - [열 부분집합 선택](column-subset-selection.md): 열 k 개로 나머지 열을 근사하는 문제, 체적 표본추출의 기대 오차가 최적 저계수 오차의 k+1 배 이하
  - [극분해](polar-decomposition.md): 정사각행렬을 유니터리 인수와 양의 준정부호 인수의 곱으로 나누는 분해, 특이값 분해로 얻는 존재와 유일성, 가장 가까운 유니터리 행렬, (X+X⁻*)/2 의 Newton 반복
    - [직교 Procrustes 문제](orthogonal-procrustes.md): 점 배치 하나를 돌려 다른 배치에 가장 가깝게 겹치는 직교행렬, CBᵀ 의 극분해 해, 행렬식 보정으로 회전만 허용하는 Kabsch 알고리즘, 무게중심 맞추기
      - [Wahba 문제](wahba-problem.md): 측정 방향과 기준 방향을 가중 최소제곱으로 맞추는 회전, 단위 사원수의 이차형식으로 바꾼 4×4 Davenport 행렬의 최대 고유벡터, QUEST 와 위성 자세 결정
    - [QDWH 반복](qdwh-iteration.md): 가장 작은 특이값의 하한에 맞춘 가중 Halley 유리함수로 극분해의 유니터리 인수를 구하는 반복, 역행렬 없는 QR 분해 꼴, 여섯 걸음 이내의 수렴과 후방 안정성
      - [Zolotarev 유리 근사](zolotarev-rational-approximation.md): 두 구간에서 부호 함수에 가장 가까운 유리함수를 [Jacobi 타원함수](jacobi-elliptic-functions.md)로 적은 식, 등진동과 합성 정리, 부분분수와 병렬 QR 분해로 두 걸음에 끝나는 Zolo-pd
  - [음 아닌 행렬 분해](nonnegative-matrix-factorization.md): 음 아닌 행렬을 음 아닌 두 인수의 곱으로 쓰는 분해, 단어 묶음으로 읽히는 인수와 음수가 섞인 특이벡터, 음 아닌 계수, Lee–Seung 곱셈 갱신, 판정의 NP-어려움과 분리 가능한 경우의 다항시간 알고리즘
  - [Takagi 분해](takagi-factorization.md): 복소 대칭행렬을 유니터리 U 와 특이값의 대각행렬로 UΣUᵀ 꼴로 쓰는 분해, 고윳값으로 대각화되지 않는 대칭행렬의 예, 실대칭행렬에서 음의 고윳값을 i 로 옮기는 방법
  - [Weyl 다수화 정리](weyl-majorant-theorem.md): 고윳값의 절댓값을 큰 것부터 k 개 곱한 값이 특이값의 곱 이하라는 정리, 외부 거듭제곱으로 하는 증명, 거듭제곱 합의 부등식, Horn 의 역. 조합론 개관의 다수화를 먼저 읽는다
  - [고유시스템 실현 알고리즘](eigensystem-realization-algorithm.md): 잡음 섞인 임펄스 응답의 Hankel 행렬을 특이값 분해해 큰 특이값만 남기고 상태공간 모형을 만드는 방법, 정확한 자료에서 하는 복원, 유한 구간 균형 실현, 특이값 섭동 문턱으로 하는 차수 선택, 진동수와 감쇠비
    - [부분공간 식별](subspace-identification.md): 임의 입력의 입력과 출력 기록에서 입력의 영향을 직교 사영으로 지우고 남은 열공간을 가관측성 행렬로 읽는 방법, 자료 방정식, 계수 조건 아래의 정확한 복원, 잡음 자료의 N4SID
  - [기본 행렬](fundamental-matrix.md): 두 영상의 대응점이 만족하는 x′ᵀFx=0 의 3×3 행렬, 에피폴라 선과 에피폴, 본질 행렬과 같은 두 특이값, 계수 2 와 자유도 7, 정규화한 8점 알고리즘과 7점 알고리즘
    - [삼초점 텐서](trifocal-tensor.md): 세 영상의 대응을 적는 3×3×3 배열 T_i=a_i b₄ᵀ−a₄ b_iᵀ, 선·점의 삼중선형 관계, 27 성분과 자유도 18, 기본 행렬과 카메라 되찾기, 삼초점 평면에서도 되는 점 전달, 점 7개나 선 13개의 선형 계산

## 무한차원 작용소

먼저 읽을 것: 완비성(해석학 개관). 먼저 읽을 갈래: 고윳값과 스펙트럼. 시작 문서: [Hilbert 공간](hilbert-spaces.md).

- [Hilbert 공간](hilbert-spaces.md): 내적이 만드는 거리에 완비인 공간, 정규직교기저의 전개
- [유계 작용소](bounded-operators.md): 연속인 선형사상과 그 스펙트럼
  - [비유계 작용소](unbounded-operators.md): 정의역이 조밀한 미분 작용소의 자기수반성
- [Fredholm 작용소](fredholm-operators.md): 핵과 여핵이 유한차원인 작용소, 지표의 섭동 불변성
- [Fredholm 행렬식](fredholm-determinant.md): 대각합류 작용소로 확장한 행렬식과 그 영점

## 표현론

먼저 읽을 것: [군 작용](group-actions.md), [다양체](manifolds.md), [격자](lattices.md)(격자와 부호 갈래의 시작 문서). 먼저 읽을 갈래: 고윳값과 스펙트럼. 시작 문서: [군의 표현](group-representations.md).

- [군의 표현](group-representations.md): 군을 가역행렬의 군으로 실현하는 준동형, 기약 분해와 지표
- [Lie 대수](lie-algebras.md): 연속 대칭군의 항등원 접공간에 놓인 괄호 연산
- [근계](root-systems.md): Cartan 부분대수의 동시 고유공간이 주는 벡터 집합과 그 분류
- [Lie 군](lie-groups.md): 지수사상으로 대수에서 복원하는 군
  - [Grassmann 다양체](grassmannian.md): 부분공간 하나하나를 점으로 삼은 공간, Plücker 매장과 Schubert 세포
- [Schur 다항식](schur-polynomials.md): 지표를 행렬식의 비로 적는 대칭 다항식
- [Schur–Weyl 쌍대성](schur-weyl-duality.md): 텐서 거듭제곱 위에서 일반선형군과 대칭군의 작용이 서로의 교환자환인 것
  - [Hecke 작용소](hecke-operators.md): 격자의 지수 p 부분군을 더해 모듈러 형식에 작용시키는 연산자
  - [Sen 이론](sen-theory.md): p 진 표현의 무게를 선형대수의 고윳값으로 읽는 이론
  - [Reidemeister 비틀림](reidemeister-torsion.md): 사슬복합체의 기저 선택이 남기는 행렬식 불변량

## 수치 선형대수

먼저 읽을 갈래: 무한차원 작용소. 먼저 읽을 것: [Grönwall 부등식](gronwall-inequality.md), [Chebyshev 다항식](chebyshev-polynomials.md)(해석학 개관). 시작 문서: [행렬 분해](matrix-factorizations.md).

- [행렬 분해](matrix-factorizations.md): LU, Cholesky, QR 분해와 조건수, 연립방정식을 푸는 계산
  - [후방 오차 분석](backward-error-analysis.md): 반올림한 답을 입력을 바꾼 문제의 정확한 답으로 보는 방법, 단위 반올림, 전방 오차와 조건수의 관계, 잔차로 재는 선형계의 후방 오차, 후진 대입과 Householder QR 의 후방 안정성
  - [부동소수점 산술](floating-point-arithmetic.md): 이진 유효숫자 p 개로 실수를 적는 IEEE 754 형식, 정규수와 비정규수, 짝수 쪽 반올림과 정확한 반올림, Sterbenz 보조정리, 점진적 아래넘침, 무한대와 NaN
  - [Kahan 합산](kahan-summation.md): 덧셈마다 반올림으로 잃은 양을 보정항에 적어 다음 덧셈에 보태는 합산, Fast2Sum 의 정확한 오차, 입력 개수와 무관한 후방 오차 상수 2u, Neumaier 변형
  - [반복 개선](iterative-refinement.md): 잔차를 우변으로 한 방정식을 같은 LU 분해로 풀어 근사해를 고치는 반복, 분해 정밀도가 정하는 수렴률과 잔차 정밀도가 정하는 극한 정확도, 혼합 정밀도와 Skeel 의 고정 정밀도 결과
  - [무작위 특이값 분해](randomized-svd.md): Gauss 무작위 행렬을 곱해 큰 특이값의 방향을 잡고 작은 행렬의 특이값 분해로 상위 성분을 근사하는 방법, oversampling 과 거듭제곱 판본의 평균 오차 상한, 사후 오차 추정
    - [무작위 Nyström 근사](randomized-nystrom-approximation.md): 대칭 양의 준정부호 행렬을 무작위 행렬을 한 번 곱해 근사하는 방법, 원래 행렬 아래에 놓이는 양의 준정부호 근사, 제곱근 행렬의 무작위 치역 찾기와 맺는 관계, 대각합 오차 상한, 열 표본 판본과 커널 행렬
    - [단일 통과 저계수 근사](single-pass-low-rank-approximation.md): 행렬을 한 번만 읽고 양쪽 스케치 두 개를 저장해 최소제곱으로 근사를 만드는 방법, 선형 갱신, 오차의 직교 분해, 기대 오차 상한 (1+f(k,ℓ))
- [Householder 반사](householder-reflection.md): 초평면에 대한 반사로 열의 대각 아래를 지우는 변환, 부호 선택, Householder QR 분해의 연산량과 후방 안정성
  - [Givens 회전](givens-rotation.md): 두 좌표의 평면만 돌려 성분 하나를 지우는 회전, Givens QR 분해와 Hessenberg 행렬의 O(n²) 분해, 겹치지 않는 회전의 병렬 계산
  - [Golub–Kahan 이중대각화](golub-kahan-bidiagonalization.md): 양쪽 반사로 직사각행렬을 이중대각 꼴로 바꾸는 계산, 특이값 보존과 높은 상대 정확도, Lanczos 이중대각화와 희소 최소제곱 반복
    - [LSQR](lsqr.md): Lanczos 이중대각화로 키운 작은 최소제곱 문제를 Givens 회전으로 갱신하는 반복, Krylov 부분공간의 잔차 최소화와 정규방정식 공액기울기법과 맺는 관계, 감쇠 판본
    - [dqds 알고리즘](dqds-algorithm.md): 이중대각 성분의 제곱을 뺄셈 없는 점화식으로 고치는 특이값 반복, BBᵀ−sI 의 Cholesky 인수, 높은 상대 정확도, 이동과 수렴비, Rutishauser 의 몫·차 점화식
- [Schur 분해](schur-decomposition.md): 유니터리 닮음으로 모든 정사각행렬을 위삼각 꼴로 만드는 분해, 정규행렬의 대각화, 비정규성의 크기, 실 Schur 형
  - [QR 알고리즘](qr-algorithm.md): QR 분해의 두 인수를 바꿔 곱하는 닮음 반복, 부분공간 반복과 맺는 관계, Hessenberg 축소, Rayleigh 몫 이동과 Wilkinson 이동
    - [LR 알고리즘](lr-algorithm.md): 삼각 분해의 두 인수를 바꿔 곱하는 고윳값 반복, Cholesky LR 두 걸음이 QR 한 걸음과 같음, 피벗이 0 인 분해의 실패, qd 와 dqds 알고리즘과 맺는 관계
      - [qd 알고리즘](qd-algorithm.md): 멱급수 계수의 몫과 차로 채운 표에서 극의 역수를 얻는 방법, 두 마름모 규칙, Hankel 행렬식과 연분수 계수, 첨자를 올리는 것이 LR 한 걸음이라는 관계
    - [Toda 흐름](toda-flow.md): 대칭행렬을 대각 위와 아래의 차로 만든 반대칭행렬과 만드는 교환자로 움직이는 흐름, e^(tL) 의 QR 분해로 쓴 해, 정수 시각에서 이동 없는 QR 반복과 같음, 고윳값의 정렬과 이중 괄호 흐름. 미분기하 개관의 Lax 쌍을 먼저 읽는다
  - [의사스펙트럼](pseudospectra.md): 크기 ε 미만의 흔들기로 고윳값이 될 수 있는 점의 집합, 해소행렬 노름과 최소 특이값의 동치, Jordan 블록의 √ε 원판, Bauer–Fike 정리와 Kreiss 행렬 정리
  - [수치 범위](numerical-range.md): 단위벡터 x 에서 A 의 이차형식 값 전체, Toeplitz–Hausdorff 볼록성과 2×2 타원 범위, 수치 반지름, 행렬 지수함수의 상한, Crouzeix 추측
    - [로그 노름](logarithmic-norm.md): 노름마다 정해지는 x'=Ax 의 해의 최대 증가 비율, 행과 열의 대각 우세 꼴과 Hermite 부분의 고윳값, 행렬 지수함수와 두 해 사이 거리의 상한, 음함수 Euler 법의 수축
    - [결합 수치 범위](joint-numerical-range.md): Hermite 행렬 여럿에 같은 단위벡터를 넣은 값의 집합, Pauli 행렬의 단위구면, 두 행렬의 볼록성과 n ≥ 3 에서 세 행렬의 볼록성, 밀도 행렬로 얻는 볼록 껍질, 최소 고윳값과 받침 함수, Dines 정리와 [S 보조정리](s-lemma.md)
  - [고윳값 조건수](eigenvalue-condition-number.md): 단순 고윳값이 섭동의 몇 배만큼 움직이는지, 왼쪽과 오른쪽 고유벡터의 각, 1 차 섭동 식, 정규행렬과 겹친 고윳값
    - [Wilkinson 다항식](wilkinson-polynomial.md): 근이 1 부터 20 인 다항식의 계수 하나를 2⁻²³ 바꾸면 근 열 개가 복소수가 되는 것, 근의 섭동 공식과 동반행렬
    - [Lidskii–Vishik–Lyusternik 섭동 이론](lidskii-vishik-lyusternik.md): 크기 m 인 Jordan 블록의 고윳값이 섭동 ε 에서 ε¹ᐟᵐ 의 크기로 정 m 각형을 이루며 갈라지는 첫 항, 여러 블록과 [Newton 다각형](newton-polygon.md)
    - [Colleague 행렬](colleague-matrix.md): Chebyshev 계수를 마지막 행에 놓은 행렬로 Chebyshev 급수의 근을 고윳값으로 구하는 방법, 특성다항식 p/(2ⁿ⁻¹aₙ) 과 comrade 행렬
  - [Sylvester 방정식](sylvester-equation.md): 행렬 방정식 AX−XB=C, 공통 고윳값이 없을 때의 유일한 해, Schur 형에서 열마다 삼각계를 푸는 Bartels–Stewart 알고리즘, 분리도 sep 과 적분 표현
    - [Stein 방정식](stein-equation.md): 이산 Lyapunov 방정식 X−AXA*=C, 급수 해와 스펙트럼 반지름 1 미만의 동치 판정, 항을 두 배씩 더하는 Smith 반복, 정상 공분산과 가제어성 Gram 행렬
      - [균형 절단](balanced-truncation.md): 입력으로 채우기 어렵고 출력으로 읽기 어려운 상태 방향을 버려 선형계의 차수를 줄이는 방법, 가제어성과 가관측성 Gram 행렬, Hankel 특이값과 균형 실현, 제곱근 알고리즘, 오차가 버린 Hankel 특이값 합의 두 배 이하라는 상한과 σᵣ₊₁ 하한. 가제어성을 먼저 읽는다
    - [행렬 부호 함수](matrix-sign-function.md): 고윳값을 실수부의 부호로 바꾼 행렬, X↦(X+X⁻¹)/2 의 Newton 반복과 이차 수렴, 왼쪽과 오른쪽 반평면 고유공간으로 가는 사영, 블록 행렬의 부호로 푸는 Sylvester 방정식
      - [행렬 제곱근](matrix-square-root.md): X² = A 인 행렬, 고윳값의 실수부가 양수인 주 제곱근, 부호 선택으로 생기는 여러 해와 제곱근이 없는 멱영 블록, Denman–Beavers 반복과 부호 함수와 맺는 관계
      - [스펙트럼 분할정복](spectral-divide-and-conquer.md): 부호 함수가 주는 사영으로 고윳값을 직선 양쪽으로 나누고 블록 위삼각 꼴로 쪼개는 고윳값 알고리즘, 불변 부분공간, 역행렬 없는 판본, 대칭행렬의 극분해 판본
    - [Schur–Parlett 방법](schur-parlett-method.md): Schur 형의 위삼각행렬에서 TF = FT 로 f(T) 를 한 대각씩 채우는 점화식, 가까운 고윳값의 블록과 Taylor 급수, 블록 사이의 Sylvester 방정식
    - [불변 부분공간의 섭동](invariant-subspace-perturbation.md): 행렬을 조금 바꿀 때 불변 부분공간이 기우는 각, 그래프 부분공간과 비대칭 Riccati 방정식, 4γη<δ² 아래 탄젠트가 2γ/δ 미만이라는 Stewart 정리, 2×2 에서 등호가 되는 경우, QR 수축과 사후 오차. Davis–Kahan sin θ 정리를 먼저 읽는다
  - [Kronecker 곱](kronecker-product.md): 성분 위치마다 다른 행렬을 곱해 놓은 큰 행렬, 곱셈 규칙과 vec(AXB) 공식, 고윳값이 곱과 합으로 나오는 것, 격자 Laplace 작용소와 2 차원 [이산 Fourier 변환](fourier.md)
    - [빠른 Poisson 풀이](fast-poisson-solver.md): 직사각형 격자의 이산 Poisson 방정식을 행과 열의 이산 사인 변환으로 대각화해 O(n² log n) 에 푸는 방법, 이차 차분 행렬의 사인 고유벡터, 전처리와 유체의 압력 계산. 해석 개관의 Poisson 방정식을 먼저 읽는다
    - [Schur 곱 정리](schur-product-theorem.md): 양의 정부호 행렬 둘의 성분별 곱이 다시 양의 정부호라는 정리, Kronecker 곱의 주부분행렬로 보는 증명, 핵의 곱과 Gauss 핵
    - [가장 가까운 Kronecker 곱](nearest-kronecker-product.md): 큰 행렬에 Frobenius 노름으로 가장 가까운 B⊗C, 블록을 펴서 쌓는 재배열로 계수 1 근사가 되는 등식, 특이값 분해의 첫 항으로 얻는 해, 대칭과 양의 정부호의 보존, 전처리와 분리 공분산
- [삼중대각계](tridiagonal-systems.md): 세 대각에만 성분이 놓인 계, 미지수 개수에 비례하는 Thomas 알고리즘과 대각 우세일 때의 안정성
  - [분할정복 고윳값 알고리즘](divide-and-conquer-eigenvalue-algorithm.md): 대칭 삼중대각행렬을 두 블록과 계수 1 행렬로 나누고 영년 방정식의 근으로 잇는 Cuppen 방법, 끼움, 수축, Gu–Eisenstat 의 직교성 회복
  - [MRRR 알고리즘](mrrr-algorithm.md): 위아래 두 소거가 만나는 비틀린 분해로 고유벡터를 하나에 O(n) 으로 구하는 방법, 남는 값이 가장 작은 위치의 선택, 상대 간격과 직교성, 이동한 LDLᵀ 표현의 나무
- [Krylov 부분공간 방법](krylov-subspace-methods.md): 행렬-벡터 곱만 쓰는 반복법, 공액기울기법과 Lanczos 반복
  - [공액기울기법](conjugate-gradient.md): 서로 A-공액인 방향을 따라 이차함수를 최소화하는 반복, 확대 부분공간 정리와 Krylov 부분공간, √κ 수렴률, 비선형 판본
    - [LOBPCG](lobpcg.md): 근사 고유벡터, 전처리한 잔차, 앞 걸음 방향이 펼치는 공간에서 Rayleigh 몫을 최적화하는 고윳값 반복, Ritz 값의 단조성, 전처리 역반복과 비교, 블록 판본
    - [파이프라인 공액기울기법](pipelined-conjugate-gradient.md): 두 내적을 한 번의 전역 축약으로 모으고 그 축약을 다음 행렬-벡터 곱과 동시에 하는 공액기울기법, Chronopoulos–Gear 판, 정확한 산술에서 원래 방법과 동치임, 반복 하나의 비용, 잔차 간극과 잔차 바꾸기
    - [s 단계 공액기울기법](s-step-conjugate-gradient.md): 반복 s 번에 쓸 Krylov 기저와 Gram 행렬을 한 번의 전역 축약으로 만들고 계수만으로 s 번 반복하는 공액기울기법, 정확한 산술에서 원래 방법과 동치임, 축약 횟수와 곱 횟수, 행렬 거듭제곱 핵, 거듭제곱 기저의 조건수와 Newton·Chebyshev 기저
  - [Lanczos 반복](lanczos-iteration.md): 세 항 점화식으로 Krylov 기저와 삼중대각행렬을 만드는 반복, Ritz 값의 단조 수렴과 Chebyshev 상한, 직교성 손실, [Gauss 구적](gaussian-quadrature.md)
    - [암묵적 재시작 Arnoldi 방법](implicitly-restarted-arnoldi.md): 작은 Hessenberg 행렬의 이동 QR 걸음으로 원하지 않는 Ritz 값 쪽 성분을 지우고 다시 시작하는 고윳값 반복, 다항식 거르기, 정확한 이동, 잔차 판정, 잠금과 제거
      - [Krylov–Schur 방법](krylov-schur.md): Schur 분해의 재배열과 자르기로 재시작하는 고윳값 반복, Krylov 분해, 두꺼운 재시작 Lanczos, 암묵적 재시작과 동치임, 잔차와 잠금
    - [조화 Ritz 값](harmonic-ritz-values.md): (A−σI)⁻¹ 의 Ritz 값의 역수로 정한 내부 고윳값 근사, 잔차 상한, 목표값 근처부터의 수렴, GMRES 잔차 다항식의 근
  - [행렬 함수의 Krylov 근사](krylov-approximation-of-matrix-functions.md): Krylov 기저 위에서 A 를 작은 Hessenberg 행렬로 줄여 f(A)b 를 계산하는 방법, Ritz 값을 마디로 둔 보간 다항식, 대칭 행렬 지수의 오차 상한, 사후 오차 추정
  - [무작위 블록 Krylov 방법](randomized-block-krylov.md): 무작위 특이값 분해의 거듭제곱 판본에서 중간 곱의 결과까지 모은 블록 Krylov 공간으로 상위 특이값을 근사하는 방법, 간격과 무관한 (1+ε) 상한, 정확도의 제곱근에 반비례하는 곱의 횟수, Chebyshev 다항식 논증
  - [GMRES](gmres.md): Arnoldi 기저 위에서 잔차의 길이를 최소화하는 비대칭 계의 반복, Givens 회전으로 갱신하는 Hessenberg 최소제곱 문제, 고윳값과 κ(V) 의 상한, 재시작의 정체
    - [MINRES](minres.md): Lanczos 기저 위에서 잔차를 최소화하는 대칭 부정부호 계의 반복, 두 구간 스펙트럼의 수렴률, 양정부호 전처리, SYMMLQ 와 MINRES-QLP
      - [LSMR](lsmr.md): 이중대각화 기저 위에서 정규방정식의 잔차 ‖Aᵀr‖ 를 최소화하는 최소제곱 반복, 정규방정식의 MINRES, 두 잔차의 단조 감소, LSQR 과 비교
    - [쌍공액기울기법](biconjugate-gradient.md): Aᵀ 로 만든 그림자 벡터열에 잔차를 직교시키는 비대칭 계의 짧은 점화식, 쌍직교성, 비대칭 Lanczos 반복, 붕괴, CGS
      - [준최소 잔차법](quasi-minimal-residual.md): 비대칭 Lanczos 기저 위에서 삼중대각 최소제곱으로 준잔차를 최소화하는 반복, 준잔차의 단조성과 잔차 상한, 쌍공액기울기법 잔차와 맺는 역제곱 합 관계, 복소 대칭 계
      - [BiCGSTAB](bicgstab.md): 쌍공액기울기법의 계수를 A 를 곱하는 연산만으로 계산하고 걸음마다 잔차를 한 변수 최소제곱으로 한 번 더 줄이는 전치 없는 반복, 국소 최소 잔차, ω 붕괴와 복소 스펙트럼의 정체, BiCGSTAB(ℓ) 과 IDR(s)
    - [혼합 GMRES 방법](hybrid-gmres.md): GMRES 몇 걸음의 잔차 다항식을 근마다 Richardson 걸음으로 내적 없이 되풀이하는 방법, 주기당 감소율, Leja 순서, 다항식이 고윳값을 놓칠 때의 재시작
  - [전처리](preconditioning.md): 스펙트럼을 모아 반복 횟수를 줄이는 행렬의 선택
    - [불완전 LU 분해](incomplete-lu.md): 채움을 버려 저장량을 고정한 근사 분해, M-행렬일 때의 존재와 무늬 선택
    - [유연 GMRES](flexible-gmres.md): 걸음마다 바뀌는 전처리로 만든 벡터를 저장해 그 결합으로 해를 만드는 GMRES, 잔차의 최소성, 고정 전처리일 때 GMRES 와 일치함, 붕괴, 안쪽-바깥 반복
    - [Jacobi–Davidson 방법](jacobi-davidson.md): 근사 고유벡터에 수직인 보정 방정식을 대강 풀어 탐색 공간을 넓히는 고윳값 반복, Rayleigh 몫 반복과 맺는 관계, Davidson 방법과 사영, 여러 고윳값과 재시작
  - [Schur 보수](schur-complement.md): 블록 소거가 남기는 작은 계, 행렬식과 양의 정부호성의 분리
    - [안장점 전처리](saddle-point-preconditioning.md): 제약 최소화의 블록 계를 변수 블록과 Schur 보수 블록으로 나누는 블록 대각 전처리, 고윳값이 1 과 (1±√5)/2 셋뿐이라는 Murphy–Golub–Wathen 정리, 블록 삼각 전처리, 영공간 위의 고윳값만 남기는 제약 전처리, 근사 블록의 고윳값 구간, Stokes 방정식과 내점법
  - [Sherman–Morrison 공식](sherman-morrison.md): 랭크 $1$ 갱신의 역행렬을 벡터 둘로 적는 식, 행렬식 보조정리와 Woodbury 항등식
- [Kaczmarz 방법](kaczmarz-method.md): 식 하나가 정하는 초평면으로 차례로 사영하는 반복, 무작위 판본의 선형 수렴률과 확률적 경사하강법과 맺는 관계
- [유한요소법](finite-element-method.md): 약한 꼴 방정식을 조각마다 다항식인 부분공간에서 푸는 방법, Céa 보조정리와 강성행렬의 희소성
  - [혼합 유한요소법](mixed-finite-element-method.md): 해와 그 도함수를 서로 다른 공간에서 동시에 근사하는 이산화, Babuška–Brezzi 조건과 Raviart–Thomas 요소
  - [후처리 오차 추정자](a-posteriori-error-estimator.md): 근사해와 자료만으로 오차의 상한을 계산하는 양, 잔차형 추정자와 Dörfler 표시
  - [불연속 Galerkin 방법](discontinuous-galerkin-method.md): 칸마다 따로 다항식을 두고 경계 양쪽 값으로 정한 수치 플럭스로 칸을 잇는 방법, [수송 방정식](transport-equation.md)에서 바람 위쪽 차분이 되는 0 차 경우, 1 차 경우의 두 식과 일차식 해의 재현, 칸마다의 보존, 바람 위쪽 플럭스의 에너지 안정성, 오차의 차수, 블록 대각 질량 행렬. 함수해석 개관의 Godunov 방법을 먼저 읽는다
    - [내부 벌점 방법](interior-penalty-method.md): 칸 경계의 도약에 벌점을 매겨 불연속 다항식으로 타원형 방정식을 푸는 방법, 0 차에서 세 점 차분이 되는 예, 도약과 평균, 대칭과 비대칭 형식, 일관성, 1 차 원소에서 σ>3 이면 강제인 계산, 오차의 차수
    - [혼성화 불연속 Galerkin 방법](hybridizable-discontinuous-galerkin-method.md): 칸 경계 값을 따로 미지수로 두고 칸 안의 미지수를 칸마다 지워 경계 미지수만의 연립방정식을 푸는 방법, -u″=1 에서 참값의 0.8 배가 나오는 삼중대각 예, 수치 플럭스와 안정화 계수, 국소 문제와 전역 방정식, 정적 응축, 보존, 혼합 유한요소법과 한 틀로 묶임, 수렴 차수와 후처리
- [정지 반복법](stationary-iterative-methods.md): 분할 A=M−N 으로 정한 고정 반복 행렬의 반복, Jacobi·Gauss–Seidel·SOR, 스펙트럼 반지름 판정과 Young 의 관계식
  - [Chebyshev 반복](chebyshev-iteration.md): 고윳값 구간을 알 때 보폭을 걸음마다 바꾸어 오차를 Chebyshev 다항식의 비율로 줄이는 반복, 최소최대 성질과 √κ 수렴률, 내적 없는 계산, 다중격자 평활자
    - [다항식 전처리](polynomial-preconditioning.md): A 의 다항식을 전처리 행렬로 쓰는 방법, 잔차 다항식과 Chebyshev 전처리 다항식, Krylov 부분공간의 포함, 병렬 계산의 통신 비용
    - [비대칭 Chebyshev 반복](nonsymmetric-chebyshev-iteration.md): 고윳값을 감싼 복소평면의 타원에 맞춘 Chebyshev 다항식으로 보폭을 바꾸는 반복, 순허수 초점에서도 실수인 세 항 점화식, 타원의 반지름 비로 정해지는 수렴률, 원점을 감싸는 고윳값과 비정규 행렬, 타원의 적응 추정
    - [Chebyshev 거르기 부분공간 반복](chebyshev-filtered-subspace-iteration.md): 원하지 않는 고윳값 구간을 Chebyshev 다항식으로 눌러 끝 고유벡터 묶음을 키우는 반복, 거르개의 세 항 점화식, 증폭률, 구간 추정, 자기 일관 반복
- [다중격자](multigrid.md): 주파수대마다 격자 단계를 맡기는 V 사이클, 격자 간격과 무관한 수렴률
  - [완전 다중격자](full-multigrid.md): 성긴 격자의 해를 보간해 초기 근사로 쓰는 절차, 미지수 개수에 비례하는 연산으로 이산화 오차 수준에 이르는 것
  - [완전 근사 저장](full-approximation-scheme.md): 비선형 방정식의 다중격자, 성긴 격자가 오차 대신 해 전체를 풀고 tau 보정이 두 격자의 이산화 차이를 메우는 것
  - [Fourier 국소 해석](local-fourier-analysis.md): 격자 모드마다 반복의 증폭률을 계산해 평활률과 수렴률을 예측하는 방법
    - [선 완화](line-relaxation.md): 비등방 스텐실에서 점 완화의 평활률이 $1$ 로 가는 계산, 강한 결합 방향의 줄을 동시에 푸는 평활자
    - [반좌표 성긴화](semicoarsening.md): 한 방향만 성기게 하는 격자 계층, 격자 계층의 크기와 선 완화와 비교
  - [대수적 다중격자](algebraic-multigrid.md): 행렬 계수에서 읽은 강한 연결로 성긴 단계를 만드는 방법, C/F 분할과 Galerkin 곱
    - [평활 응집](smoothed-aggregation.md): 변수를 덩어리로 묶고 지시벡터를 완화해 보간을 만드는 방법, 영에너지 모드의 보존
- [영역 분할법](domain-decomposition.md): 부분영역마다 작은 계를 풀어 더하는 가법 Schwarz, 성긴 공간이 주는 조건수 상한

## 통계와 데이터

먼저 읽을 것: [확률변수](random-variables.md). 먼저 읽을 갈래: 무한차원 작용소. 시작 문서: [주성분 분석](principal-component-analysis.md).

- [주성분 분석](principal-component-analysis.md): 사영 분산이 큰 방향을 순서대로 뽑는 방법
  - [확률적 PCA](probabilistic-pca.md)(principal component analysis): 같은 부분공간을 잠재변수 모형의 최대가능도해로 얻는 구성
  - [커널 PCA](kernel-pca.md): 특징사상의 내적만으로 곡면 위의 데이터를 다루는 확장
- [선형회귀](linear-regression.md): 사영으로 푸는 최소제곱 추정과 정규방정식
  - [부분공간 매장](subspace-embeddings.md): 부분공간 안의 모든 벡터의 길이를 거의 지키며 행을 줄이는 무작위 행렬, Gauss 스케치와 CountSketch, 스케치하고 풀기의 오차, 필요한 행의 수, 최소제곱 전처리. Johnson–Lindenstrauss 보조정리(계산 개관)를 먼저 읽는다
    - [레버리지 점수 표본추출](leverage-score-sampling.md): 행을 레버리지에 비례하는 확률로 뽑아 만든 부분공간 매장, d log d 개의 행, 결맞음과 균등 표본추출의 실패, 근사 레버리지 점수, 스펙트럼 희소화. 확률 개관의 행렬 Chernoff 부등식을 먼저 읽는다
      - [CUR 분해](cur-decomposition.md): 실제 열과 실제 행과 작은 가운데 행렬의 곱으로 하는 근사, 계수가 맞을 때의 정확한 복원, 사영 근사의 최적성, 최대 부피 교차 행렬의 성분 오차, 레버리지 표본추출의 상대오차. 고윳값과 스펙트럼 갈래의 열 부분집합 선택을 먼저 읽는다
        - [계층 행렬](hierarchical-matrices.md): 대각선에서 먼 블록을 계수가 낮은 행렬로 저장하는 형식, 클러스터 나무와 허용 조건, n log n 저장량, 허용 블록의 지수적 근사 오차, 합·곱·역행렬의 근사 산술, 적응형 교차 근사
    - [스케치 전처리](sketch-and-precondition.md): 스케치의 QR 분해에서 얻은 R 로 최소제곱 문제를 전처리해 LSQR 반복 수를 행렬의 조건수와 상관없게 만드는 방법, 전처리한 행렬의 조건수 상한, Blendenpik 과 LSRN. 수치 선형대수 갈래의 LSQR 을 먼저 읽는다
- [이산 Fourier 변환](fourier.md): 순환 이동을 대각화하는 기저와 그 계수
  - [Toeplitz 행렬](toeplitz-matrices.md): 대각선마다 성분이 같은 행렬, 순환행렬에 넣어 계산하는 빠른 곱, 기호와 Szegő 정리
  - [Hankel 행렬](hankel-matrices.md): 반대각선마다 성분이 같은 행렬, 수열을 밀어 쌓은 행렬의 계수와 최소 점화식, Kronecker 정리, 적률 행렬의 양의 준정부호성, Hilbert 행렬의 조건수, FFT 곱셈. 조합론 개관의 생성함수를 먼저 읽는다
    - [Hilbert 행렬](hilbert-matrix.md): 성분이 1/(i+j−1) 인 단항식의 Gram 행렬, 다항식 최소제곱 근사의 정규방정식, Cauchy 행렬식으로 구한 행렬식, 정수 역행렬, π 미만의 노름, 크기마다 약 34 배로 커지는 조건수. 위의 행렬 분해와 공간과 사상 갈래의 Gram 행렬을 먼저 읽는다
  - [부분표본 무작위 Hadamard 변환](subsampled-randomized-hadamard-transform.md)(subsampled randomized Hadamard transform, SRHT): 부호 바꾸기와 Walsh–Hadamard 변환으로 레버리지를 고르게 한 뒤 똑같은 확률로 성분을 고르는 스케치, 평탄화 상한, d log d 개의 행, Gauss 스케치·CountSketch 와 비용 비교. 위의 레버리지 점수 표본추출과 계산 개관의 Walsh–Hadamard 변환을 먼저 읽는다
- [Hutchinson 대각합 추정량](hutchinson-trace-estimator.md): ±1 벡터의 이차형식 평균으로 행렬-벡터 곱만 써서 대각합을 추정하는 방법, 대각 밖 성분이 정하는 분산과 Hutch++

## 그래프의 스펙트럼

먼저 읽을 것: 그래프(그래프 개관). 먼저 읽을 갈래: 고윳값과 스펙트럼. 시작 문서: [그래프 Laplacian](graph-laplacian.md).

- [그래프 Laplacian](graph-laplacian.md): 정점 값과 이웃 값의 차이를 모은 행렬, 영공간의 차원이 연결성분 개수인 것
  - [유효저항](effective-resistance.md): 간선 가중치를 전도도로 본 두 정점 사이의 저항과 그 확률적 해석
    - [스펙트럼 희소화](spectral-sparsification.md): 이차형식을 근사하면서 간선 수를 줄인 그래프의 구성
- [Expander 그래프](expander-graphs.md): 차수가 묶인 채 모든 절단이 큰 그래프, 두 번째 고윳값이 주는 판정
- [Welch 상한](welch-bound.md): 단위 벡터 N 개의 내적 절댓값 최댓값의 하한, Gram 행렬의 대각합으로 얻는 증명과 등각 단단한 프레임

## 랜덤 행렬

먼저 읽을 것: [중심극한정리](central-limit-theorem.md). 먼저 읽을 갈래: 고윳값과 스펙트럼. 시작 문서: [Wigner 반원법칙](wigner-semicircle.md).

- [Wigner 반원법칙](wigner-semicircle.md): 성분을 독립하게 뽑은 대칭행렬의 고윳값 분포가 반원으로 수렴하는 것
  - [Marchenko–Pastur 법칙](marchenko-pastur.md): 차원과 표본수의 비를 고정한 표본공분산행렬의 고윳값 분포
- [결정점과정](determinantal-point-process.md): 상관함수를 핵의 행렬식으로 적는 점과정, 고윳값의 반발
  - [Tracy–Widom 분포](tracy-widom.md): 최대 고윳값의 극한분포와 그 꼬리

## 격자와 부호

먼저 읽을 갈래: 고윳값과 스펙트럼. 시작 문서: [격자](lattices.md).

- [격자](lattices.md): 선형독립인 벡터들의 정수 결합 전체, 판별식과 연속 최소
  - [오류정정부호](error-correcting-codes.md): 유한체 위의 선형 부분공간으로 적는 부호와 최소거리
  - [최단벡터 문제](shortest-vector-problem.md): $0$ 이 아닌 가장 짧은 격자 벡터를 찾는 문제와 그 어려움
    - [격자 기반 후양자 암호](post-quantum-cryptography.md): 격자 문제의 어려움에 기댄 공개키 방식
- [질량 공식](mass-formula.md): 판별식을 고정한 정부호 이차형식의 류를 자기동형군의 크기로 가중해 더한 값
  - [Niemeier 격자](niemeier-lattices.md): $24$ 차원 짝수 유니모듈러 격자 $24$ 개의 분류

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [벡터 공간](vector-spaces.md)

#linear_algebra #overview
