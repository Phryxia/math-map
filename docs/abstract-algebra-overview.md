# 추상대수 개관

# 개요

추상대수(abstract algebra)는 대상이 무엇인지 잊고 연산이 따르는 규칙만으로 결과를 끌어내는 분야다. 정사각형을 돌리고 뒤집는 여덟 가지 움직임을 이어 하는 것과, $12$ 시간 시계에서 시각을 더하는 것은 대상은 다르지만 결합법칙, 항등원, 역원이라는 같은 규칙을 따른다. 규칙만으로 증명한 사실은 그 규칙을 따르는 모든 대상에 한 번에 성립하므로, 규칙의 목록을 정하고 그 목록에서 따라오는 것을 증명한다.

처음 읽는 사람은 [군](groups.md)에서 시작한다.

# 지도

```mermaid
graph TD
  G["군"] --> GA["군 작용"] --> GR["군의 표현"] --> FS["유한 단순군 분류"] --> GE["군 확대"]
  GA --> GT["Galois 이론"]
  G --> R["환"] --> ID["아이디얼과 몫환"] --> PI["소 아이디얼"] --> F["체"] --> PR["다항식환"]
  ID --> NO["Noether 환"] --> KD["Krull 차원"]
  PI --> KD
  R --> M["가군"] --> TP["텐서곱"]
  F --> FE["체의 확대"]
  PR --> FE --> SE["분리 확대"] --> GT
  FE --> NE["정규 확대"] --> GT
  PR --> AV["대수다양체"] --> AG["대수군"]
  G --> AG
  LA["Lie 대수"] --> RS["근계"]
```

# 갈래

처음 읽는 사람은 군론, 환과 아이디얼, 가군과 호몰로지 대수의 순서로 읽는다. 가환환론은 가군을 읽은 뒤에 온다.

체와 Galois 이론은 환과 아이디얼까지만 읽으면 들어갈 수 있다. 코호몰로지와 K 이론은 가군과 체를 둘 다 읽은 뒤다.

대수다양체는 환과 아이디얼 뒤에 오고, Lie 이론과 표현론은 대수다양체이면서 군인 대수군을 쓴다. 모듈라이와 불변량, 정점작용소대수는 마지막 둘이다. 정수론으로 넘어가는 대수, 곧 유체론과 Iwasawa 이론은 [정수론 개관](number-theory-overview.md)에 있다.

삼각형과 원의 기하는 이 개관의 다른 갈래를 쓰지 않는다. 시작 문서는 선형대수의 벡터 공간만 알면 읽을 수 있고, 뒤의 문서들은 갈래 첫 줄에 적은 다른 개관의 문서를 더 쓴다.

## 군론

먼저 읽을 것: [함수](functions.md)(기초), [벡터 공간](vector-spaces.md), [선형 사상](linear-maps.md)(선형대수 개관). 시작 문서: [군](groups.md).

- [군](groups.md): 결합법칙, 항등원, 역원 세 공리와 부분군, 준동형, 몫군
- [대칭군](symmetric-groups.md): 순열의 군, 서로소 순환 분해, 호환에 의한 생성과 부호, Cayley 정리
- [가해군](solvable-groups.md): 가환인 몫을 쌓아 얻는 군, 유도열과 Feit–Thompson 판정
- [군 작용](group-actions.md): 군이 집합에 작용하는 방식과 궤도–안정자 정리
  - [켤레류](conjugacy-classes.md): 켤레 관계의 동치류와 류 방정식
  - [정규화군](normalizer.md): 부분집합을 켤레로 보존하는 부분군과 N/C 정리
  - [반직접곱](semidirect-products.md): 한 군이 다른 군에 자기동형으로 작용하는 규칙으로 만든 곱, 내부 반직접곱, 분할 확대와 대응, 위수 pq 인 군, 이면체군과 아핀 변환군
  - [군의 Cauchy 정리](cauchy-theorem-groups.md): 위수를 나누는 소수 p 마다 위수 p 인 원소가 있다는 정리, 곱이 항등원인 줄을 돌리는 McKay 의 증명
  - [순종군](amenable-groups.md): 불변 평균을 갖는 군, Følner 조건과 역설적 분해의 부재
    - [Kesten 판정](kesten-criterion.md): 대칭 걷기의 제자리 확률이 지수적으로 줄지 않는 것과 순종성의 동치, 전이 작용소의 노름, 증가에서 오는 아래 한계, 정칙 나무의 2√(d−1)/d
  - [Haagerup 성질](haagerup-property.md): 무한원에서 0 으로 가는 양의 정부호 함수로 1 을 근사하는 군, 고유 아핀 등거리 작용과 성질 (T) 와 양립하지 않음
- [Sylow 정리](sylow-theorems.md): 소수 거듭제곱 차수 부분군의 존재와 개수
  - [Frattini 부분군](frattini-subgroup.md): 극대 부분군의 교집합이자 비생성원의 모임, 유한군의 멱영성, p 군의 최소 생성원 수를 주는 Burnside 기저 정리
- [군의 표현](group-representations.md): 군을 가역행렬의 군으로 보내는 준동형과 기약분해
  - [Jordan 의 유한 선형군 정리](jordan-finite-linear-groups.md): GLₙ(C) 의 유한 부분군이 n 으로만 정해지는 지수 안에 교환 정규 부분군을 갖는다는 정리, 지수 2 인 이면체군과 지수 60 인 이진 정이십면체군, 유니타리 군의 교환자 증명, J(3) = 360 과 n ≥ 71 의 (n+1)!, 양의 표수의 실패와 Larsen–Pink 정리, Cremona 군의 Jordan 성질
  - [유도 표현](induced-representations.md): 부분군의 표현을 잉여류 수만큼 복사해 만든 군 전체의 표현, 유도 지표의 공식, Frobenius 상호법칙과 Mackey 기약성 판정
- [지표표](character-table.md): 기약지표를 켤레류별로 적은 정사각 배열과 두 직교관계
  - [Burnside 의 pᵃqᵇ 정리](burnside-pq-theorem.md): 지표값의 대수적 정수성과 열 직교관계로 위수 pᵃqᵇ 인 군이 가해군임을 증명
  - [Brauer 지표](brauer-characters.md): 표수 p 의 표현에서 p 와 서로소인 위수의 원소만 보는 지표, 단순 가군의 개수, 분해 행렬과 Cartan 행렬, 블록
- [유한 단순군 분류](finite-simple-groups.md): 유한 단순군이 네 계열과 산재군 26 개로 다한다는 정리
- [준무작위 군](quasirandom-groups.md): 자명하지 않은 기약 표현의 차원이 모두 D 이상인 유한군, 곱이 없는 집합이 n/D^(1/3) 보다 작다는 Gowers 정리, PSL₂(Fₚ) 와 Babai–Sós 물음, 곱 집합 ABC=G. 먼저 준무작위 그래프를 읽는다
- [군 확대](group-extensions.md): 주어진 몫과 핵으로 군을 복원하는 문제와 분해 조건
  - [Schur 곱셈자](schur-multipliers.md): 중심 확대를 분류하는 둘째 호몰로지군
- [Cayley 그래프](cayley-graphs.md): 군의 원소를 정점으로, 생성원을 오른쪽에 곱하는 관계를 변으로 둔 그래프, 낱말 거리, 연결성과 정칙성, 정점 추이성과 Sabidussi 정리, 생성집합을 바꿔도 상수배 안에 있는 거리
- [군의 표시](group-presentations.md): 생성원과 관계자로 군을 적는 방법과 낱말 문제
  - [탁구 보조정리](ping-pong-lemma.md): 두 부분집합 사이로 점을 주고받는 작용에서 자유곱을 얻는 판정, 자유곱, 지표 12 인 Sanov 부분군, 모듈러 군의 Z/2 와 Z/3 분해
    - [Tits 대안](tits-alternative.md): 유한생성 행렬군은 가상 가해군이거나 두 문자의 자유군을 갖는다는 정리, 근접 원소, 선형군의 순종성과 증가의 이분법
  - [쌍곡군](hyperbolic-groups.md): Cayley 그래프의 측지삼각형이 일정한 폭 안에서 얇은 군
  - [군의 증가](growth-of-groups.md): 생성원을 n 번 이하 곱해 얻는 원소의 개수가 자라는 빠르기, 생성집합에 대한 불변성, 멱영군의 다항식 증가 차수, Milnor–Wolf 와 Gromov 의 정리, 중간 증가
    - [등불지기 군](lamplighter-groups.md): 정수 위치의 등불을 켜고 끄며 움직이는 동작의 화환곱, 낱말 길이, 순종이면서 지수 증가, 유한 표시의 부재, 제자리 확률과 경계
    - [Følner 함수](folner-functions.md): 경계 비율 1/n 이하인 유한집합의 최소 크기, 생성원에 대한 불변성, 증가 함수로 아래에서 누르는 Coulhon–Saloff-Coste 부등식, 등불지기 군의 지수 Følner 함수
  - [Garside 정규형](garside-normal-form.md): 땋임군의 원소를 기본 땋임의 거듭제곱과 단순 땋임의 곱으로 유일하게 적는 표준형, 낱말 문제와 켤레 문제의 알고리즘
  - [좌순서 군](left-orderable-groups.md): 왼쪽 곱셈으로 대소가 유지되는 전순서, 양의 원뿔, 꼬임이 없음, 유일곱 성질과 군환의 영인자, Klein 병 군, 실직선 위의 작용, Burns–Hale 정리. 먼저 부분순서를 읽는다
    - [국소적으로 지시 가능한 군](locally-indicable-groups.md): 유한생성 부분군이 모두 Z 위로 가는 군, Klein 병 군의 부분군, 좌순서, 확대에 닫혀 있음, 자유군·꼬임이 없는 멱영군·관계자 하나의 군·매듭군, (2,3,7) 삼각군을 올린 Bergman 의 반례, Higman 의 단위원 정리

## 환과 아이디얼

먼저 읽을 갈래: 군론. 먼저 읽을 것: [합동 산술](modular-arithmetic.md)(정수론 개관). 시작 문서: [환](rings.md).

- [환](rings.md): 덧셈과 곱셈 두 연산을 함께 규정하는 공리계와 정역, 단원, 준동형
  - [군환](group-rings.md): 군의 원소의 형식적 일차결합과 합성곱, 표현과 가군의 대응, 류합이 기저인 중심, 평균 멱등원과 Wedderburn 분해, 첨가 아이디얼과 아벨화, 위수 유한 원소가 주는 영인자
    - [Kaplansky 추측](kaplansky-conjectures.md): 꼬임이 없는 군의 군환에 영인자, 자명하지 않은 단위원, 0 과 1 밖의 멱등원이 없다는 세 진술, 최고차항 비교와 유일곱 군, Promislow 군과 단위원 추측의 Gardam 반례, 멱등원의 대각합
- [아이디얼과 몫환](ideals-quotient-rings.md): 곱셈으로 닫힌 부분군과 그것으로 나눈 환
- [소 아이디얼](prime-ideals.md): 몫이 정역인 아이디얼과 극대 아이디얼의 관계
- [환의 국소화](localization-rings.md): 곱셈 집합의 원소를 가역으로 만드는 분수환
- [체](fields.md): 0 이 아닌 원소가 모두 가역인 가환환과 표수
- [다항식환](polynomial-rings.md): 환 위의 다항식이 이루는 환과 나눗셈 정리
  - [판별식](discriminant.md): 근의 차의 제곱의 곱을 계수로 적은 값, 중근과 실근 개수의 판정, Galois 군이 교대군에 드는 조건
  - [종결식](resultant.md): Sylvester 행렬의 행렬식으로 두 다항식의 공통근을 판정하는 값, 근의 곱 공식과 변수 소거
  - [부분분수 분해](partial-fraction-decomposition.md): 분모의 기약인수 거듭제곱마다 분수 하나로 나누는 분해의 존재와 유일성, 단순근 계수 p(c)/q′(c), 유리함수의 적분
  - [Laurent 다항식](laurent-polynomials.md): 음의 지수를 허용한 다항식의 환, 다항식환의 국소화와 정수의 [군환](group-rings.md), 정역 위에서 가역원이 단항식뿐이라는 것, x + x⁻¹ 의 다항식인 대칭 Laurent 다항식
    - [형식적 Laurent 급수](formal-laurent-series.md): 음의 지수 항을 유한 개 허용한 급수의 체, 차수가 이산부값이라는 것과 k[[t]] 의 분수체, 로그 미분의 유수가 차수라는 것, [p 진수](p-adic-numbers.md)와 대응. 먼저 멱급수를 읽는다
- [유일분해정역](unique-factorization-domains.md): 기약원 분해가 순서를 빼고 하나인 정역과 Gauss 보조정리
  - [유클리드 정역](euclidean-domains.md): 나머지가 줄어드는 나눗셈이 되는 정역과 Bézout 항등식
  - [유리근 정리](rational-root-theorem.md): 정수 계수 다항식의 유리수 근을 계수의 약수로 줄이는 정리, 삼차 이하 기약성과 정수적으로 닫힌 정역
- [원시다항식의 Gauss 보조정리](gauss-lemma-polynomials.md): 원시다항식의 곱이 원시라는 정리, 유리수 계수 인수분해를 정수 계수로 옮기기와 R[x] 의 유일분해
- [Eisenstein 판정법](eisenstein-criterion.md): 계수를 소수 하나로 나누어 정수 계수 다항식이 유리수 위에서 기약임을 보이는 조건과 원분다항식의 기약성
- [Noether 환](noetherian-rings.md): 아이디얼의 오름사슬 조건과 Hilbert 기저정리
  - [Gröbner 기저](groebner-bases.md): 나눗셈의 나머지가 하나로 정해지는 아이디얼의 생성원, S 다항식과 Buchberger 알고리즘, 사전식 순서의 소거 정리
    - [Gröbner 부채](groebner-fans.md): 가중치 공간을 축소 Gröbner 기저마다 뿔로 나눈 부채, 초기형식과 Gröbner 뿔, 축소 기저의 유한성, 주 아이디얼의 Newton 다면체 법선 부채, 벽을 지나며 기저를 바꾸는 Gröbner 걷기. 먼저 볼록 다면체를 읽는다
      - [열대 다양체](tropical-varieties.md): 해 집합을 좌표 크기의 로그로 본 꺾인 선, 초기 아이디얼에 단항식이 없는 가중치, 열대 기저, 값매김과 Kapranov 정리, 균형 조건. 먼저 계산 개관의 max-plus 대수를 읽는다
- [Krull 차원](krull-dimension.md): 소 아이디얼 사슬의 길이로 잰 차원과 높이 정리
  - [Hilbert 함수](hilbert-functions.md): 차수마다 남는 동차 다항식의 수, 유리 Hilbert 급수와 큰 차수의 Hilbert 다항식, 극의 차수로 읽는 차원과 분자의 값으로 읽는 차수

## 가군과 호몰로지 대수

먼저 읽을 갈래: 환과 아이디얼. 시작 문서: [가군](modules.md).

- [가군](modules.md): 환이 작용하는 아벨군과 자유가군, 생성계
- [Smith 표준형](smith-normal-form.md): PID 성분 행렬을 행 연산과 열 연산으로 옮긴 대각형, 나눗셈 사슬을 이루는 불변인자, 소행렬식의 최대공약수로 본 유일성
- [PID 위의 유한생성 가군](finitely-generated-modules.md): 순환가군의 직합 분해와 그 유일성
- [완전열](exact-sequences.md): 상과 핵이 맞물린 사슬, 짧은 완전열과 뱀 보조정리
- [사슬 복합체](chain-complexes.md): 합성이 0 인 가군의 열과 호몰로지
- [텐서곱](tensor-products.md): 쌍선형 사상을 선형 사상으로 바꾸는 보편성질
  - [평탄 가군](flat-modules.md): 텐서곱이 단사를 보존하는 가군, Tor 판정과 주 아이디얼 정역 위의 비틀림 없음, 유한표시이면 사영, Lazard 정리
- [Nakayama 보조정리](nakayama-lemma.md): 국소환 위의 유한생성 가군을 잉여체로 내려 읽는 보조정리
- [사영가군](projective-modules.md): 들어 올리기 성질과 국소적 자유성, Quillen–Suslin 정리
  - [Morita 동치](morita-equivalence.md): 가군 범주가 동치인 두 환, 사영 생성원의 자기준동형환으로 판정하는 Morita 정리, 환과 행렬환의 동치와 보존되는 성질. 먼저 자연변환을 읽는다
- [단사가군](injective-modules.md): 부분가군 위 사상의 확장 성질, Baer 판정과 단사 포락
- [유도 함자](derived-functors.md): 완전성의 실패를 재는 Tor 와 Ext 의 구성

## 가환환론

먼저 읽을 갈래: 가군과 호몰로지 대수. 먼저 읽을 것: [Riemann–Roch 정리](riemann-roch.md)(복소해석 개관). 시작 문서: [정칙 국소환](regular-local-rings.md).

- [정칙 국소환](regular-local-rings.md): 차원과 접공간 차원이 같은 국소환과 Serre 의 호몰로지 판정
  - [Hilbert–Samuel 중복도](hilbert-samuel-multiplicity.md): 국소환을 극대 아이디얼의 거듭제곱으로 나눈 몫의 길이가 차원만큼의 차수로 느는 다항식의 최고차 계수, 초곡면에서 가장 낮은 항의 차수, Nagata 의 정칙성 판정과 Cohen–Macaulay 판정
- [이산부값환](discrete-valuation-rings.md): 차원 1 의 정칙 국소환과 원소의 표준형
- [Dedekind 정역](dedekind-domains.md): 아이디얼이 소 아이디얼의 곱으로 유일하게 분해되는 정역
  - [Iwasawa 대수](iwasawa-algebra.md): p 진 정수 계수 멱급수환과 유한생성 가군의 구조 정리
- [Cohen–Macaulay 환](cohen-macaulay-rings.md): 깊이와 차원이 같은 국소환과 박힌 성분의 부재
- [Gorenstein 환](gorenstein-rings.md): 유형이 1 인 환과 표준 가군의 자유성
  - [Macaulay 역계](macaulay-inverse-systems.md): 다항식 하나를 소멸시키는 미분 연산자의 아이디얼, XYZ 와 (x², y², z²), 차수가 있는 Artin Gorenstein 몫환과 형식의 대응, Hilbert 함수의 대칭, 생성원이 다섯인 X² + Y² + Z² 의 예, Apolarity 보조정리
    - [Waring 계수](waring-rank.md): 형식을 일차식 거듭제곱의 합으로 쓰는 최소 항 수, XY 의 두 제곱, Apolarity 보조정리, 이진 형식의 Sylvester 정리, 단항식의 계수, 일반 형식의 계수
- [완전교차환](complete-intersection-rings.md): 정칙 국소환을 정칙열로 나눈 몫과 Betti 수의 증가
- [Koszul 복합체](koszul-complex.md): 원소열로 만든 사슬 복합체와 정칙열 판정
- [Hilbert syzygy 정리](hilbert-syzygy-theorem.md): 다항식환 위 차수가 있는 가군의 길이 n 이하 자유 분해, 차수별 Betti 수와 Hilbert 급수의 분자, Auslander–Buchsbaum 공식
- [Castelnuovo–Mumford 정칙성](castelnuovo-mumford-regularity.md): Betti 수의 차수에서 단계를 뺀 값의 최댓값, Hilbert 함수가 다항식이 되는 차수, 점 집합의 상한과 국소 코호몰로지에 의한 기술
  - [Nₚ 성질](property-np.md): 곡선의 아이디얼이 이차식으로 생성되고 분해의 처음 p 단계가 선형이라는 조건, 차수 2g+1+p 이상이면 성립한다는 Green 의 정리, Koszul 코호몰로지와 Betti 수, 표준 곡선의 Green 추측과 Petri 정리
  - [일반 초기 아이디얼](generic-initial-ideals.md): 좌표를 일반적으로 바꾼 뒤의 선두항 아이디얼, 강안정성, 정칙성과 사영 차원을 보존하는 Bayer–Stillman 정리, Eliahou–Kervaire 분해
  - [Hilbert–Burch 정리](hilbert-burch-theorem.md): 길이 2 의 자유 분해를 갖는 몫의 아이디얼이 (n+1)×n 행렬의 최대 소행렬식으로 생성된다는 정리, 세 점의 아이디얼 (xy, yz, zx) 와 관계 행렬, 여차원 2 의 Cohen–Macaulay 몫, 생성원이 둘인 완전교차
    - [Eagon–Northcott 복합체](eagon-northcott-complex.md): 최대 소행렬식 아이디얼의 자유 분해, 2×3 행렬의 세 소행렬식과 두 관계, 깊이 f − g + 1 일 때의 완전성, Koszul 복합체와 Hilbert–Burch 분해를 특수한 경우로 포함, 일차식 행렬의 선형 분해
  - [Buchsbaum–Eisenbud 구조 정리](buchsbaum-eisenbud-structure-theorem.md): 높이 3 의 Gorenstein 아이디얼이 홀수 크기 교대 행렬의 Pfaffian 으로 생성된다는 정리, (x², y², z²) 와 xyz 를 더한 아이디얼의 소클, 자기 쌍대 분해, 교대 행렬의 계수로 보는 생성원 개수의 홀수성, Hilbert–Burch 정리와 비교, 타원 정규 오차곡선
- [국소 코호몰로지](local-cohomology.md): 아이디얼로 소멸되는 부분의 유도 함자와 소멸 차수
- [Hartshorne–Lichtenbaum 소멸 정리](hartshorne-lichtenbaum.md): 최고차 국소 코호몰로지의 소멸 판정과 산술 랭크의 하한
- [Artin–Rees 보조정리](artin-rees-lemma.md): 부분가군 위에서 아이디얼 진 거름 둘이 몇 단계 차이로 같다는 보조정리, Rees 대수를 쓴 증명, Krull 교차정리와 매끄러운 함수 싹의 반례
- [집합론적 완전교차](set-theoretic-complete-intersection.md): 여차원과 같은 개수의 방정식으로 잘리는 대수집합

## 체와 Galois 이론

먼저 읽을 갈래: 환과 아이디얼. 시작 문서: [체의 확대](field-extensions.md).

- [체의 확대](field-extensions.md): 확대를 벡터 공간으로 보는 차수와 대수적 원소의 최소다항식
  - [나눗셈 대수](division-algebras.md): 체의 비가환 일반화와 실수 위의 분류
    - [반단순환](semisimple-rings.md): 모든 가군이 단순가군의 직합으로 갈라지는 환, 보충 부분가군, Schur 보조정리, 나눗셈환 위 행렬환의 곱이라는 Wedderburn–Artin 정리, Maschke 정리와 군환. 먼저 가군을 읽는다
      - [Jacobson 근기](jacobson-radical.md): 모든 단순가군을 소멸시키는 원소의 아이디얼, 1−sr 의 가역성 판정, 멱영 아이디얼과 Artin 환의 멱영성, Artin 환이 반단순인 것과 근기가 0 인 것의 동치. 먼저 Nakayama 보조정리를 읽는다
        - [Artin 환](artinian-rings.md): 아이디얼의 내림사슬 조건, 소 아이디얼이 모두 극대라는 것, 극대 아이디얼의 유한성, 합성열과 길이, Hopkins–Levitzki 정리와 Akizuki 정리, 국소 Artin 환의 곱으로 나누는 분해. 먼저 Noether 환을 읽는다
          - [Krull–Schmidt 정리](krull-schmidt-theorem.md): 유한 길이 가군을 직기약 조각으로 나누는 방법의 유일성, Fitting 보조정리와 국소 자기준동형환, Dedekind 정역의 반례
      - [Jacobson 밀도 정리](jacobson-density-theorem.md): 단순가군 위의 환의 작용이 유한 개의 일차독립인 원소에서 모든 선형사상을 흉내 낸다는 정리, 원시환의 특성화와 단순 Artin 환의 구조
  - [Witt 환](witt-ring.md): 이차형식을 쌍곡형식을 법으로 모은 환과 기본 아이디얼의 여과
  - [초월차수](transcendence-degree.md): 대수적으로 독립인 원소의 최대 개수, 교환 정리와 대수적으로 닫힌 체의 분류, 다양체의 차원
    - [Lüroth 정리](luroth-theorem.md): k 와 k(t) 사이의 체가 유리함수 하나로 생성된다는 정리, 유리함수의 차수와 확대 차수, k(t) 의 자기동형군 PGL₂(k), 유한군의 고정체, 두 변수와 세 변수의 차이
  - [Noether 정규화](noether-normalization.md): 유한생성 대수를 다항식환 위의 유한 확대로 만드는 정리, 약한 영점 정리
- [분리 확대](separable-extensions.md): 최소다항식의 근이 겹치지 않는 확대, 도함수 판정과 완전체, 분리 차수와 순비분리 확대
- [정규 확대](normal-extensions.md): 기약다항식의 근을 모두 포함하는 확대, 분해체 판정과 정규 폐포, 정규성이 탑에서 전이되지 않는 예
- [원시원소 정리](primitive-element-theorem.md): 유한 분리 확대가 원소 하나로 생성된다는 정리, 중간체가 유한개라는 판정과 비분리 확대의 반례
- [유한체](finite-fields.md): 원소 개수가 소수 거듭제곱인 체의 존재와 유일성, 곱셈군의 순환성
  - [Chevalley–Warning 정리](chevalley-warning-theorem.md): 차수의 합이 변수 수보다 작은 유한체 위 연립방정식의 공통근 개수가 표수의 배수라는 정리, a^(q−1) 로 센 지시 다항식의 합, Warning 의 둘째 정리와 준대수적 닫힘
  - [대수적 폐포](algebraic-closure.md): 모든 다항식의 근을 담는 가장 작은 대수적 확대, Zorn 보조정리에 의한 존재와 동형을 빼고의 유일성
    - [Puiseux 급수](puiseux-series.md): 분수 지수 급수의 체가 표수 0 에서 k((t)) 의 대수적 폐포라는 Newton–Puiseux 정리, Newton 다각형으로 근의 첫 항을 고르는 알고리즘, 순환 Galois 군, 표수 p 의 Artin–Schreier 반례. 먼저 형식적 Laurent 급수와 Newton 다각형(정수론 개관)을 읽는다
      - [Hahn 급수](hahn-series.md): 지주가 정렬된 실수·유리수 지수 급수의 체, 곱셈 계수의 유한성, Neumann 보조정리로 만드는 역원, 대수적으로 닫힌 체와 나눗셈이 되는 값군일 때의 대수적 닫힘, 표수 p 의 Artin–Schreier 근, 실폐체가 되는 순서. 먼저 서수를 읽는다
- [오류정정부호](error-correcting-codes.md): 유한체 위의 선형 부호와 최소 거리
  - [Hamming 부호](hamming-codes.md): 검사 행렬의 열을 0 이 아닌 이진 벡터 전부로 둔 [2ʳ−1, 2ʳ−1−r, 3] 부호, 신드롬이 오류 위치의 번호, 완전 부호, 확장 부호와 단체 부호
  - [Mathieu 군](mathieu-groups.md): 길이 24 의 이진 부호가 갖는 자기동형군, 다중추이 산재 단순군 다섯
- [Galois 이론](galois-theory.md): 중간체와 Galois 군의 부분군이 짝지어지는 대응
  - [미분 Galois 이론](differential-galois-theory.md): 선형 미분방정식의 가해성을 선형 대수군으로 판정
  - [에탈 기본군](etale-fundamental-group.md): 유한 에탈 덮개를 분류하는 유한위상군
  - [삼차방정식](cubic-equation.md): 이차항을 지우는 치환과 근을 두 수의 합으로 두는 치환으로 얻는 Cardano 공식, 세 근과 판별식, 실근이 셋일 때 복소수를 거쳐야 하는 기약 경우, 삼배각 공식 풀이
  - [사차방정식](quartic-equation.md): 양변을 완전제곱으로 만드는 Ferrari 의 방법, 분해 삼차방정식, 근을 두 쌍으로 나누는 세 방법과 S₄/V₄
  - [Abel–Ruffini 정리](abel-ruffini-theorem.md): 근호 확대와 Galois 군의 가해성의 동치, 5차 이상 일반 다항식에 근의 공식이 없다는 정리와 x⁵−6x+3
  - [실폐체](real-closed-fields.md): 양수가 제곱이고 홀수 차수 다항식이 근을 갖는 순서체, [대수학의 기본정리](fundamental-theorem-of-algebra.md)의 대수적 증명과 Tarski–Seidenberg 양화사 소거
  - [정규 기저 정리](normal-basis-theorem.md): 유한 Galois 확대가 원소 하나의 켤레로 된 기저를 갖는다는 정리, 정칙 표현과의 동형, 유한체와 무한체의 증명
- [Hilbert 기약성 정리](hilbert-irreducibility-theorem.md): 매개변수 다항식에 유리수를 대입해도 기약성과 Galois 군이 남는 값이 얇은 집합 밖에 있다는 정리
  - [Noether 문제](noether-problem.md): 변수를 맞바꾸는 군의 고정체가 순수 초월 확대인지, 긍정이면 유리수체 위에서 실현된다는 것과 위수 47 의 반례
- [작도 가능한 수](constructible-numbers.md): 자와 컴퍼스로 그리는 길이가 제곱근 탑의 수라는 판정, 세 고전 문제와 Gauss–Wantzel 정리
  - [종이접기 작도](origami-constructions.md): 접기 한 번으로 삼차방정식을 푸는 작도, 차수 2 와 3 의 확대 탑이라는 판정, 각의 삼등분과 Pierpont 소수의 정다각형
- [Artin 의 고정체 정리](artin-fixed-field-theorem.md): 자기동형의 유한군이 고정하는 체 위의 차수가 군의 위수라는 정리, Dedekind 의 지표 독립과 대칭 유리함수
  - [역 Galois 문제](inverse-galois-problem.md): 유한군을 유리수체 위의 Galois 군으로 실현하는 문제, 아벨군과 대칭군의 실현, Noether 문제와 가해군
- [Artin–Schreier 이론](artin-schreier-theory.md): 표수 p 에서 차수 p 순환확대의 생성원과 분류
- [Witt 벡터](witt-vectors.md): 고스트 성분과 덧셈 다항식, 표수 p 완전환의 표수 0 올림

## 코호몰로지와 K 이론

먼저 읽을 갈래: 가군과 호몰로지 대수, 체와 Galois 이론. 먼저 읽을 것: [코호몰로지](cohomology.md)(위상 개관). 시작 문서: [군 코호몰로지](group-cohomology.md).

- [군 코호몰로지](group-cohomology.md): 자명한 가군에서 유도한 함자와 저차 항이 분류하는 확대
  - [Tate 코호몰로지](tate-cohomology.md): 노름 사상으로 음의 차수까지 이은 코호몰로지와 Herbrand 몫
- [Hilbert 정리 90](hilbert-theorem-90.md): 순환 확대에서 노름이 1 인 원소가 켤레의 비로 쓰인다는 정리
- [Kummer 이론](kummer-theory.md): 1 의 거듭제곱근을 가진 체에서 지수가 같은 아벨 확대의 분류
- [Galois 코호몰로지](galois-cohomology.md): 절대 Galois 군의 연속 코사슬로 정의한 코호몰로지, Kummer 열과 형식의 분류, 국소 쌍대성
- [Milnor K 이론](milnor-k-theory.md): 곱셈군의 텐서곱을 a⊗(1−a) 로 나눈 군과 Galois 코호몰로지로 가는 노름 잉여 동형
- [Grothendieck 군](grothendieck-group.md): 가환 모노이드에 형식적인 차를 더한 아벨군, 보편성질과 안정 동치
- [대수적 K 이론](algebraic-k-theory.md): 사영가군의 동형류에서 나오는 고차 불변량
  - [Bloch 군](bloch-group.md): 다섯 항 관계로 나눈 군과 Borel 조절자

## 대수다양체

먼저 읽을 갈래: 환과 아이디얼. 시작 문서: [대수다양체](algebraic-varieties.md).

- [대수다양체](algebraic-varieties.md): 다항식의 해집합과, 해집합을 근기 아이디얼에 대응시키는 영점정리
- [Hilbert 영점 정리](hilbert-nullstellensatz.md): 해가 없는 방정식계가 1 을 만든다는 정리, 약한 꼴과 Rabinowitsch 기법으로 얻는 강한 꼴, 차수의 상한
  - [0 차원 아이디얼](zero-dimensional-ideals.md): 해가 유한 개인 방정식계의 아이디얼, 몫의 차원으로 세는 해의 개수, 곱셈 행렬의 고윳값으로 해를 읽는 Stickelberger 정리와 모양 보조정리
    - [FGLM 알고리즘](fglm-algorithm.md): 한 순서의 Gröbner 기저로 계산한 나머지들의 일차 관계를 작은 단항식부터 찾아 다른 순서의 기저를 만드는 변환, 해의 개수 D 에 대한 O(nD³) 비용
    - [Bernstein–Kushnirenko 정리](bernstein-kushnirenko.md): 0 이 아닌 좌표의 해의 개수를 Newton 다면체의 혼합부피로 세는 정리, Bézout 수와 차이, 초기형식으로 쓴 등호 조건, 혼합 세분과 다면체 호모토피
      - [호모토피 연속법](homotopy-continuation.md): 근을 아는 쉬운 계에서 출발해 경로를 따라 모든 근을 구하는 수치 방법, 예측-교정법, 감마 기법, 다면체 호모토피의 경로 수
      - [희소 종결식](sparse-resultant.md): 지지집합이 정해진 n+1 개 다항식의 공통근 조건을 적은 다항식, 계수에 대한 차수가 혼합부피인 것, A-종결식과 Newton 다면체
  - [Positivstellensatz](positivstellensatz.md): 실수 부등식계에 해가 없는 것과 제곱합으로 −1 을 만드는 항등식의 동치, 실영점 정리, Motzkin 다항식, 콤팩트 집합 위의 Schmüdgen 과 Putinar 표현, 반정부호 계획법으로 찾는 제곱합. 먼저 실폐체를 읽는다
- [사영다양체](projective-varieties.md): 동차좌표로 넓힌 공간 위의 대수적 집합과 완비성
  - [Veronese 매장](veronese-embedding.md): 점을 d 차 단항식 전부의 값으로 보내는 사상, 원뿔곡선이 초평면 단면이 되는 Veronese 곡면, 차수 dⁿ, 대칭 행렬의 2×2 소행렬식 방정식, 두 점을 잇는 직선들이 채우는 삼차 초곡면과 Severi 정리
    - [유리 정규 곡선](rational-normal-curves.md): 사영직선을 d 차 단항식으로 보낸 곡선, 꼬인 삼차곡선과 세 이차식, 2×d 행렬의 소행렬식, 초평면에 들지 않는 곡선의 최소 차수, Eagon–Northcott 선형 분해, d+3 개의 점을 지나는 유일한 곡선
      - [최소 차수 다양체](varieties-of-minimal-degree.md): 초평면에 들지 않는 기약 다양체의 차수 하한 codim + 1, 유리 정규 두루마리, 이차 초곡면·Veronese 곡면·두루마리로 나누는 del Pezzo–Bertini 분류, 2×2 소행렬식 방정식과 선형 분해
    - [할선 다양체](secant-varieties.md): 다양체 위 r 개 점이 펼치는 부분공간의 합집합, 기대 차원과 결손, 삼차 초곡면인 Veronese 곡면의 할선 다양체, Terracini 보조정리, Waring 계수와 관계, Severi 정리
      - [Alexander–Hirschowitz 정리](alexander-hirschowitz-theorem.md): 일반 형식의 Waring 계수가 계수 세기로 정해진다는 정리, 일반적인 점에서 이중점을 갖는 초곡면의 기대 차원, 이차형식과 네 예외, Horace 방법
  - [Segre 매장](segre-embedding.md): 두 사영공간의 곱을 좌표의 곱으로 묻는 사상, 이차곡면 xw = yz, 계수 1 행렬과 2×2 소행렬식 방정식, 차수 C(m+n, m), 곱공간의 사영성과 텐서의 계수
  - [Chow 정리](chow-theorem.md): 사영공간의 해석적 부분집합이 동차다항식의 영점이라는 정리, y = eˣ 가 대수곡선이 아닌 이유, 원뿔로 하는 증명, 정칙사상의 대수성, GAGA. 복소해석 개관의 정칙함수를 먼저 읽는다
  - [아벨 다양체](abelian-varieties.md): 군 구조를 갖춘 완비 다양체와 강체성에서 따라 나오는 교환성
    - [Kummer 곡면](kummer-surfaces.md): 아벨 곡면을 x 와 −x 로 묶은 몫, 2 등분점 16 개가 주는 보통 이중점, 종수 2 Jacobi 다양체의 2Θ 사상으로 얻는 사차곡면과 16₆ 배치, 부풀림이 주는 Euler 표수 24 의 K3 곡면과 Nikulin 정리. 복소해석 개관의 Jacobi 다양체를 먼저 읽는다
  - [토릭 다양체](toric-varieties.md): 격자의 뿔과 부채로 정해지는 다양체, 궤도와 뿔의 대응, 다면체의 격자점과 단면의 차원
    - [토릭 아이디얼](toric-ideals.md): 변수에 단항식을 대입하는 사상의 핵, 정수 영공간 벡터의 이항식 생성, 격자 기저 아이디얼의 포화, 이항식 Gröbner 기저와 [Graver 기저](graver-basis.md), Markov 기저와 Conti–Traverso 정수 계획법. 먼저 Gröbner 기저를 읽는다
- [교차 이론](intersection-theory.md): 부분다양체의 교차를 중복도로 세는 Chow 환, Bézout 정리와 코호몰로지의 컵곱
- [Cayley–Bacharach 정리](cayley-bacharach-theorem.md): 두 삼차곡선의 아홉 교점 가운데 여덟을 지나는 삼차곡선이 아홉째도 지난다는 정리, 독립 조건과 Bézout 정리, Pascal 정리와 타원곡선의 결합법칙
- [부풀림](blow-ups.md): 곡면의 한 점을 방향들의 사영직선으로 바꾸는 구성, 고유 변환과 중복도, E² = −1 과 표준류 K + E, 곡선 특이점 풀기, Castelnuovo 수축 정리와 쌍유리 사상의 분해
  - [평면 곡선 특이점](plane-curve-singularities.md): 다항식 곡선이 매끄럽지 않은 점, 중복도와 가지, Puiseux 매개화와 특성, 특성이 위상 꼴을 정한다는 Zariski 정리와 반복 원환면 매듭, δ 불변량과 Milnor 수, 종수 공식. 먼저 Puiseux 급수를 읽는다
- [딸림 공식](adjunction-formula.md): 곡면 위 곡선의 표준류를 곡면의 표준류와 곡선 자신으로 적는 식, 평면곡선의 종수 (d − 1)(d − 2)/2 와 잔류로 얻는 1 형식, 산술 종수, 초곡면의 표준다발, 유리곡선의 자기교차수. 복소해석 개관의 Riemann–Roch 정리를 먼저 읽는다
  - [Cremona 군](cremona-group.md): 사영평면의 쌍유리 자기사상이 이루는 군, 표준 이차 변환 (yz : xz : xy) 를 세 점의 부풀림과 세 직선의 수축으로 적는 법, Noether 방정식, Noether–Castelnuovo 정리, de Jonquières 변환
  - [Hodge 지표 정리](hodge-index-theorem.md): 사영곡면의 교차형식이 풍부한 류 하나만 양의 방향으로 갖는다는 정리, 부호수 (1, ρ − 1), 부등식 (D·H)² ≥ D²H², Castelnuovo–Severi 부등식과 유한체 위 곡선의 점 개수, 수축되는 곡선의 음정부호성
  - [Serre 쌍대성](serre-duality.md): 높은 차수 코호몰로지를 표준다발과 이루는 짝의 낮은 차수 코호몰로지의 쌍대로 바꾸는 정리, Riemann 구에서 유수로 하는 짝, 곡선과 곡면의 h¹, Hodge 수의 대칭, 쌍대 층. 위상 개관의 층 코호몰로지를 먼저 읽는다
  - [풍부한 선다발의 수치 판정법](ampleness-criteria.md): 선다발이 매장을 주는지를 교차수로 가르는 정리들, 한 점에서 부풀린 사영평면의 aH − bE 와 원뿔곡선이 주는 삼차 곡면, nef 원뿔과 풍부 원뿔, Nakai–Moishezon, Kleiman, Seshadri 판정법과 Mumford 의 예, Serre 소멸. 복소해석 개관의 Kodaira 매장 정리를 먼저 읽는다
    - [Zariski 분해](zariski-decomposition.md): 곡면의 유효 인자를 nef 인 양의 부분과 교차행렬이 음정부호인 음의 부분으로 나누는 분해, H + 2E 의 단면이 모두 2mE 를 고정 성분으로 갖는 계산, 존재와 유일성, 단면의 동형, 부피 P², 단면환의 유한 생성
    - [Seshadri 상수](seshadri-constants.md): 점을 지나는 곡선과 이루는 교차수를 중복도로 나눈 값의 하한, 부풀림의 nef 경계, 상한과 Ein–Lazarsfeld 정리, 일반적인 r 점의 Nagata 추측과 제곱수 경우, Hilbert 제14문제의 반례
- [삼차곡면](cubic-surfaces.md): 사영공간의 삼차 동차식이 정하는 곡면, 매끄러우면 직선이 27 개라는 Cayley–Salmon 정리, 여섯 점을 부풀린 사영평면 모형, Picard 격자와 E₆ 근계, 삼중접평면 45 개, [Hasse 원리](hasse-principle.md)의 실패
  - [del Pezzo 곡면](del-pezzo-surfaces.md): 반표준다발이 풍부한 곡면, 일반 위치의 r 점을 부풀린 사영평면과 차수 9 − r, 차수별 모형, (−1) 곡선 27, 56, 240 과 근계 E₆, E₇, E₈, 차수 2 의 이중 덮개와 사차곡선의 이중접선 28 개
    - [Fano 다양체](fano-varieties.md): 반표준다발이 풍부한 매끄러운 사영 다양체, 차수 d 초곡면의 Fano 조건과 지수, 구조층 코호몰로지의 소멸과 단일 연결성, Mori 의 유리곡선과 유리 연결성, Kobayashi–Ochiai 정리, 차원 1, 2, 3 의 1, 10, 105 족과 유계성, [Kähler–Einstein 계량](kahler-einstein-metrics.md)의 존재. 복소해석 개관의 Kodaira 매장 정리를 먼저 읽는다
      - [삼차원 Fano 다양체](fano-threefolds.md): Picard 수 1 인 17 족의 Iskovskikh 분류와 지수·차수·종수, Mukai 의 등질공간 단면, Picard 수 2 이상 88 족의 Mori–Mukai 분류, 삼차와 사차 초곡면의 비유리성과 Lüroth 문제
- [선직곡면](ruled-surfaces.md): 곡선 위의 사영직선 다발, 계수 2 벡터다발의 사영화, 가장 음인 단면의 자기교차수 −e, 표준류와 K² = 8(1 − g), q = g 와 [Kodaira 차원](kodaira-dimension.md) −∞, Nagata 정리, 기본 변환. 미분기하 개관의 벡터다발을 먼저 읽는다
- [Hirzebruch 곡면](hirzebruch-surfaces.md): 사영직선 위의 사영직선 다발 Fₙ, 네 반직선의 부채, 자기교차수 −n 의 단면과 동형류의 구별, Picard 군과 K² = 8, 기본 변환, 극소 유리곡면, 짝홀에 따른 미분동형 유형
- [Noether–Lefschetz 정리](noether-lefschetz-theorem.md): P³ 의 차수 4 이상 매우 일반적인 곡면의 Picard 군이 평면 단면으로 생성된다는 정리, 직선을 갖는 곡면의 여차원 d − 3, Hodge 이론적 증명, Green–Voisin 의 여차원 하한, 차수 3 이하의 실패. 위상 개관의 Lefschetz 초평면 정리와 복소해석 개관의 Lefschetz (1,1) 정리를 먼저 읽는다
- [극소 모형 프로그램](minimal-model-program.md): 표준다발과 음으로 만나는 곡선을 수축해 극소 모형이나 Mori 올뭉치에 이르는 절차, 두 점을 부풀린 사영평면의 두 끝 모형, Kodaira 차원이 0 이상일 때의 유일성, Mori 원뿔 정리와 극선, 인자·올뭉치·작은 수축과 꽃잎 변환, Birkar–Cascini–Hacon–McKernan 정리. 복소해석 개관의 Kodaira 차원을 먼저 읽는다
  - [Flop](flops.md): 표준인자와 교차수가 0 인 곡선을 떼어 내고 다른 곡선으로 바꿔 끼우는 쌍유리 변환, 원뿔 xy = zw 의 두 작은 분해와 Atiyah flop, 법다발 O(−1)⊕O(−1), 인자와 이루는 교차수 −1 과 1, 정사각형 뿔의 두 쪼개기, 극소 모형을 잇는 Kawamata 정리, Betti 수와 유도 범주의 보존
- [Desargues 정리](desargues-theorem.md): 한 점에서 원근인 두 삼각형의 대응하는 변의 교점이 한 직선 위에 있다는 정리, 공간 안의 평면과 나눗셈환 좌표화의 동치, Moulton 평면
- [Pascal 정리](pascal-theorem.md): 원뿔곡선에 내접한 육각형의 마주 보는 변의 교점이 한 직선 위에 있다는 정리, Braikenridge–Maclaurin 역과 Brianchon 쌍대
  - [Pappus 정리](pappus-theorem.md): 두 직선 위의 점 여섯 개로 만든 세 교점이 한 직선 위에 있다는 정리, 나눗셈환의 곱셈 교환법칙과 동치, Desargues 정리를 함의하는 Hessenberg 정리
- [대수군](algebraic-groups.md): 다항식 사상으로 곱이 주어진 다양체와 반단순군의 분류

## Lie 이론과 표현론

먼저 읽을 갈래: 군론, 대수다양체. 시작 문서: [Lie 대수](lie-algebras.md).

- [Lie 대수](lie-algebras.md): 교대 쌍선형 괄호와 Jacobi 항등식, 가해·반단순의 구분
  - [Engel 정리](engel-theorem.md): 멱영 행렬로 된 Lie 대수가 공통 영벡터를 가져 한꺼번에 엄격 상삼각이 된다는 정리, ad-멱영과 멱영의 동치
    - [Lie 정리](lies-theorem.md): 복소 가해 Lie 대수가 공통 고유벡터를 가져 한꺼번에 상삼각이 된다는 정리, 실수와 양의 표수의 반례
  - [Baker–Campbell–Hausdorff 공식](baker-campbell-hausdorff.md): 두 행렬 지수의 곱을 지수 하나로 쓸 때의 지수를 교환자의 급수로 적는 공식, 교환자가 중심에 있는 경우와 위삼각 단위 행렬군, 수렴 반지름, 분할 근사의 오차
    - [Zassenhaus 공식](zassenhaus-formula.md): 합의 지수를 두 지수와 거듭된 교환자의 지수의 곱으로 쪼개는 전개, C₂ 와 C₃, Heisenberg 대수에서 끝나는 곱, [Lie–Trotter 곱 공식](lie-trotter-formula.md)의 1/m 오차
  - [Clifford 대수](clifford-algebras.md): 벡터의 제곱을 이차형식으로 놓은 결합대수와 직교군의 이중덮개
  - [Solovay–Kitaev 정리](solovay-kitaev.md): 조밀한 부분군의 생성원으로 유니터리 군의 원소를 다항 길이로 근사하는 절차
- [Cartan 부분대수](cartan-subalgebras.md): 멱영이고 자기 정규화인 부분대수, 정칙 원소로 만드는 존재 증명, 복소수 위의 켤레 정리와 반단순 Lie 대수의 근공간 분해
- [보편포락대수](universal-enveloping-algebra.md): Lie 괄호를 교환자로 갖는 결합대수, Poincaré–Birkhoff–Witt 기저와 Casimir 원소
  - [양자군](quantum-groups.md): 보편포락대수를 한 변수로 변형한 Hopf 대수와 Yang–Baxter 방정식
- [근계](root-systems.md): 반단순 Lie 대수의 가중치가 이루는 유한 벡터계와 Dynkin 도형의 분류
  - [아핀 Lie 대수](affine-lie-algebras.md): 일반화 Cartan 행렬의 아핀형에 대응하는 무한차원 Lie 대수
  - [Chevalley 기저](chevalley-basis.md): 괄호의 계수가 모두 정수인 근공간 원소의 정규화, 구조상수 ±(r+1), 유한체로 옮긴 Lie 대수
    - [Chevalley 군](chevalley-groups.md): 근 부분군이 생성하는 임의의 체 위의 군, 교환자 공식, 위수 공식, 예외 넷을 뺀 단순성과 Bruhat 분해
      - [뒤틀린 Chevalley 군](twisted-chevalley-groups.md): 도표 대칭과 체 자기동형을 합친 사상의 고정점, 유니터리 군, Suzuki 군과 Ree 군, 위수가 3 의 배수가 아닌 단순군
      - [Steinberg 표현](steinberg-representation.md): 포물 부분군에서 유도한 표현의 교대합으로 정의한 차원 q^N 의 기약표현, 반단순 원소에서만 0 이 아닌 지표값, 포물 부분군이 이루는 복합체의 맨 위 호몰로지
      - [Harish-Chandra 유도](harish-chandra-induction.md): Levi 부분군의 표현을 포물 부분군을 거쳐 유도하는 방법과 그 수반인 절단, 첨점 표현, 기약표현을 첨점 쌍으로 나누는 Harish-Chandra 계열
        - [Alvis–Curtis 쌍대성](alvis-curtis-duality.md): 절단과 유도의 교대합으로 정의한 류함수의 대합, 자명 지표와 Steinberg 지표의 교환, 유도와 교환, 차원의 p 와 서로소인 부분의 보존
    - [Lang–Steinberg 정리](lang-steinberg-theorem.md): 유한체 위 연결 대수군에서 g⁻¹F(g) 가 전사라는 정리, F 안정 켤레류의 유리점과 F 안정 Borel 부분군
      - [Deligne–Lusztig 이론](deligne-lusztig-theory.md): Frobenius 가 고정하지 않는 Borel 부분군에서 만든 다양체의 코호몰로지로 유한 Lie 형 군의 기약 지표를 얻는 구성
        - [멱단 지표](unipotent-characters.md): 자명한 지표의 Deligne–Lusztig 지표에 나타나는 기약 지표, GLₙ 에서 분할과 대응과 차원 공식, Lusztig 계열과 Jordan 분해
        - [Drinfeld 곡선](drinfeld-curve.md): 방정식 xy^q−x^qy=1 의 곡선, SL₂(F_q) 와 원소 q+1 개의 순환군의 작용, 지표별로 가른 코호몰로지에서 나오는 첨점 표현
- [최고무게 가군](highest-weight-modules.md): 최고무게 벡터 하나로 생성되는 가군, Verma 가군과 그 단순 몫, 유한차원이 되는 무게의 판정
- [Harish-Chandra 동형](harish-chandra-isomorphism.md): 보편포락대수의 중심과 Weyl 군 불변 다항식환의 동형, 중심 지표가 같을 조건
- [Weyl 완전가약성 정리](weyl-complete-reducibility.md): 반단순 Lie 대수의 유한차원 표현이 기약표현의 직합이라는 정리와 Casimir 작용소를 쓴 증명
- [Lie 대수 코호몰로지](lie-algebra-cohomology.md): Chevalley–Eilenberg 복합체, 확장의 분류와 반단순 Lie 대수의 Whitehead 보조정리
- [Levi 분해](levi-decomposition.md): 유한차원 Lie 대수를 근기와 반단순 부분대수의 반직곱으로 쪼개는 정리와 Malcev 의 켤레 정리
  - [Ado 정리](ado-theorem.md): 유한차원 Lie 대수가 충실한 유한차원 표현, 곧 행렬 Lie 대수로 실현된다는 정리
- [Coxeter 군](coxeter-groups.md): 반사로 생성된 군의 표시와 길이 함수, Bruhat 순서
  - [Weyl 군](weyl-groups.md): 근에 수직인 초평면의 반사가 생성하는 유한군, Weyl 방 위의 단순 추이적 작용, 가장 긴 원소, 기약 근계별 위수, Chevalley 불변식 정리
  - [삼각군](triangle-groups.md): 내각이 π/p, π/q, π/r 인 삼각형의 반사와 회전, 1/p+1/q+1/r 과 1 의 비교로 갈리는 구면·평면·쌍곡평면, 유한 삼각군의 위수와 정다면체, (2,3,7) 과 Hurwitz 상계
- [Tits 건물](tits-buildings.md): Coxeter 복합체와 같은 꼴의 아파트로 덮이는 단체 복합체, 깃발의 상대 위치로 읽는 Bruhat 분해, Solomon–Tits 정리, Bruhat–Tits 나무
  - [Bruhat–Tits 건물](bruhat-tits-buildings.md): 국소체 위 격자의 류를 꼭짓점으로 둔 아핀 건물, p+1 정칙 나무, 아파트와 Iwahori 부분군, 꼭짓점의 이웃인 구면형 건물, Cartan 분해, 고정점 정리로 얻는 SLₙ 의 극대 콤팩트 부분군 n 개. 정수론 개관의 p 진수와 위상 개관의 CAT(0) 공간을 먼저 읽는다
- [Iwahori–Hecke 대수](iwahori-hecke-algebras.md): Coxeter 군의 군대수에서 생성원의 제곱 관계를 (T−q)(T+1)=0 으로 바꾼 대수, 땋임 관계와 원소마다의 기저, q=1 일 때의 군대수, 유한체 위 일반선형군의 G/B 위 교환 대수라는 Iwahori 정리
- [Weyl 지표 공식](weyl-character-formula.md): 최고 가중치 표현의 지표를 교대합의 비로 적는 공식
  - [구면조화함수](spherical-harmonics.md): 구면 위 Laplace 작용소의 고유함수와 회전군의 기약분해
- [유한 Lie 형 군의 Green 함수](green-functions-finite-groups.md): 멱단 원소 위에서 θ 와 무관한 Deligne–Lusztig 지표의 값, 몫 다양체 위의 Lefschetz 수, 작은 환원군의 Green 함수로 쓰는 지표 공식, 직교 관계, GLₙ 에서 거듭제곱합을 Hall–Littlewood 다항식으로 전개한 계수인 Green 다항식과 Kostka–Foulkes 다항식. 조합론 개관의 Hall–Littlewood 다항식을 먼저 읽는다
- [깃발다양체](flag-varieties.md): 부분공간 사슬의 공간 G/B, Schubert 세포 분해와 유한체 위의 점 개수, Borel 표시
  - [Springer 대응](springer-correspondence.md): 멱영 원소가 속하는 Borel 부분대수의 다양체인 Springer 섬유, 그 꼭대기 코호몰로지에 나타나는 Weyl 군의 기약표현과 멱영 궤도의 짝, GLₙ 의 분할 대응과 Kostka–Foulkes 다항식, Springer 분해의 분해 정리, Green 함수의 대각합 공식. 위상 개관의 편향층을 먼저 읽는다
- [Borel–Weil–Bott 정리](borel-weil-bott.md): 깃다양체 위 직선다발의 층 코호몰로지가 주는 기약표현
  - [Schubert 계산](schubert-calculus.md): 깃다양체의 Schubert 류가 이루는 교차 이론과 곱 규칙
- [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md): Hecke 대수의 두 기저를 잇는 다항식과 중복도 공식
- [범주 O](category-o.md): 최고 가중치 가군이 이루는 범주와 블록 분해
  - [Jantzen 여과](jantzen-filtration.md): Verma 가군의 반변 형식이 퇴화하는 차수로 나눈 감소 여과, 합 공식과 단순성 판정
- [D 가군](d-modules.md): 미분작용소의 환 위의 가군으로 쓴 선형 편미분방정식계, 특성 다양체와 Bernstein 부등식, 홀로노믹 가군과 정칙성, Kashiwara 동치, 정칙 홀로노믹 가군과 편향층을 잇는 de Rham 함자, Bernstein–Sato 다항식. 복소해석 개관의 Riemann–Hilbert 대응과 위상 개관의 편향층을 먼저 읽는다
- [Beilinson–Bernstein 국소화](beilinson-bernstein.md): 가군의 범주와 깃다양체 위 D 가군의 범주의 동치
- [Schur–Weyl 쌍대성](schur-weyl-duality.md): 텐서거듭제곱 위의 일반선형군 작용과 대칭군 작용이 서로의 중심화
- [Specht 가군](specht-modules.md): Young 대각표의 열마다 번호의 차를 곱한 다항식이 펼치는 공간, 분할마다 하나인 대칭군의 기약표현과 분기 규칙
- [Murnaghan–Nakayama 규칙](murnaghan-nakayama-rule.md): 테두리 띠를 떼어 내며 높이의 부호를 더해 대칭군의 지표값을 구하는 규칙, 긴 순환의 값과 p 핵
  - [p 핵](p-cores.md): p 칸 테두리 띠를 다 떼고 남은 도형, 주판과 갈고리 길이로 본 성질, 대칭군의 p 블록을 정하는 Nakayama 추측
  - [Thoma 정리](thoma-theorem.md): 무한 대칭군의 극단 지표를 행 비율과 열 비율의 두 감소수열로 분류하는 정리, 곱셈성, Pólya 빈도 수열을 거친 증명, Young 격자의 조화함수와 정규화된 기약지표의 극한. 조합론 개관의 Pólya 빈도 수열과 Young 격자를 먼저 읽는다
    - [무한 유니터리군의 지표](infinite-unitary-group-characters.md): 유한 개 행과 열 밖에서 단위행렬인 유니터리 행렬군의 극단 지표, 고윳값마다 한 함수를 곱하는 곱셈성, Voiculescu 매개변수와 양쪽 Pólya 빈도 수열에 대한 Edrei 정리, Gelfand–Tsetlin 그래프의 극한
- [Broué 추측](broue-conjecture.md): 결손군이 가환인 블록이 정규화군의 Brauer 대응 블록과 유도 동치라는 추측, 순환 결손군과 대칭군의 경우 증명
- [세포대수](cellular-algebras.md): 세포 기저와 쌍선형형식으로 기약 가군을 분류하는 틀
- [Brauer 대수](brauer-algebras.md): 직교군과 심플렉틱군의 쌍대성을 담는 도형 대수
- [Temperley–Lieb 대수](temperley-lieb-algebras.md): 교차 없는 도형이 기저인 대수와 고리 제거 매개변수
  - [Jones–Wenzl 멱등원](jones-wenzl-idempotents.md): 생성원을 모두 소멸시키는 멱등원과 색칠된 매듭 불변량
  - [분할 대수](partition-algebras.md): 집합의 분할이 기저인 대수와 대칭군의 쌍대성

## 모듈라이와 불변량

먼저 읽을 갈래: 대수다양체, Lie 이론과 표현론. 시작 문서: [모듈라이 공간](moduli-space.md).

- [모듈라이 공간](moduli-space.md): 동형류를 점으로 갖는 공간과 섬세·조대의 구별
  - [Hilbert 스킴](hilbert-scheme.md): Hilbert 다항식이 정해진 닫힌 부분스킴의 모듈라이
  - [대수적 스택](algebraic-stacks.md): 대상과 동형사상을 함께 남긴 군준 범주, 몫 스택과 Deligne–Mumford 스택, Keel–Mori 조대 모듈라이 공간
- [기하 불변량 이론](geometric-invariant-theory.md): 환원적 군의 작용에 따른 몫과 Hilbert–Mumford 판정
  - [벡터다발의 모듈라이 공간](moduli-of-vector-bundles.md): 곡선 위의 안정 벡터다발의 모듈라이와 기울기 조건
    - [Hitchin 올뭉치](hitchin-fibration.md): Higgs 다발을 특성다항식으로 보내는 사상, 스펙트럼 곡선의 Jacobi 다양체인 올과 완전 적분계, 비가환 Hodge 대응
- [Gromov–Witten 불변량](gromov-witten-invariants.md): 안정 사상의 모듈라이 위의 교차수와 가상 기본류
- [양자 코호몰로지](quantum-cohomology.md): 세 점 불변량으로 변형한 컵곱과 결합성이 주는 Witten–Dijkgraaf–Verlinde–Verlinde 방정식

## 정점작용소대수

먼저 읽을 갈래: Lie 이론과 표현론. 시작 문서: [Virasoro 대수](virasoro-algebra.md).

- [Virasoro 대수](virasoro-algebra.md): Witt 대수의 중심 확대와 중심 전하
- [정점작용소대수](vertex-operator-algebras.md): 상태에 장을 대응시키는 공리계와 등급 구조
- [Zhu 대수](zhu-algebra.md): 기약 가군을 유한차원 결합대수의 가군으로 옮기는 몫
- [Schellekens 목록](schellekens-list.md): 중심 전하 24 의 홀로모픽 정점작용소대수 71 개의 분류

## 삼각형과 원의 기하

먼저 읽을 것: 벡터 공간, 내적 공간, 행렬식, 삼각함수, 복소수, 타원곡선, 원뿔곡선(선형대수 개관, 해석 개관, 복소해석 개관, 정수론 개관). 시작 문서: [Menelaus 정리](menelaus-theorem.md).

- [Menelaus 정리](menelaus-theorem.md): 삼각형의 세 변을 지나는 직선이 변을 나누는 부호 있는 비의 곱이 −1 이라는 정리, 직선 x + 2y = 2 의 비 −1/3, 3, 1, 일차함수의 부호 있는 값으로 하는 증명, 곱이 1 인 Ceva 정리와 무게중심 좌표, 삼각형의 세 중심. 먼저 벡터 공간(선형대수 개관)을 읽는다
  - [Varignon 정리](varignon-theorem.md): 사각형의 네 변의 중점이 평행사변형을 이룬다는 정리, 꼭짓점 (0, 0), (4, 0), (4, 2), (0, 1) 의 중점과 대각선의 절반인 변, 넓이 3 과 6, 둘레가 대각선의 합이라는 것, 마름모·직사각형·정사각형의 판정, 공간의 사각형과 사면체
  - [Routh 정리](routh-theorem.md): 세 체바 선분이 가운데에 만드는 삼각형의 넓이를 변의 비로 적는 공식, 세 변을 2:1 로 나눈 1/7, 무게중심 좌표의 행렬식 (xyz − 1)² 으로 하는 증명, Ceva 정리의 유도
  - [삼각형의 Stewart 정리](stewart-theorem.md): 변 위의 점까지 그은 선분의 길이를 변의 길이로 적는 등식, 변 13, 14, 15 의 수선과 중선, 보각과 코사인 법칙으로 하는 증명, Apollonius 의 중선 정리, 각의 이등분선의 길이. 먼저 내적 공간(선형대수 개관)을 읽는다
    - [Steiner–Lehmus 정리](steiner-lehmus-theorem.md): 두 각의 이등분선의 길이가 같으면 이등변삼각형이라는 정리, 변 14, 15, 13 의 이등분선 146.25, 125.83, 167.80, 마주 보는 변이 길수록 이등분선이 짧다는 단조성과 대우로 하는 증명, 중선과 수선의 같은 진술
  - [Napoleon 정리](napoleon-theorem.md): 변 위에 바깥쪽으로 세운 정삼각형의 중심들이 정삼각형이라는 정리, 직각이등변삼각형의 세 중심, 1 의 세제곱근의 일차식으로 하는 증명, 무게중심의 일치, 두 Napoleon 삼각형의 넓이 차, Fermat 점. 먼저 복소수(복소해석 개관)를 읽는다
    - [van Aubel 정리](van-aubel-theorem.md): 사각형의 변 위에 바깥쪽으로 세운 정사각형의 마주 보는 중심을 이은 두 선분이 길이가 같고 수직이라는 정리, 꼭짓점 (0, 0), (4, 0), (4, 2), (0, 1) 의 중심과 길이 √122/2, 중심을 (1 + i)p + (1 − i)q 의 절반으로 적는 항등식 증명, 평행사변형의 정사각형, 삼각형의 경우
      - [Petr–Douglas–Neumann 정리](petr-douglas-neumann-theorem.md): n 각형의 변 위에 꼭지각 2πk/n 의 이등변삼각형을 세우는 작도를 k = 1, …, n − 2 로 한 번씩 하면 정 n 각형이 된다는 정리, 정사각형의 중심과 중점으로 만드는 정사각형, 한 작도가 Fourier 성분 하나를 지운다는 계산, Napoleon 정리와 van Aubel 정리의 경우, 순환행렬. 먼저 이산 Fourier 변환(해석 개관)을 읽는다
- [원주각 정리](inscribed-angle-theorem.md): 원 위의 점에서 현을 바라본 각이 중심각의 절반이라는 정리, 반지름 5 인 원에서 45° 와 135°, 이등변삼각형으로 하는 증명, Thales 정리, 한 원 위의 네 점과 유향각, 접선과 현의 각
  - [나비 정리](butterfly-theorem.md): 한 현의 중점을 지나는 다른 두 현의 끝점을 엇갈려 이으면, 이은 두 선분이 처음 현과 만나는 두 점이 중점에서 같은 거리에 있다는 정리, 중심 (0, 1), 반지름 √5 인 원에서 두 선분이 x 축과 만나는 점 ±1/2, 교차하는 현의 곱과 네 쌍의 닮은 직각삼각형으로 하는 증명, 중점이 아닌 점 M 이 현을 a, b 로 나눌 때 M 에서 두 교점까지의 거리 x, y 가 따르는 1/x − 1/y = 1/a − 1/b, 원뿔곡선으로의 확장
- [Euler 직선](euler-line.md): 외심, 무게중심, 수심이 한 직선 위에 1:2 간격으로 놓인다는 정리, 외심을 원점에 둔 H = A + B + C, 반지름 R/2 의 구점원과 아홉 점, Feuerbach 정리, OH² = 9R² − (a² + b² + c²)
    - [Simson 직선](simson-line.md): 외접원 위의 점에서 세 변에 내린 수선의 발이 한 직선 위에 있다는 Simson–Wallace 정리, 유향각으로 하는 증명, 수선의 발 삼각형의 넓이 |R² − OP²|/(4R²), PH 의 중점과 구점원, Steiner 삼각곡선
      - [Miquel 정리](miquel-theorem.md): 삼각형의 세 변 위의 점과 꼭짓점을 지나는 세 원이 한 점에서 만난다는 정리, 변 위의 점 (2, 2), (0, 2), (1, 0) 의 Miquel 점 (24/17, 28/17), 유향각과 원주각으로 하는 증명, 변과 같은 각, 완전사변형의 네 외접원과 회전·확대의 중심
        - [Clifford 원 정리](clifford-circle-theorem.md): 직선을 하나씩 더할 때 한 점에서 만나는 원들과 한 원 위의 점들이 번갈아 생긴다는 정리, 직선 다섯 개의 Miquel 점 다섯이 놓인 원 x² + (y − 2)² = 2, 원 네 개의 사슬과 유향각으로 하는 증명, 직선 여섯 개의 원 여섯이 만나는 점 (7/5, 9/5), 한 점을 지나는 원들의 꼴과 포물선의 접선
- [Heron 공식](heron-formula.md): 세 변의 길이로 삼각형의 넓이를 주는 공식, 변 13, 14, 15 의 넓이 84, 내적과 제곱의 차로 하는 증명, Cayley–Menger 행렬식, 내접 사각형의 Brahmagupta 공식, Heron 삼각형, 납작한 삼각형의 안정한 계산. 먼저 내적 공간과 행렬식(선형대수 개관)을 읽는다
  - [Viviani 정리](viviani-theorem.md): 정삼각형 안의 점에서 세 변까지 거리의 합이 높이라는 정리, 한 변 2 인 정삼각형의 점 (1/2, 1/4), 세 조각의 넓이로 하는 증명, 역, 일반 삼각형에서 거리 합이 일차함수라는 것, 정다각형과 정다면체, 삼원 그림
  - [Hadwiger–Finsler 부등식](hadwiger-finsler-inequality.md): 변의 제곱의 합이 4√3 S 와 변의 차의 제곱의 합 이상이라는 부등식, 3, 4, 5 삼각형의 50 ≥ 47.57, Heron 공식으로 하는 Weitzenböck 부등식의 증명, 반각의 탄젠트 등식과 Jensen 부등식, 정삼각형의 등호. 먼저 Jensen 부등식(확률 개관)을 읽는다
  - [Bretschneider 공식](bretschneider-formula.md): 네 변과 마주 보는 두 각으로 사각형의 넓이를 주는 공식, 변 1 인 마름모의 √3/2, 대각선 하나와 코사인 법칙으로 하는 증명, Brahmagupta 공식과 Heron 공식으로 줄어드는 것, 변이 정해진 사각형 가운데 원에 내접하는 것의 넓이가 가장 크다는 것. 먼저 삼각함수(해석 개관)를 읽는다
- [Euler 삼각형 공식](euler-triangle-formula.md): 외심과 내심의 거리 OI² = R(R − 2r), 직각삼각형 3, 4, 5 의 5/4, 내심의 무게중심 좌표와 내적 전개로 하는 증명, Euler 부등식 R ≥ 2r 과 정삼각형의 등호, 변의 길이로 쓴 부등식, 방접원의 OIₐ² = R(R + 2rₐ), 두 원 사이의 접선 꺾은선이 세 번 만에 닫히는 조건
  - [Poncelet 폐형 정리](poncelet-porism.md): 바깥 원 위에서 안쪽 원의 접선을 따라 꺾는 꺾은선이 닫히는지가 출발점에 달려 있지 않다는 정리, 반지름 5/2 와 1 의 두 원에서 (2, 4) 로 시작한 삼각형, 삼각형의 조건 d² = R² − 2Rr 과 사각형의 Fuss 관계, 점과 접선의 쌍이 이루는 타원곡선 위 두 대합의 합성인 평행이동으로 하는 증명, 쌍심 다각형과 당구 경로. 먼저 타원곡선(정수론 개관)을 읽는다
    - [쌍심 사각형](bicentric-quadrilateral.md): 외접원과 내접원을 함께 갖는 사각형, 변 3, 4, 4, 3 의 연 모양 사각형에서 r = 12/7 과 d = 5/14, Pitot 정리, 넓이 √(abcd), 반각과 지름 A′C′ 과 중선 정리로 하는 Fuss 관계의 증명
    - [타원 당구](elliptic-billiards.md): 타원 안에서 반사 법칙으로 튕기는 공의 경로, x²/25 + y²/16 = 1 의 네 꼭짓점을 잇는 마름모와 공초점 타원 λ = 400/41, 초점의 대칭이동으로 하는 캐스틱 정리, Poncelet 폐형 정리로 얻는 주기 경로, Joachimsthal 적분. 먼저 원뿔곡선(선형대수 개관)을 읽는다
    - [Cayley 조건](cayley-criterion.md): Poncelet 꺾은선이 n 단계에서 닫히는지를 det(tC+D) 의 제곱근을 전개한 계수의 Hankel 행렬식으로 판정하는 공식, 반지름 5/2 와 1 의 두 원에서 t² 계수가 0 인 계산, 대응 타원곡선 위 비틀림 점과 Riemann–Roch 로 하는 증명, Euler 삼각형 공식과 Fuss 관계의 유도
  - [Erdős–Mordell 부등식](erdos-mordell-inequality.md): 삼각형 안의 점에서 꼭짓점까지 거리의 합이 변까지 거리의 합의 두 배 이상이라는 부등식, 직각삼각형 3, 4, 5 의 내심에서 6.81 과 6, 각의 이등분선에 대한 대칭과 넓이로 하는 한 꼭짓점의 부등식, 정삼각형 중심의 등호, 외심에 쓴 cos A + cos B + cos C ≤ 3/2, 가중치 판본과 Barrow 부등식, 다각형의 sec(π/n)
  - [삼각형의 Carnot 정리](carnot-theorem.md): 외심에서 세 변까지 부호 있는 거리의 합이 R + r 이라는 정리, 변 13, 14, 15 의 33/8, 25/8, 39/8, 외심과 두 중점과 꼭짓점의 원에 쓴 Ptolemy 등식과 넓이로 하는 증명, 둔각삼각형의 부호, cos A + cos B + cos C = 1 + r/R, 원에 내접하는 다각형의 정리. 먼저 Ptolemy 부등식(복소해석 개관)을 읽는다
    - [일본 정리](japanese-theorem.md): 원에 내접하는 볼록 다각형의 모든 삼각분할에서 내접원 반지름의 합이 같다는 정리, 반지름 5 인 원 위의 사각형의 두 분할에서 3.0328, 대각선의 부호 있는 거리가 소거되는 증명, 내접 사각형의 네 내심이 이루는 직사각형
  - [Malfatti 원](malfatti-circles.md): 삼각형 안에서 서로와 두 변에 접하는 세 원, 정삼각형에서 반지름 (√3 − 1)/4 와 넓이 0.3157, 내접원과 구석 원 둘로 넣는 탐욕 배치의 0.3200, 구석 원의 비 (1 − sin θ)/(1 + sin θ), 어떤 삼각형에서도 Malfatti 원이 넓이를 가장 크게 하지 않는다는 정리, 이등분선과 공통 접선으로 하는 작도
- [Morley 삼등분선 정리](morley-trisector-theorem.md): 세 각의 삼등분선 가운데 각 변에 이웃한 두 선의 교점이 정삼각형을 이룬다는 정리, 직각이등변삼각형의 한 변 √2(2 − √3), 사인 법칙과 세배각 공식으로 하는 증명과 한 변 8R sin α sin β sin γ, Conway 의 역방향 구성, Connes 의 군 증명. 먼저 삼각함수(해석 개관)를 읽는다
- [Hart 반전기](hart-inversor.md): 엇평행사변형의 세 막대 위의 점이 한 직선 위에 있고 거리의 곱이 일정한 장치, 막대 √20 과 √8 에서 m = 1/4 의 곱 9/4, 닮은 삼각형과 Ptolemy 정리로 하는 증명, 원 반전과 점대칭의 합성, 막대 다섯 개로 그리는 직선 x = 9/2. 먼저 Peaucellier–Lipkin 연결 장치(복소해석 개관)를 읽는다
- [Kempe 보편성 정리](kempe-universality-theorem.md): 평면 대수곡선의 유계인 조각을 막대와 관절로 된 장치의 한 관절이 그린다는 정리, 길이 1 인 두 팔로 그리는 두 직선 x² = y² 과 cos 2θ + cos 2φ + 2cos(θ + φ), 각 더하기·곱하기·평행이동 장치, 엇평행사변형이 접히는 결함과 Kapovich–Millson 의 고침, 배치 공간의 보편성. 먼저 Peaucellier–Lipkin 연결 장치(복소해석 개관)를 읽는다

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [군](groups.md)
- [Lie 대수](lie-algebras.md)

#algebra #group_theory #ring_theory #field_theory #overview
