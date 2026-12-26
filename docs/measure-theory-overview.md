# 측도론 개관

# 개요

측도론(measure theory)은 집합에 길이, 넓이, 확률 같은 크기를 매기는 방법과 그 크기로 정의한 적분을 다루는 분야다. 구간 $\lbrack 0,1\rbrack$ 안의 유리수에서 $1$, [무리수](irrational-numbers.md)에서 $0$ 인 함수는 구간을 아무리 잘게 잘라도 조각마다 두 값이 섞여 있어 직사각형 넓이를 더하는 적분으로는 값이 나오지 않는다. 구간을 위치로 자르는 대신 함숫값이 같은 점끼리 모으고 그 집합의 크기를 재면 이런 함수도 적분할 수 있다.

처음 읽는 사람은 [측도](measure.md)에서 시작한다.

# 지도

```mermaid
graph TD
  CA["기수"] --> ME["측도"]
  PR["유한 확률 공간"] --> ME
  TO["위상 공간"] --> ME
  ME --> MF["가측함수"]
  ME --> LI["Lebesgue 적분"]
  MF --> LI
  RI["Riemann 적분"] --> LI
  ME --> PM["상측도"]
  MF --> PM
  ME --> RN["Radon–Nikodym 정리"]
  LI --> RN
  LI --> MC["단조 수렴 정리"]
  MC --> FL["Fatou 보조정리"]
  FL --> DC["지배 수렴 정리"]
  DC --> UI["균등적분가능성"]
  LI --> RV["확률변수"]
  PM --> RV
  PM --> WC["약수렴"]
  UI --> WC
  PM --> OT["최적 수송"]
  RN --> CM["측도변환"]
  PM --> CM
  RN --> CE["조건부 기댓값"]
  CM --> GS["Girsanov 정리"]
  CE --> ET["에르고딕 정리"]
  ET --> MX["혼합성"]
```

# 갈래

처음 읽는 사람은 측도와 가측성, 적분과 수렴정리의 순서로 읽는다. 측도 사이의 비교는 적분을 읽은 뒤에 오고, 작은 집합과 차원은 그 비교에서 쓰는 유계변동 함수를 전제한다. 확률론과 최적수송, 측도보존 동역학은 마지막에 온다. 극한정리와 확률과정은 [확률론 개관](probability-overview.md)에 있다.

## 측도와 가측성

먼저 읽을 것: [기수](cardinality.md)(기초론 개관), [위상 공간](topology.md)(위상 개관), [균등수렴](uniform-convergence.md)(해석학 개관). 시작 문서: [측도](measure.md).

- [측도](measure.md): $\sigma$ 대수, 가산가법성, Lebesgue 측도와 비가측 집합
- [가측함수](measurable-functions.md): 원상이 가측인 함수, 극한에 닫힌 성질
- [Egorov 정리](egorov-theorem.md): 유한 측도에서 거의 어디서나 수렴이 작은 집합 밖의 균등수렴이 되는 정리, 측도 수렴과 견주기
  - [Lusin 정리](lusin-theorem.md): 가측함수가 길이가 작은 집합 밖에서 연속이라는 정리, Tietze 확장과 Radon 측도판
- [Carathéodory 확장정리](caratheodory-extension.md): 외측도에서 측도를 얻는 구성, 전측도의 확장과 $\sigma$ 유한 유일성
  - [Dynkin 계](dynkin-system.md): $\pi$ 계에서 확인한 성질을 생성된 $\sigma$ 대수로 넓히는 정리, 측도의 일치와 독립성 판정
  - [Haar 측도](haar-measure.md): 국소콤팩트 위상군 위의 평행이동 불변 측도, 존재와 상수배 유일성, 모듈러 함수
  - [Loeb 측도](loeb-measure.md): 초유한 집합 위의 유한가법측도에서 표준부분으로 얻는 측도, 포화성이 $\sigma$ 가법성을 준다

## 적분과 수렴정리

먼저 읽을 갈래: 측도와 가측성. 먼저 읽을 것: [Riemann 적분](riemann-integral.md)(해석학 개관). 시작 문서: [Lebesgue 적분](lebesgue-integral.md).

- [Lebesgue 적분](lebesgue-integral.md): 단순함수의 극한으로 세운 적분, Riemann 적분과 견주기
- [단조 수렴 정리](monotone-convergence.md): 증가하는 비음 함수열에서 극한과 적분의 교환
- [Fatou 보조정리](fatou-lemma.md): 음이 아닌 함수열에서 극한 함수의 적분이 적분값의 하극한 이하라는 부등식
- [지배 수렴 정리](dominated-convergence.md): 적분가능한 지배함수가 있을 때 극한과 적분의 교환
- [곱측도](product-measure.md): 직사각형의 규칙을 단면의 적분으로 넓힌 측도, 완비화와 무한 곱
- [Fubini–Tonelli 정리](fubini-tonelli.md): 곱측도 적분과 반복적분이 일치하는 조건
  - [Cavalieri 원리](cavalieri-principle.md): 높이마다 단면 넓이가 같은 두 입체의 부피가 같다는 원리, 단면 넓이의 적분으로 쓴 부피, 뿔의 Sh/3, 원기둥에서 원뿔을 뺀 입체와 비교한 구의 부피, n 차원 공의 부피 점화식
    - [Steinmetz 입체](steinmetz-solid.md): 수직으로 겹친 원기둥 둘이나 셋의 공통 부분, 정사각형 단면으로 구한 부피 16r³/3 과 겉넓이 16r², 원 단면과의 비 π/4 로 얻는 구의 부피, 세 원기둥의 8(2 − √2)r³
- [균등적분가능성](uniform-integrability.md): $L^1$ 수렴을 개별 수렴에서 끌어내는 조건, Vitali 수렴정리

## 측도 사이의 비교

먼저 읽을 갈래: 적분과 수렴정리. 시작 문서: [상측도](pushforward-measure.md).

- [상측도](pushforward-measure.md): 가측사상이 옮기는 측도, 변수변환 공식
- [Radon–Nikodym 정리](radon-nikodym.md): 절대연속인 두 측도의 도함수, Lebesgue 분해
- [부호 측도](signed-measures.md): 음수 값을 허용한 가산가법 집합함수, Hahn 분해와 Jordan 분해, 전변동 노름
  - [Riesz–Markov–Kakutani 표현 정리](riesz-markov-kakutani.md): 연속함수 공간 위의 양의 선형범함수를 정칙 측도의 적분으로 쓰는 정리, $C(K)$ 의 쌍대 공간
- [측도변환](change-of-measure.md): Radon–Nikodym 도함수로 본 우도비, 중요도 표본추출
- [유계변동 함수](bounded-variation.md): Jordan 분해, 절대연속과 미적분의 기본정리, Cantor 함수
  - [Luzin N 성질](luzin-n-property.md): 길이 0 인 집합을 길이 0 인 집합으로 보내는 성질, Cantor 함수가 어기는 것, 연속 유계변동 함수에서 절대연속과 동치라는 Banach–Zarecki 정리
  - [Riemann–Stieltjes 적분](riemann-stieltjes-integral.md): 적분자의 증분으로 무게를 주는 적분, 적분자가 유계변동이면 적분이 존재한다는 사실과 [부분적분](integration-by-parts.md), Lebesgue–Stieltjes 측도와 대응
- [Lebesgue 미분정리](lebesgue-differentiation.md): 작은 공 위 평균의 수렴, 극대함수와 Vitali 덮개, 밀도점
  - [근사 도함수](approximate-derivative.md): 밀도 0 인 집합을 무시한 할선 기울기의 극한, 가측함수가 거의 모든 점에서 근사 연속이라는 사실, 유계인 근사 연속 함수의 원시함수, Whitney 정리

## 작은 집합과 차원

먼저 읽을 갈래: 측도 사이의 비교. 먼저 읽을 것: [Lipschitz 사상](lipschitz-maps.md)(해석학 개관). 시작 문서: [Vitali 집합](vitali-set.md).

- [Vitali 집합](vitali-set.md): 유리수 평행이동의 대표를 모은 비가측 집합, 측도를 멱집합으로 넓히지 못하는 이유
  - [Steinhaus 정리](steinhaus-theorem.md): 길이가 양수인 집합의 두 점의 차가 $0$ 근처 구간을 채운다는 정리, 가측인 가법 함수의 선형성과 Pettis 정리
- [Cantor 집합](cantor-set.md): 측도 $0$ 인 비가산 완전집합, Cantor 함수와 특이연속분포
  - [Borel 계층](borel-hierarchy.md): 열린집합에서 가산 연산을 초한으로 되풀이한 단계, Suslin 정리
- [Hausdorff 차원](hausdorff-dimension.md): 덮개의 지름 제곱 합으로 잰 척도, 자기유사 집합의 차원
  - [면적공식](area-formula.md): Lipschitz 사상의 상을 재는 Hausdorff 측도를 Jacobi 행렬식의 적분으로 바꾸는 등식, 여면적공식
  - [Kakeya 바늘 문제](kakeya-needle-problem.md): 바늘을 반 바퀴 돌리는 영역의 넓이, 삼첨점 곡선의 π/8 과 Besicovitch 의 임의로 작은 넓이, 측도 0 의 Besicovitch 집합과 평면에서 차원 2 라는 Davies 정리
- [반복함수계](iterated-function-systems.md): 축약사상 몇 개의 상으로 자기 자신을 덮는 콤팩트 집합, Hausdorff 거리로 보이는 존재와 유일성, Moran 방정식과 불변측도
  - [Koch 곡선](koch-curve.md): 가운데 셋째를 삼각형의 두 변으로 바꾸기를 되풀이한 곡선, 길이 무한과 차원 log 4/log 3, 4 진법 매개화, 넓이가 처음 삼각형의 8/5 인 눈송이
  - [Sierpiński 삼각형](sierpinski-triangle.md): 가운데 삼각형을 끝없이 빼서 남는 집합, 넓이 0 과 차원 log 3/log 2, 이진 숫자열로 적은 주소, Pascal 삼각형의 홀짝과 혼돈 게임
  - [Sierpiński 카펫](sierpinski-carpet.md): 정사각형의 가운데 칸을 끝없이 빼서 남는 집합, 차원 log 8/log 3 과 3 진 주소, 평면 곡선을 모두 담는 보편성, 정육면체에서 같은 일을 한 Menger 스펀지
- [측도-범주 분해](measure-category-decomposition.md): 직선을 영집합과 제1 범주 집합으로 가르는 분해, 두 작음의 뜻이 어긋나는 경우
- [강 측도 영집합](strong-measure-zero.md): 구간 길이를 미리 지정해도 덮을 수 있는 집합, [Borel 추측](borel-conjecture.md)
- [Galvin–Mycielski–Solovay 정리](galvin-mycielski-solovay.md): 제1범주 집합을 더해도 직선 전체가 되지 않는 집합으로 강 측도 영집합을 특징짓는 정리

## 확률론과 최적수송

먼저 읽을 갈래: 측도 사이의 비교. 시작 문서: [확률변수](random-variables.md).

- [확률변수](random-variables.md): 가측함수로 본 확률변수, 적분으로 본 기댓값
  - [Salem 특이 함수](salem-singular-function.md): 공정하지 않은 동전으로 정한 이진 소수의 분포 함수, 순증가하지만 거의 모든 점에서 도함수가 0 인 것의 증명, 앞면 확률에 대한 도함수가 톱니 합이 되는 관계
- [조건부 기댓값](conditional-expectation.md): Radon–Nikodym 정리로 정의하는 부분 $\sigma$ 대수 위의 사영
- [약수렴](weak-convergence.md): 유계 연속함수의 적분으로 재는 측도의 수렴과 tightness
- [최적 수송](optimal-transport.md): 두 측도를 잇는 결합과 수송비용
  - [전변동거리](total-variation-distance.md): 사건 확률의 최대 차, 결합 표현과 Pinsker 부등식
  - [Girsanov 정리](girsanov.md): 측도변환이 확산과정의 표류항을 바꾸는 방식, 위험중립측도

## 측도보존 동역학

먼저 읽을 갈래: 확률론과 최적수송. 먼저 읽을 것: [유한형 이동](shifts-of-finite-type.md)(정보이론 개관). 시작 문서: [에르고딕 정리](ergodic-theorem.md).

- [에르고딕 정리](ergodic-theorem.md): 측도보존변환의 시간평균과 공간평균의 일치, Birkhoff 정리와 von Neumann 정리
- [Kac 보조정리](kac-lemma.md): 한 집합으로 돌아오는 평균 시간이 그 집합의 측도의 역수라는 정리, 귀환 시간과 유도 변환, 덮기로 보이는 증명, 정상분포의 역수인 상태 귀환 시간과 낱말의 재출현 시간
- [Rokhlin 보조정리](rokhlin-lemma.md): 비주기 변환이 나머지가 얼마든지 작은 높이 n 의 탑을 갖는다는 정리, 귀환 시간의 기둥을 n 층씩 끊는 증명, 오도미터의 정확한 탑, 켤레류의 조밀성과 생성분할의 구성
  - [구간 교환 변환](interval-exchange-transformations.md): 막대를 조각내 순서를 바꿔 잇는 변환, 기약 순열과 경계점 궤도의 조건, 극소성, 불변측도의 개수 상한, 거의 모든 길이에서 성립하는 유일 에르고딕성, 유도 변환으로 얻는 귀납, 강혼합이 아님
  - [오도미터](odometer.md): 2 진 정수에 1 을 더하는 변환, 구간 위의 van der Corput 궤도, 유일 에르고딕성, 2 의 거듭제곱 차수의 1 의 거듭제곱근으로 된 이산 스펙트럼, 엔트로피 0
- [혼합성](mixing.md): 집합이 퍼지는 속도로 재는 강혼합과 약혼합, 에르고딕성으로 이어지는 함의 관계, 스펙트럼 판정
  - [Furstenberg 다중 되돌이 정리](furstenberg-multiple-recurrence.md): 간격이 같은 k+1 개의 이동이 함께 겹치는 되돌이, 대응 원리로 얻는 양의 밀도를 갖는 정수 집합 안의 등차수열, 약혼합과 콤팩트 확대의 구조 정리
  - [Arnold 고양이 사상](arnold-cat-map.md): 원환면의 점 (x, y) 를 (2x+y, x+y) 의 소수 부분으로 보내는 사상, 고윳값 φ² 과 φ⁻² 의 늘이기와 줄이기, Fourier 계수로 보이는 강혼합, 유리수 점과 같은 주기점, Fibonacci 수열을 N 으로 나눈 나머지의 주기로 정해지는 화소 그림의 주기
  - [Chacón 변환](chacon-transformation.md): 탑을 세 조각으로 잘라 가운데 뒤에 새 층 하나를 끼워 쌓는 구성, 높이 hₙ 걸음마다 집합의 1/3 이 돌아와 강혼합이 아님, hₙ 과 hₙ+1 의 두 귀환으로 고윳값을 배제한 약혼합
  - [제빵사 사상](bakers-map.md): 정사각형을 가로로 두 배 늘이고 세로로 절반 줄여 오른쪽 절반을 위에 쌓는 사상, 이진 숫자열을 옮겨 보이는, 양쪽 동전 던지기 이동과 동형이라는 사실, 강혼합과 엔트로피 log 2, 두 배 사상의 자연 확장
- [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md): 걸음마다 만들어지는 정보량, 생성분할 정리와 Ornstein 정리
  - [Bernoulli 이동](bernoulli-shift.md): 독립 시행 기록을 한 칸 당기는 변환, 엔트로피 −Σ pᵢ log pᵢ, 엔트로피가 같으면 동형이라는 Ornstein 정리와 Meshalkin 의 주사위 예, 원환면 자기동형사상과 혼합하는 유한 상태 연쇄의 Bernoulli 성, Sinai 인자 정리
  - [Kolmogorov 자동사상](k-automorphisms.md): 먼 과거가 자명한 가역 변환, 동전 기록의 과거 시그마 대수와 0-1 법칙, 모든 차수의 혼합, 완전 양의 엔트로피와 동치라는 사실, Bernoulli 가 아닌 예
  - [Krieger 생성자 정리](krieger-generator-theorem.md): k 조각 생성분할이 있을 조건이 엔트로피가 log k 보다 작은 것이라는 정리, 높은 탑 위에서 이름을 배정하는 증명, 엔트로피 0 인 변환의 두 조각 생성자
  - [위상 압력](topological-pressure.md): 무게를 준 낱말 합의 증가율, 엔트로피와 퍼텐셜 평균의 합에 대한 변분 원리, 평형 상태와 Gibbs 측도, Ruelle 전이 작용소
- [Kingman 부분가법 에르고딕 정리](kingman-subadditive-ergodic.md): 부분가법 과정을 n 으로 나눈 값의 거의 모든 점 수렴, 무작위 행렬 곱의 Lyapunov 지수와 최초 통과 침투
- [Oseledets 곱셈 에르고딕 정리](oseledets-theorem.md): 행렬 코사이클의 Lyapunov 지수 전체와 부분공간 사슬, Oseledets 분해와 지수의 합
  - [Pesin 엔트로피 공식](pesin-entropy-formula.md): 엔트로피가 양의 Lyapunov 지수의 합 이하라는 Ruelle 부등식, 부피에 절대연속인 측도에서 성립하는 등호, 고정점의 점측도에서 깨지는 등호와 SRB 측도

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [측도](measure.md)
- [Radon–Nikodym 정리](radon-nikodym.md)

#measure_theory #probability #analysis #statistics #overview
