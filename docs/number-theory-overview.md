# 정수론 개관

# 개요

정수론(number theory)은 정수의 나눗셈, 소수, 방정식의 정수해를 묻는 분야다. $x^2+y^2=p$ 를 정수로 풀 수 있는 홀수 소수 $p$ 를 찾아보면 $5=1+4$, $13=4+9$, $17=1+16$ 은 되고 $3$, $7$, $11$ 은 안 되는데, 되는 것은 모두 $4$ 로 나눈 나머지가 $1$ 이다. 정수를 하나씩 대입하는 대신 나머지가 같은 수끼리 묶어 계산하는 합동을 써서 이런 규칙을 찾고 증명한다.

처음 읽는 사람은 [정수의 합동](modular-arithmetic.md)에서 시작한다.

# 지도

핵심 문서 사이의 선수관계다. 화살표는 실제 간선이고, 위에서 아래로 갈수록 깊어진다.

```mermaid
graph TD
  MA["정수의 합동"] --> EA["유클리드 알고리즘"] --> PR["소수"]
  MA --> FE["Fermat–Euler 정리"] --> QR["이차 상호법칙"]
  MA --> PA["p 진수"] --> RG["분기군"] --> LCFT["국소 유체론"]
  PR --> RZ["Riemann zeta"] --> PNT["소수 정리"] --> DL["Dirichlet L 함수"]
  PR --> SV["체 방법"] --> LSV["큰 체"] --> PG["소수 간격"]
  DL --> LSV
  DD["Dedekind 정역"] --> ANF["대수적 수체"] --> CFT["유체론"]
  QR --> CFT --> LCFT
  QR --> DL
  FF["유한체"] --> EC["타원곡선"] --> SEL["Selmer 군"] --> BSD["BSD 추측"]
  MF["모듈러 형식"] --> HK["Hecke 작용소"]
  MF --> MC["모듈러 곡선"]
  CFT --> LP["Langlands 강령"]
  MF --> LP
  LP --> GR["Galois 표현"] --> PH["p 진 Hodge 이론"]
```

# 갈래

처음 읽는 사람은 합동과 소수, 연분수와 Diophantine 근사, p 진수와 이차형식, 대수적 수체와 유체론의 순서로 읽는다. 해석적 정수론과 L 함수 다음에 모듈러 형식이 오고, 타원곡선과 BSD 추측은 그 둘을 모두 전제한다. Langlands 강령, Galois 표현, L 꾸러미와 주기 공식, Iwasawa 이론은 뒤쪽 네 갈래이고, 지수합과 영점 통계와 곡선의 점 세기는 앞 갈래들의 결과를 도구로 쓴다.

## 합동과 소수

시작 문서: [정수의 합동](modular-arithmetic.md).

- [정수의 합동](modular-arithmetic.md): 정수를 나머지로 분류하는 첫 도구
  - [Collatz 추측](collatz-conjecture.md): 짝수는 반으로, 홀수는 3n + 1 로 보내기를 되풀이하면 언제나 1 이 된다는 추측, 처음 k 단계의 짝홀을 정하는 법 2ᵏ 의 나머지와 Terras 밀도 정리
  - [구거법](casting-out-nines.md): 숫자 합이 법 9 의 나머지를 보존하는 것으로 곱셈과 덧셈을 검산하고, 자리 바뀜과 9 의 배수만큼의 실수는 놓친다. 번갈아 합으로 하는 법 11 의 검산
    - [Harshad 수](harshad-numbers.md): 숫자 합으로 나누어떨어지는 수, 숫자 합이 3 이나 9 이면 저절로 된다는 것, 연속 20 개는 있고 21 개는 없다는 결과, Harshad 수가 아닌 첫 계승 432!
- [Kaprekar 과정](kaprekar-routine.md): 숫자를 큰 순서와 작은 순서로 놓은 두 수의 차를 되풀이하면 네 자리는 일곱 번 안에 6174 에, 세 자리는 여섯 번 안에 495 에 이른다. 차가 9 의 배수이고 999(a − e) + 90(b − c) 꼴이라는 셈
- [행복수](happy-numbers.md): 숫자 제곱의 합을 되풀이해 1 에 이르는 수, 네 자리 이상에서 값이 줄어 243 이하로 내려온다는 논증, 4 에서 도는 길이 8 의 순환과 밀도가 수렴하지 않는다는 것
  - [나르시시스트 수](narcissistic-numbers.md): k 자리 숫자의 k 제곱 합이 자기 자신인 153 과 1634, k · 9ᵏ < 10ᵏ⁻¹ 로 61 자리부터 없다는 셈, 모두 88 개이고 가장 큰 것이 39 자리라는 목록
- [유클리드 알고리즘](euclidean-algorithm.md): 최대공약수와 Bézout 항등식
  - [Frobenius 동전 문제](frobenius-coin-problem.md): 두 액면으로 낼 수 없는 가장 큰 금액 ab − a − b, 틈의 대칭성과 수치 반군
  - [이집트 분수](egyptian-fractions.md): 서로 다른 단위분수의 합으로 쓴 분수, 분자가 줄어 끝나는 [탐욕 알고리즘](greedy-algorithms.md), Sylvester 수열과 Erdős–Straus 추측
- [소수](primes.md): 산술의 기본 정리
  - [Möbius 반전 공식](mobius-inversion.md): 약수 합성곱이 주는 산술함수의 환과 그 환에서의 역원
  - [Ulam 나선](ulam-spiral.md): 정수를 정사각형 나선으로 놓으면 소수가 대각선에 몰리는 그림, 대각선이 4x² + bx + c 꼴 이차식의 값이라는 계산, 41 에서 시작한 나선의 소수 40 개와 Hardy–Littlewood 추측 F
- [abc 추측](abc-conjecture.md): 서로소 $a+b=c$ 에서 $c$ 가 $\mathrm{rad}(abc)^{1+\varepsilon}$ 을 넘는 경우가 유한개라는 추측, 다항식의 Mason–Stothers 정리
  - [Brocard 문제](brocard-problem.md): n! + 1 이 제곱수인 n 으로 알려진 것은 4, 5, 7 뿐이라는 문제, 제곱잉여로 거른 10⁹ 까지의 탐색과 abc 추측에서 나오는 유한성
- [완전수](perfect-numbers.md): 약수의 합이 자기 자신의 두 배인 수, 짝수 완전수와 Mersenne 소수의 Euclid–Euler 대응
  - [친화수](amicable-numbers.md): 자기 자신을 뺀 약수의 합이 서로를 가리키는 두 수 220 과 284, 약수 합 수열의 순환과 사교수, Thābit 의 규칙과 친화수의 밀도
  - [기묘수](weird-numbers.md): 진약수의 합이 자기 자신보다 크지만 진약수 몇 개를 더해 자기 자신을 만들 수 없는 수 70 과 836, 진약수의 합에서 자기 자신을 뺀 값으로 하는 판정, 약수 전체의 합 σ(n) 보다 큰 소수 p 를 곱해도 기묘수로 남는 정리와 70p, 원시 기묘수, 알려지지 않은 홀수 기묘수
- [Lucas 정리](lucas-theorem.md): 이항계수를 소수로 나눈 나머지를 자릿수로 계산하는 정리, Legendre 공식과 Kummer 정리
- [LTE 보조정리](lifting-the-exponent-lemma.md)(lifting the exponent lemma): aⁿ − bⁿ 을 나누는 소수 p 의 지수가 a − b 와 n 의 지수의 합이라는 공식, p = 2 의 보정과 합의 꼴
- [Pythagoras 세 쌍](pythagorean-triples.md): a² + b² = c² 의 정수해, Euclid 의 공식과 원 위의 유리점
- [중국인의 나머지 정리](chinese-remainder-theorem.md): 서로소 법의 합동식 결합
- [Thue 보조정리](thue-lemma.md): 법 n 의 나머지를 분자와 분모가 √n 이하인 분수로 적는 비둘기집 논법, p ≡ 1 (mod 4) 인 소수의 두 제곱수 표현
- [덮개 합동계](covering-systems.md): 모든 정수가 적어도 하나를 만족하는 합동식 유한 개, 역수 합이 1 이상이라는 밀도 부등식, 정확 덮개의 Mirsky–Newman 정리와 Hough 의 최소 법 정리
- [Fermat 소정리와 Euler 정리](fermat-euler-theorem.md): 단위군의 위수가 주는 합동
  - [Wilson 정리](wilson-theorem.md): 1 부터 p − 1 까지의 곱이 법 p 로 −1 이라는 합동, 그 역과 법 n 으로의 Gauss 일반화
  - [Wolstenholme 정리](wolstenholme-theorem.md): 역수의 합 1 + 1/2 + ⋯ + 1/(p − 1) 의 분자가 p² 으로 나누어진다는 정리, 이항계수 C(2p − 1, p − 1) 의 법 p³ 합동과 Bernoulli 수로 쓴 법 p⁴ 판본, Wolstenholme 소수
  - [Wieferich 소수](wieferich-primes.md): 2ᵖ⁻¹ − 1 이 p² 으로 나누어지는 소수 1093 과 3511, Fermat 몫의 로그 성질과 절반 조화수 판정, Fermat 의 마지막 정리 첫째 경우의 Wieferich 정리
  - [Sophie Germain 정리](sophie-germain-theorem.md): 2p + 1 이 소수이면 법 2p + 1 의 p 제곱 잉여가 ±1 뿐이라는 것으로 Fermat 마지막 정리의 첫째 경우를 보이는 판정, Legendre 의 보조 소수와 무한히 많은 지수
- [Miller–Rabin 판정](miller-rabin-test.md): $1$ 의 제곱근이 $\pm 1$ 뿐인 것을 써서 합성수를 밑의 $3/4$ 이상으로 잡는 확률적 소수 판정, 일반화된 Riemann 가설 아래의 결정론적 판정
  - [Baillie–PSW 판정](baillie-psw-test.md): 밑 2 의 Miller–Rabin 판정과 Selfridge 매개변수의 Lucas 판정을 함께 쓰는 소수 판정, 2⁶⁴ 아래에서 반례가 없음과 강한 Lucas 확률소수
- [원시근](primitive-roots.md): 거듭제곱으로 가역 나머지를 전부 만드는 수, 원시근이 있는 법의 분류와 지표
  - [Carmichael 함수](carmichael-function.md): 모든 가역 나머지를 1 로 보내는 가장 작은 지수, 최소공배수 공식과 Carmichael 수의 판정
  - [Fermat 수](fermat-numbers.md): 2^(2ⁿ) + 1 꼴의 수, 소인수가 k·2ⁿ⁺² + 1 꼴이라는 위수 논증과 F₅ = 641·6700417, 서로소 성질, Pépin 판정과 정다각형 작도
  - [Sierpiński 수](sierpinski-numbers.md): k·2ⁿ + 1 이 모든 n 에서 합성수인 k, 78557 의 덮개 집합 {3, 5, 7, 13, 19, 37, 73} 과 Fermat 수의 소인수로 만든 무한족, Riesel 수
- [Zsigmondy 정리](zsigmondy-theorem.md): aⁿ − bⁿ 이 앞선 지수에 없던 소인수를 갖는다는 정리와 두 예외
- [Bilu–Hanrot–Voutier 정리](bilu-hanrot-voutier-theorem.md): Lucas 수열과 Lehmer 수열의 n 번째 항이 n > 30 이면 새 소인수를 갖는다는 정리, 실수 쌍의 경계 12 와 Baker 정리를 쓰는 복소 쌍
  - [Ramanujan–Nagell 방정식](ramanujan-nagell-equation.md): x² + 7 = 2ᵐ 의 다섯 해, √−7 을 붙인 정수환에서 Lucas 수열의 항이 ±1 이 되는 문제로 바꾸는 환원과 법 7 의 비교
- [유한체](finite-fields.md): 소수 위수의 체와 그 확대
- [Pocklington 판정](pocklington-criterion.md): n − 1 의 √n 보다 큰 약수만 인수분해해서 n 의 소수성을 증명하는 판정, Proth 정리와 Pépin 판정
- [이차 상호법칙](quadratic-reciprocity.md): 제곱잉여의 대칭성
  - [제곱잉여의 Gauss 보조정리](gauss-lemma-quadratic-residues.md): 나머지 가운데 절반보다 큰 것의 개수로 정하는 Legendre 기호, 제2 보충 법칙과 Eisenstein 의 격자점 증명
  - [Lucas–Lehmer 판정](lucas-lehmer-test.md): 2ᵖ − 1 의 소수성을 s → s² − 2 의 반복으로 결정하는 판정, 2 + √3 의 위수와 n + 1 의 인수분해
  - [Tonelli–Shanks 알고리즘](tonelli-shanks-algorithm.md): 법 p 의 제곱근을 p − 1 = 2ˢq 로 나누어 오차의 2 거듭제곱 위수를 줄여 가며 구하는 절차, Euler 판정법, Cipolla 알고리즘과 Hensel 올리기
- [Gauss 정수환](gaussian-integers.md): 소수의 분해 유형과 두 제곱수의 합

## 고전 공개키 암호와 곡선

먼저 읽을 갈래: 합동과 소수. 시작 문서: [이산로그](discrete-logarithm.md).

- [이산로그](discrete-logarithm.md): 거듭제곱은 빠르고 그 역이 어렵다는 비대칭, Pohlig–Hellman 과 Pollard rho 의 비용
  - [Baby-step giant-step 알고리즘](baby-step-giant-step.md): 지수를 $\sqrt N$ 진법의 두 자리로 나눠 표와 걸음의 충돌로 이산로그를 $O(\sqrt N)$ 에 찾는다
    - [Pohlig–Hellman 방법](pohlig-hellman.md): 위수의 소인수마다 부분군의 이산로그로 나누고 중국인의 나머지 정리로 합친다. 안전 소수와 작은 부분군 공격
  - [Pollard rho 알고리즘](pollard-rho.md): 되풀이한 수열이 $O(\sqrt m)$ 단계에 고리를 닫는 것으로 인수와 이산로그를 찾는다. Floyd 고리 찾기와 병렬 충돌 탐색
  - [지표 계산법](index-calculus.md): 작은 소수들의 로그를 연립 합동식으로 구해 유한체 곱셈군의 이산로그를 준지수 시간에 찾는다. 매끄러운 수의 확률과 수체 체
    - [이차 체](quadratic-sieve.md): $x^2-n$ 의 매끄러운 값을 체로 모아 제곱 합동을 만들고 최대공약수로 인수를 찾는다. 기대 시간 $L_n\lbrack 1/2,1\rbrack$
  - [RSA 암호](rsa-cryptosystem.md)(Rivest–Shamir–Adleman): 두 소수의 곱을 공개하고 소인수를 비밀로 두는 공개키 암호와 서명
  - [격자](lattices.md): 실벡터공간의 이산 부분군과 그 기본 영역의 부피
    - [Hermite 표준형](hermite-normal-form.md): 정수 행렬에 행 연산만 해서 얻는 계단 꼴, 격자마다 하나로 정해지는 기저, 두 생성계가 같은 격자를 만드는지와 소속의 판정
    - [Blichfeldt 정리](blichfeldt-theorem.md): 넓이 A 인 도형을 옮겨 격자점을 ⌈A⌉ 개 이상 담는 정리, 단위 정사각형으로 잘라 겹쳐 모으는 증명, Minkowski 정리의 유도
- [타원곡선](elliptic-curves.md): 세제곱 곡선 위의 점이 이루는 아벨군과 그 군에서의 이산로그
  - [택시 수](taxicab-numbers.md): 세제곱 두 개의 합으로 n 가지로 쓰이는 가장 작은 수 1729 와 87539319, 곡선 x³ + y³ = A 의 유리점을 통분해 모든 n 에서 있음을 보이는 논증, 가장 작다는 증명이 없는 Ta(6)
- [Pollard p − 1 방법](pollard-p-minus-1.md): 작은 소수들의 곱 k 로 aᵏ − 1 과 n 의 최대공약수를 구해 p − 1 이 매끄러운 소인수 p 를 찾는다. 둘째 단계와 강한 소수
  - [Williams p + 1 방법](williams-p-plus-1.md): 판별식이 비잉여인 Lucas 수열 Vₖ − 2 와 n 의 최대공약수로 p + 1 이 매끄러운 소인수 p 를 찾는다
- [타원곡선 인수분해](elliptic-curve-factorization.md): 법 n 의 곡선에서 스칼라 곱을 계산하다 법 n 의 역원이 없어 나눗셈이 실패하면 그 분모와 n 의 최대공약수로 인수를 찾는다. 시간이 가장 작은 소인수의 크기로 정해진다
  - [타원곡선 소수 증명](elliptic-curve-primality-proving.md): 점 개수가 큰 소수로 나누어지는 곡선을 찾아 n 의 소수성을 더 작은 소수의 소수성으로 줄이는 증명서

## 연분수와 Diophantine 근사

먼저 읽을 갈래: 합동과 소수. 시작 문서: [무리수](irrational-numbers.md).

- [등분포](equidistribution.md): 수열이 구간에 길이만큼의 빈도로 들어가는 성질, Weyl 판정법과 불일치도
  - [Koksma–Hlawka 부등식](koksma-hlawka-inequality.md): 점 N 개의 평균으로 어림한 적분의 오차가 함수의 변동과 별 불일치도의 곱 이하라는 부등식, 1/8 부터 7/8 까지의 일곱 점으로 어림한 x² 의 적분, Hardy–Krause 변동, Stieltjes 부분적분으로 하는 증명, van der Corput 수열과 Halton 수열, 준몬테카를로 적분. 먼저 유계변동 함수(측도론 개관)를 읽는다
    - [Sobol 수열](sobol-sequences.md): 이진 자릿수의 배타적 논리합으로 좌표를 만드는 점의 수열, 넓이 1/8 인 네 모양의 칸에 하나씩 드는 여덟 점, 기본 상자와 (t, m, s) 그물, 디지털 구성과 방향수 점화식, 그물 조건과 행렬 계수, (log N)ˢ/N 불일치도, [Owen 뒤섞기](owen-scrambling.md)
      - [Faure 수열](faure-sequences.md): 소수 밑의 자릿수에 Pascal 행렬의 거듭제곱을 곱해 만드는 (0, s) 수열, 세 겹씩 자른 정육면체의 칸마다 한 점이 드는 아홉 점, [Hermite 보간](hermite-interpolation.md) 논법의 증명, s ≤ b 한계, 0 으로 가는 불일치도 상수, Niederreiter 수열
      - [Owen 뒤섞기](owen-scrambling.md): 앞 자릿수마다 독립인 무작위 치환으로 자릿수를 바꾼 점, 각 점의 균등성과 그물 성질의 보존, 1 차원의 층화 추출, σ²/N 의 상수배 이하인 분산과 매끄러운 함수의 (log N)ˢ⁻¹/N³ 분산
    - [격자 규칙](lattice-rules.md): 한 방향으로 일정하게 나아가며 반대편으로 넘어가는 점 N 개의 평균, 쌍대 격자에 든 진동수의 Fourier 계수만 남는 오차 공식, Korobov 의 생성 벡터 존재와 성분별 구성. 해석 개관의 Fourier 급수를 먼저 읽는다
    - [Roth 불일치도 하한](roth-discrepancy-bound.md): 정사각형의 어떤 점 N 개도 불일치 함수의 제곱 평균이 √(log N) 의 상수배 이상이라는 정리, 칸 가운데 격자가 가는 직사각형에서 틀리는 예, 빈 직사각형마다의 Haar 시험 함수와 직교성으로 하는 증명, Davenport 의 정확성, Schmidt 의 log N/N 하한과 수열의 불일치도
- [무리수](irrational-numbers.md): 분수로 쓸 수 없는 실수, $\sqrt 2$ 와 $e$ 와 $\pi$ 의 무리성, 되풀이되지 않는 소수 전개
  - [Beatty 수열](beatty-sequences.md): 무리수 배수를 내린 정수열, 1/r + 1/s = 1 인 두 수열이 양의 정수를 나눈다는 Rayleigh 정리와 [Wythoff 놀이](wythoff-game.md)
  - [Borel 정규수](normal-numbers.md): 모든 숫자 묶음이 같은 빈도로 나오는 전개, 거의 모든 수가 절대 정규수라는 Borel 정리와 등분포로 본 Wall 정리, Champernowne 수
- [연분수](continued-fractions.md): 실수를 정수 몫의 열로 펼쳐 최적 유리수 근사를 얻는다
  - [Gauss 사상](gauss-map.md): 연분수 한 걸음의 변환, Gauss 측도와 Gauss–Kuzmin 분포, Lévy 정리
  - [Pell 방정식](pell-equation.md): $x^2-dy^2=1$ 의 해가 기본해의 거듭제곱으로 전부 나온다
- [Farey 수열](farey-sequences.md): 분모가 n 이하인 기약분수의 열, 이웃의 행렬식이 1 이라는 정리와 중간수, Ford 원
  - [Stern–Brocot 나무](stern-brocot-tree.md): 중간수를 거듭 끼워 양의 유리수를 한 번씩 늘어놓은 이진 나무, 경로와 연분수의 대응, 구간 안의 분모가 가장 작은 분수
  - [Calkin–Wilf 나무](calkin-wilf-tree.md): a/b 아래에 a/(a+b) 와 (a+b)/b 를 단 나무, 양의 유리수의 겹침 없는 나열과 Stern 이원자 수열, Newman 의 공식
  - [Minkowski 물음표 함수](minkowski-question-mark.md): Stern–Brocot 나무의 경로를 이진 소수로 읽는 연속 순증가 함수, 이차 무리수를 유리수로 보내는 성질과 거의 모든 점에서 도함수가 0 인 것의 증명
  - [Farey 사상](farey-map.md): 연분수의 첫 부분몫을 1 씩 줄이는 변환, 첫 부분몫만큼 되풀이하면 Gauss 사상이 되는 관계, 물음표 함수로 본 텐트 사상과의 켤레, 밀도 1/x 의 무한 불변 측도
- [Diophantine 근사](diophantine-approximation.md): 근사 지수가 대수적 수와 초월수를 가른다
  - [Markov 수](markov-numbers.md): x² + y² + z² = 3xyz 의 해, Lagrange 스펙트럼의 3 아래 부분이 √(9 − 4/m²) 이라는 Markov 정리와 Hall 반직선
  - [외로운 주자 추측](lonely-runner-conjecture.md): 원형 트랙에서 서로 다른 속도로 달리는 주자가 언젠가 모두에게서 1/(k+1) 이상 떨어진다는 추측, 속도 1 부터 k 에서 이 값을 더 키울 수 없는 비둘기집 논증, 길이를 재어 얻는 1/(2k), 주자 13 명까지의 증명
- [Siegel 보조정리](siegel-lemma.md): 미지수가 식보다 많은 정수 계수 연립방정식의 작은 정수해, 비둘기집 원리로 얻는 상한 (nB)^(m/(n−m))
- [Mahler 측도](mahler-measure.md): 최고차 계수와 단위원 밖 근의 절댓값의 곱, 단위근을 가르는 Kronecker 정리와 Lehmer 문제
  - [Pisot 수](pisot-numbers.md): 다른 켤레가 모두 단위원 안에 있는 대수적 정수, 거듭제곱이 정수로 다가가는 성질과 Salem 수
- [초월수](transcendental-numbers.md): $e$ 와 $\pi$ 의 초월성, 로그의 일차형식
- [Roth 정리](roth-theorem.md): 대수적 무리수의 근사 지수가 $2$ 라는 정리, 보조 다항식과 지표, 비유효성
  - [Schmidt 부분공간 정리](schmidt-subspace-theorem.md): 일차식들의 곱이 작은 정수점이 유한 개의 진부분공간에 든다는 정리, 동시 근사 지수 1+1/n, p 진 판본과 S-단위 방정식
- [Baker 정리](baker-theorem.md): 로그의 일차형식에 대한 유효 하한, Diophantus 방정식의 해 상한
  - [Schanuel 추측](schanuel-conjecture.md): 일차독립인 n 개의 수와 그 지수함숫값이 만드는 체의 초월차수가 n 이상이라는 추측, Lindemann–Weierstrass 경우와 로그의 대수적 독립, Ax 정리
- [Thue 방정식](thue-equation.md): 차수 3 이상 이진형식의 정수해, 유한성과 Baker 하한이 주는 유효 상한

## p 진수와 이차형식

먼저 읽을 갈래: 합동과 소수. 시작 문서: [p 진수](p-adic-numbers.md).

- [p 진수](p-adic-numbers.md): $p$ 진 절댓값으로 완비화한 체와 그 정수환
  - [2 진 정수 위의 Collatz 함수](collatz-2-adic.md): 홀짝 열을 2 진 전개로 읽은 사상이 T 를 자리이동과 켤레로 만든다는 Lagarias 정리, Haar 측도 보존과 혼합성, 주기성 추측
- [Hensel 보조정리](hensel-lemma.md): 법 $p$ 의 근 하나를 $p$ 진 정수환의 근으로 올리는 조건
  - [Newton 다각형](newton-polygon.md): 계수의 부치로 그린 볼록 다각형이 근의 부치를 읽어 준다
- [이차형식](quadratic-forms.md): 대칭행렬로 본 2 차 동차식, 부호수와 Hasse–Minkowski 정리, 제곱수의 합
- [Lagrange 네 제곱수 정리](four-squares-theorem.md): 모든 정수가 제곱수 넷의 합이라는 정리, Euler 항등식에 의한 소수로의 환원과 Jacobi 의 표현 개수 공식
- [Gauss 세 제곱수 정리](three-squares-theorem.md): 세 제곱수의 합이 되는 정수의 판정, 8 을 법으로 한 제외 조건과 표현 개수를 주는 유형수 공식
- [Hasse 원리](hasse-principle.md): 모든 자리에서 풀리면 유리수해가 있다는 주장, 이차형식에서의 성립과 차수 3 에서의 반례
  - [사원수 대수](quaternion-algebras.md): 노름형식이 0 을 표현하는지로 갈리는 분해와 나눗셈, 분기 자리의 짝수 조건, 극대 순서와 Eichler 질량 공식

## 대수적 수체와 유체론

먼저 읽을 갈래: p 진수와 이차형식. 먼저 읽을 것: [대수군](algebraic-groups.md)(추상대수 개관). 시작 문서: [Dedekind 정역](dedekind-domains.md).

- [Dedekind 정역](dedekind-domains.md): 원소의 소인수분해가 유일하지 않아도 아이디얼은 소 아이디얼의 곱으로 유일하게 분해되는 정역
- [대수적 수체](algebraic-number-fields.md): 유리수체의 유한 확대와 그 정수환, 판별식과 소수의 분해
  - [수체 체](number-field-sieve.md): 정수와 대수적 정수의 환에서 동시에 제곱을 모아 인수를 찾는다. 매끄러워야 하는 수가 작아져 기대 시간 $L_n\lbrack 1/3,(64/9)^{1/3}\rbrack$
- [원분체](cyclotomic-fields.md): 1 의 거듭제곱근을 붙인 체의 Galois 군 (ℤ/n)ˣ, 나머지로 정해지는 소수 분해, Kronecker–Weber 정리와 정칙 소수
  - [Mihăilescu 정리](mihailescu-theorem.md): 연속한 거듭제곱이 8 과 9 뿐이라는 Catalan 추측의 증명, 소수 지수로의 축소, Cassels 정리와 이중 Wieferich 조건
  - [AKS 소수 판정법](aks-primality-test.md): $(X+a)^n\equiv X^n+a$ 를 $X^r-1$ 을 법으로 확인해 소수 여부를 결정론적 다항시간에 가르는 알고리즘
- [분기군](ramification-groups.md): 분해군, 관성군, Frobenius 원소와 야생 분기를 재는 하첨자·상첨자 여과, 차분과 Artin 도체
- [Dirichlet 단수 정리](dirichlet-unit-theorem.md): 단수군의 계수와 조절자, 류수 공식
- [아델](adeles.md): 수체의 모든 자리를 묶은 국소콤팩트 위상환과 그 위의 [Haar 측도](haar-measure.md)
  - [이진 이차형식](binary-quadratic-forms.md): 판별식을 고정한 동치류의 축약 대표와 Gauss 합성이 주는 유형군, 이데알 류군과의 동형
  - [류수 1 문제](class-number-one.md): 소인수분해가 유일한 허이차체 아홉 개, 류수 공식의 비유효성과 특이 모듈러 값으로 얻은 상한
  - [S-단위 방정식](s-unit-equation.md): 단위군에서 푸는 $u+v=1$, Thue 방정식과 정수점 유한성의 공통 환원
    - [Thue–Mahler 방정식](thue-mahler-equation.md): 이진형식의 값이 정해진 소수들의 곱인 서로소 정수 쌍, p 진 근사가 주는 유한성과 Baker 하한의 p 진 판이 주는 유효 상계
  - [대수군의 Tamagawa 수](tamagawa-numbers.md): 불변 미분형식으로 정한 아델 점의 몫의 부피, 단순연결 반단순군에서 1 이라는 Weil 추측과 질량 공식
- [유체론](class-field-theory.md): 수체의 아벨 확대를 아이디얼류군으로 분류하는 상호법칙
  - [국소 유체론](local-class-field-theory.md): 국소체의 아벨 확대를 그 곱셈군으로 분류하는 상호법칙과 노름 잉여 기호
  - [Brauer 군](brauer-groups.md): 중심단순대수의 Brauer 동치류가 이루는 군과 유체론이 주는 그 계산
  - [복소 곱셈](complex-multiplication.md): 허이차체의 아벨 확대를 타원곡선의 특수값으로 생성하는 이론

## 해석적 정수론과 L 함수

먼저 읽을 갈래: 대수적 수체와 유체론. 먼저 읽을 것: [해석적 연속](analytic-continuation.md)(복소해석 개관), [Euler–Mascheroni 상수](euler-mascheroni-constant.md)(해석학 개관), [중심극한정리](central-limit-theorem.md)(확률 개관, Erdős–Kac 정리에만 쓴다). 시작 문서: [Dirichlet 급수](dirichlet-series.md).

- [Dirichlet 급수](dirichlet-series.md): 계수에 $n^{-s}$ 를 붙인 급수, 수렴 가로선과 합성곱의 곱 대응, Perron 공식
- [Riemann zeta 함수](riemann-zeta.md): 소수에 대한 Euler 곱, 함수방정식과 극
  - [Bernoulli 수](bernoulli-numbers.md): 거듭제곱의 합에 나타나는 유리수열과 zeta 함수의 음의 정수 특수값
  - [Euler–Maclaurin 공식](euler-maclaurin.md): 유한합과 적분의 차이를 도함수 값의 급수로 전개한다
  - [Poisson 합 공식](poisson-summation.md): 정수점 위의 합과 [Fourier 변환](fourier-transform.md)의 정수점 위 합이 같다는 항등식
  - [Mellin 변환](mellin-transform.md): 곱셈적 변수를 지수로 옮겨 함수방정식을 적분으로 쓰게 하는 변환
  - [다중 zeta 값](multiple-zeta-values.md): 순서 조건을 붙인 다중 급수, 스터플·셔플 두 곱셈 규칙과 이중 셔플 관계
  - [Apéry 정리](apery-theorem.md): ζ(3) 의 무리성, 분모보다 빨리 줄어드는 근사 분수열 aₙ/bₙ 과 Beukers 적분, 근사 지수 상한
- [Dirichlet 약수 문제](dirichlet-divisor-problem.md): 약수 개수 합의 오차항 지수, 쌍곡선 방법의 $\frac12$ 와 Hardy 의 하계 $\frac14$ 사이
- [Gauss 원 문제](gauss-circle-problem.md): 원 안의 정수점 수와 넓이의 차, 진동 급수로 쓴 Hardy 의 항등식과 같은 지수 범위
- [Chebyshev 추정](chebyshev-bounds.md): 이항계수의 소인수로 얻는 $\pi(x)$ 의 상하한과 Bertrand 가설
- [Mertens 정리](mertens-theorem.md): 소수 역수 합의 크기와 Euler 곱의 점근, 소수 정리를 쓰지 않는 세 추정
  - [매끄러운 수](smooth-numbers.md): 소인수가 모두 y 이하인 정수의 비율을 주는 Dickman 함수, Buchstab 항등식과 Canfield–Erdős–Pomerance 범위
  - [Erdős–Kac 정리](erdos-kac-theorem.md): 서로 다른 소인수의 개수에서 log log n 을 빼고 그 제곱근으로 나눈 값이 표준정규분포로 수렴한다는 정리, 분산 계산으로 얻는 Hardy–Ramanujan 정규 차수
- [소수 정리](prime-number-theorem.md): $\pi(x)$ 가 $x/\log x$ 에 점근한다는 정리와 임계선 위 비소멸의 역할
- [Dirichlet L 함수](dirichlet-l-functions.md): 지표로 꼰 급수와 등차수열의 소수 정리
  - [Siegel–Walfisz 정리](siegel-walfisz.md): 법이 $\log x$ 의 거듭제곱 이하인 등차수열의 소수 분포, Siegel 영점과 비유효 상수
    - [Siegel 영점](siegel-zeros.md): 실수 지표의 $L$ 함수가 $1$ 근처에 갖는 실영점이 많아야 하나라는 Landau–Page 정리, 유효한 상계와 Deuring–Heilbronn 현상
      - [Linnik 정리](linnik-theorem.md): 등차수열의 가장 작은 소수가 법의 거듭제곱 이하라는 정리와 Linnik 상수
  - [Chebotarev 밀도 정리](chebotarev.md): Galois 확대에서 Frobenius 켤레류가 균등하게 분포한다는 정리
    - [Artin 원시근 추측](artin-primitive-root-conjecture.md): 주어진 정수가 원시근이 되는 소수의 비율, Artin 상수와 Hooley 의 조건부 증명
  - [Dedekind zeta 함수](dedekind-zeta.md): 아이디얼 노름에 대한 zeta 함수의 함수방정식, 류수·조절자·판별식으로 적히는 s=1 의 유수
  - [Artin L 함수](artin-l-functions.md): Galois 표현의 Frobenius 특성다항식으로 만든 L 함수, Brauer 유도 정리와 Artin 추측
  - [Tate 의 zeta 적분](tate-zeta-integral.md): 아델 위의 적분 하나로 Hecke L 함수의 함수방정식을 얻는 방법
  - [Gauss 합](gauss-sums.md): 가법 지표와 곱셈 지표의 합, 절댓값과 부호의 결정
    - [Pólya–Vinogradov 부등식](polya-vinogradov-inequality.md): 지표의 구간 합이 구간 길이와 상관없이 √p(1+log p) 이하라는 부등식, Gauss 합 전개와 등비급수로 하는 증명, Paley 의 하한과 Montgomery–Vaughan 의 조건부 상한, 가장 작은 제곱비잉여
  - [Stickelberger 원소](stickelberger.md): Gauss 합의 소인수분해가 주는 류군의 소멸자
  - [Kubota–Leopoldt p 진 zeta 함수](kubota-leopoldt-zeta.md): Bernoulli 수의 Kummer 합동으로 $\mathbb Z_p$ 위에 이은 zeta 함수, [Iwasawa 대수](iwasawa-algebra.md)의 멱급수 표현과 Leopoldt 의 $s=1$ 공식
- [체 방법](sieve-methods.md): 작은 소수의 배수를 걸러 남는 개수를 재는 Brun 의 절단과 Selberg 의 가중
  - [큰 체](large-sieve.md): 소수마다 절반을 거르는 문제의 지수합 부등식과 Bombieri–Vinogradov 정리
  - [행운수](lucky-numbers.md): 값이 아니라 목록의 자리로 지우는 체에서 남는 수, k 번째 행운수가 k 번째 단계에서 정해지는 까닭, 소수 정리 꼴의 개수와 행운 소수
  - [Vaughan 항등식](vaughan-identity.md): von Mangoldt 함수를 쌍선형합으로 가르는 항등식, Type I 과 Type II 합의 추정
  - [Heath-Brown 항등식](heath-brown-identity.md): von Mangoldt 함수를 Möbius 함수와 1, log 의 합성곱 교대합으로 쓰는 항등식, 변수 길이를 고르는 분류
  - [Chen 정리](chen-theorem.md): 짝수가 소수와 거의 소수의 합이라는 결론, 가중 체와 전환 원리
  - [소수 간격](prime-gaps.md): 연속한 소수의 차의 하한과 상한, 허용집합과 유계 간격
  - [Green–Tao 정리](green-tao-theorem.md): 소수 안의 임의 길이 등차수열, 의사무작위 측도에 대한 상대적 Szemerédi 정리와 전이 원리, 절단 약수합으로 만든 막는 측도
  - [Cramér 추측](cramer-conjecture.md): 소수를 독립 시행으로 바꾼 모형이 주는 최대 간격 $(\log p)^2$ 와 Maier 정리가 드러낸 모형의 어긋남
- [Riemann 가설](riemann-hypothesis.md): 영점의 실수부와 소수 계량 함수의 오차, GRH(generalized Riemann hypothesis) 의 응용
  - [쌍 상관 추측](pair-correlation-conjecture.md): 임계선 위 영점의 간격 분포와 무작위 행렬 고윳값 통계의 일치

## 모듈러 형식

먼저 읽을 갈래: 해석적 정수론과 L 함수. 시작 문서: [모듈러 군](modular-group.md).

- [모듈러 군](modular-group.md): 정수 성분이고 행렬식이 1 인 행렬의 상반평면 작용, 격자의 모양과 τ ↦ −1/τ, τ ↦ τ+1, 기본 영역 정리와 생성원, Z/2 ∗ Z/3, 넓이 π/3
  - [합동 부분군](congruence-subgroups.md): 성분을 N 으로 나눈 나머지로 정한 Γ(N), Γ₁(N), Γ₀(N), 축소 사상의 전사성과 지수 공식, 기본 영역과 첨점
    - [Selberg 보조정리](selberg-lemma.md): 유한생성 행렬군에 비틀림 없는 부분군이 유한 지수로 들어 있다는 정리, N ≥ 3 의 주합동 부분군이 비틀림 없다는 Minkowski 의 계산과 잉여 유한성
- [모듈러 형식](modular-forms.md): 상반평면 위에서 모듈러 군의 작용에 무게만큼 변하는 정칙함수
  - [j 불변량](j-invariant.md): 좌표 변환으로 바뀌지 않는 타원곡선 계수의 조합 1728·4a³/(4a³+27b²), 동형 판정, 모듈러 함수와 q 전개, 허수 이차 무리수에서의 정수값과 −640320³
- [Eisenstein 급수](eisenstein-series.md): 격자합으로 만든 모듈러 형식과 첨점 형식의 여공간
- [Hecke 작용소](hecke-operators.md): 이중 잉여류가 Fourier 계수에 주는 작용과 고유형식의 Euler 곱
  - [생성함수](generating-functions.md): 수열을 멱급수의 계수로 적어 조작을 대수 연산으로 바꾸는 장치
  - [theta 급수](theta-series.md): 격자의 표현 개수를 계수로 갖는 반정수 무게 형식
    - [분할수](partitions.md): 자연수를 더하기로 쪼개는 방법의 수와 그 생성함수의 모듈러성
      - [Dedekind eta 함수](dedekind-eta-function.md): 분할수 생성함수의 역수에 q^(1/24) 를 곱한 무게 1/2 함수, τ ↦ −1/τ 변환식과 Dedekind 합, η²⁴ = Δ, eta 몫이 모듈러 형식이 되는 조건
        - [Dedekind 합](dedekind-sums.md): 톱니 함수 두 개를 곱해 더한 유리수, eta 변환식의 단위근, 상호법칙과 유클리드 알고리즘 꼴의 계산, s(1,k) 와 여접 합
      - [Mock 모듈러 형식](mock-modular-forms.md): 완비화에서 비정칙 항을 더해야 변환 규칙을 되찾는 급수
      - [Dyson 의 rank 와 crank](dyson-rank-crank.md): 분할수 합동을 설명하는 두 통계와 그 생성함수
      - [Rogers–Ramanujan 항등식](rogers-ramanujan-identities.md): 간격 분할의 급수와 법 5 의 무한곱이 같다는 두 등식, 연분수와 Γ(5) 의 모듈러성
    - [구 채우기](sphere-packing.md): 격자와 부호가 정하는 최대 밀도
    - [E₈ 격자](e8-lattice.md): 좌표합이 짝수인 정수점과 반정수점을 모은 8 차원 짝 유니모듈러 격자, theta 급수가 $E_4$ 이고 근이 240 개
    - [Weil 표현](weil-representation.md): 심플렉틱 군의 메타플렉틱 덮개가 theta 함수에 주는 표현
      - [Shimura 대응](shimura-correspondence.md): 반정수 무게 형식과 정수 무게 형식을 잇는 Hecke 가환 사상
      - [Siegel–Weil 공식](siegel-weil.md): theta 적분의 평균이 Eisenstein 급수와 같다는 등식
        - [질량 공식](mass-formula.md): 유형 안의 격자를 자기동형군의 크기로 가중해 더한 값
          - [Niemeier 격자](niemeier-lattices.md): 차원 24 의 짝 유니모듈러 격자 24 개의 분류
- [모듈러 곡선](modular-curves.md): 상반평면의 몫으로 얻는 대수곡선과 그 위의 모듈러 해석
  - [모듈러 기호](modular-symbols.md): 측지선의 호몰로지류로 Hecke 작용과 특수값을 유한 계산으로 바꾸는 표현
  - [Hida 이론](hida-theory.md): 보통 부분으로 자른 형식의 공간을 무게에 대한 멱급수환 위 유한 평탄 가군으로 묶어 무게를 변수로 움직이는 족
    - [과수렴 모듈러 기호](overconvergent-modular-symbols.md): 분포 가군에 값을 둔 기호와 p 진 L 함수의 계산
    - [고유다양체](eigenvariety.md): $U_p$ 의 특성 멱급수의 영점 자취 위에 Hecke 고윳값을 올린 강체해석공간, 기울기를 열어 둔 족
- [Maass 형식](maass-forms.md): Laplace 작용소의 고유함수인 비정칙 자기동형 형식
  - [Selberg 대각합 공식](selberg-trace-formula.md): Laplace 스펙트럼의 합과 닫힌 측지선의 합을 잇는 등식
- [Bianchi 모듈러 형식](bianchi-modular-forms.md): 허수이차체 위에서 쌍곡 3 공간의 조화 1-형식으로 정의한 무게 2 형식, 첨점 코호몰로지 실현, 기저 변환 계수 a_p²−2p, 타원곡선과의 대응
- [Hilbert 모듈러 형식](hilbert-modular-forms.md): 총실수체 위에서 실매장마다 변수를 둔 Hⁿ 위의 형식, Koecher 원리, Eisenstein 급수의 대각선 제한과 ζ_K(1−k) 의 유리성
- [Siegel 모듈라이 다양체](siegel-modular-variety.md): 주편극을 갖춘 복소 토러스를 분류하는 Siegel 상반공간의 몫
  - [Siegel 모듈러 형식](siegel-modular-forms.md): 그 몫 위 선다발의 절단으로 얻는 여러 변수의 모듈러 형식
    - [Jacobi 형식](jacobi-forms.md): 차수 2 Siegel 형식을 한 변수로 전개한 계수. 지표 1 의 공간이 반정수 가중치 형식과 동형이다
      - [파라모듈러 형식](paramodular-forms.md): 수준 N 의 파라모듈러 군 K(N) 에 대한 차수 2 형식, 지수 N 의 Jacobi 형식에서 만드는 Gritsenko 승강, 가중치 2 소수 수준에서 처음 승강이 아닌 형식이 나오는 277, 아벨 곡면과 짝짓는 파라모듈러 추측
    - [Igusa 불변량](igusa-invariants.md): 종수 2 곡선을 정의하는 이진 6차형식의 불변량 $J_2,J_4,J_6,J_{10}$ 과 그 비로 얻는 모듈라이 공간의 좌표
  - [Shimura 다양체](shimura-varieties.md): 환원군과 Hermite 대칭영역의 쌍으로 모듈러 곡선과 Siegel 모듈라이 다양체를 한 구성으로 묶은 것. 수체 위의 모형과 코호몰로지 위의 Hecke 작용
    - [André–Oort 추측](andre-oort-conjecture.md): 부분다양체 위의 특수점이 특별 부분다양체 유한 개로 설명된다는 진술, 특이 모듈러스와 Pila 의 o-최소 증명
- [직교 모듈러 형식](orthogonal-modular-forms.md): 서명 (2, n) 격자의 직교군에 대한 여러 변수의 모듈러 형식, 관 영역 모형, 작은 n 에서 타원·Hilbert·Siegel 형식과의 대응, Koecher 원리, 특이 무게
- [Borcherds 곱](borcherds-products.md): 무게 $1/2$ 형식의 계수를 지수로 올려 만든 무한곱 모듈러 형식
- [괴물 달빛 추측](monstrous-moonshine.md): $j$ 함수의 계수와 괴물군 표현의 차원이 일치한다는 추측과 그 증명
  - [Umbral moonshine](umbral-moonshine.md): Niemeier 격자마다 붙는 mock 모듈러 형식과 유한군의 대응

## 타원곡선과 BSD 추측

먼저 읽을 갈래: 모듈러 형식. 시작 문서: [Néron–Tate 높이와 Mordell–Weil 정리](canonical-height.md).

- [Néron–Tate 높이와 Mordell–Weil 정리](canonical-height.md): 유리점의 군이 유한생성이라는 정리와 그 증명에 쓰는 높이함수
  - [Nagell–Lutz 정리](nagell-lutz-theorem.md): 정수 계수 곡선의 유리 비틀림점은 정수 좌표이고 y = 0 이거나 y² 이 4a³ + 27b² 를 나눈다는 정리, 비틀림 부분군의 유한 계산
  - [Néron 모델](neron-models.md): 아벨 다양체를 정수환 위로 넓힌 매끄러운 군 스킴, 성분군과 Tamagawa 수, Néron–Ogg–Shafarevich 판정법
  - [Arakelov 기하](arakelov-geometry.md): 무한 자리에 Hermite 계량을 더한 산술 곡면의 교차이론, 산술 차수와 Faltings–Hriljac 정리
  - [Faltings 정리](faltings-theorem.md): 종수 2 이상 곡선의 유리점이 유한 개라는 정리, Shafarevich 추측과 Parshin 트릭을 거치는 증명
  - [Mordell–Lang 추측](mordell-lang.md): 유한생성 부분군과 부분다양체의 교집합이 아벨 부분다양체의 잉여류 유한 개로 설명된다는 진술, Mordell 추측을 포함한다
    - [Manin–Mumford 추측](manin-mumford-conjecture.md): 부분다양체 위의 꼬임점이 꼬임 잉여류 유한 개로 설명된다는 Raynaud 정리, Galois 켤레 하한과 Pila–Zannier 증명
    - [Zilber–Pink 추측](zilber-pink-conjecture.md): 부분다양체와 특별 부분다양체의 비전형 교차가 유한 개라는 진술, 곱셈군 안 곡선의 Bombieri–Masser–Zannier 정리
  - [Siegel 의 정수점 정리](siegel-integral-points.md): 종수와 무한원점의 개수로 가른 정수점의 유한성, 유효 상한의 두 길
  - [Szpiro 추측](szpiro-conjecture.md): 최소 판별식이 도체의 $6+\varepsilon$ 제곱 이하라는 추측, 변형판과 abc 추측의 동치, 높이 하한
    - [Lang 의 높이 하한 추측](lang-height-lower-bound.md): 비틀림이 아닌 유리점의 정준 높이가 판별식의 로그에 비례하는 값 이상이라는 추측, Szpiro 비가 유계인 곡선의 Hindry–Silverman 정리와 정수 j 불변량의 Silverman 정리
- [Selmer 군과 Tate–Shafarevich 군](selmer-tate-shafarevich.md): 국소 조건으로 자른 코호몰로지 군과 계수 계산의 장애
  - [Poitou–Tate 완전열](poitou-tate.md): 국소 항과 대역 항을 잇는 아홉 항 완전열
- [Birch–Swinnerton-Dyer 추측](birch-swinnerton-dyer.md): $L$ 함수의 $s=1$ 소멸 차수가 계수와 같다는 추측
  - [Heegner 점과 Gross–Zagier 공식](heegner-points.md): 복소 곱셈 점의 높이와 $L$ 함수 미분값의 등식
    - [Gross–Kohnen–Zagier 정리](gross-kohnen-zagier.md): 판별식마다 만든 Heegner 점을 계수로 삼은 급수가 무게 $3/2$ 의 모듈러 형식이라는 정리
  - [Euler 계](euler-systems.md): 노름 관계로 묶인 코호몰로지류의 족이 Selmer 군의 상한을 준다
    - [Kolyvagin–Logachev 정리](kolyvagin-logachev.md): 소멸 차수 1 일 때 계수와 Tate–Shafarevich 군의 유한성
    - [Kolyvagin 계](kolyvagin-systems.md): Euler 계의 파생류를 공리로 바꾸어 상한을 정확한 등식으로 만드는 틀
- [Tate 곡선](tate-curve.md): 분해 곱셈적 환원을 갖는 곡선의 $p$ 진 균등화 $K^{\times}/q^{\mathbb Z}$ , Tate 주기와 $L$ 불변량
- [Chabauty 방법](chabauty-method.md): 유리점 군의 계수가 종수보다 작을 때 유리점을 $p$ 진 적분의 영점으로 세는 방법
  - [Coleman 적분](coleman-integration.md): 잔차 원판의 항별 적분을 Frobenius 작용으로 이어 붙인 $p$ 진 적분, 영점 개수의 상한
    - [p 진 다중 zeta 값](p-adic-multiple-zeta-values.md): 같은 단어의 반복 Coleman 적분, 접기저점 정규화와 p 진 Drinfeld 결합자
    - [p 진 L 함수](p-adic-l-function.md): 모듈러 기호로 만든 $\mathbb Z_p^\times$ 위 측도의 적분, 복소 특수값을 보간하고 Iwasawa 주추측의 해석적 변에 놓이는 함수
      - [Iwasawa 주추측](iwasawa-main-conjecture.md): 류군의 특성 아이디얼과 p 진 L 함수가 같다는 등식
    - [p 진 높이](p-adic-height.md): 국소 분해의 로그를 $p$ 진 로그로 바꾸고 $p$ 자리를 Coleman 적분으로 채운 높이쌍, $p$ 진 BSD 의 조절자
    - [Chabauty–Kim 방법](chabauty-kim.md): 기본군의 깊은 몫으로 Chabauty 를 반복해 계수 조건을 $r\lt g+s-1$ 로 느슨하게 만든 방법
  - [Mordell–Weil 시브](mordell-weil-sieve.md): 유리점의 잉여류를 소수마다 환원해 걸러내는 절차, 유리점 목록의 완결과 부재 증명

## Langlands 강령과 자기동형 표현

먼저 읽을 갈래: 모듈러 형식. 시작 문서: [Langlands 강령](langlands-program.md).

- [Langlands 강령](langlands-program.md): 유체론의 상호법칙을 비가환 군의 자기동형 표현으로 확장하려는 프로그램
  - [Jacquet–Langlands 대응](jacquet-langlands.md): 사원수 대수의 표현과 두 차원 일반선형군의 첨점 표현을 잇는 대응
  - [Langlands–Tunnell 정리](langlands-tunnell.md): 사영 상이 가해군인 2 차원 홀수 Artin 표현이 무게 1 새형식에서 온다는 정리, 순환 확대의 기저변환으로 증명
- [Godement–Jacquet 적분](godement-jacquet.md): 행렬대수 위의 적분으로 표준 $L$ 함수의 함수방정식을 얻는 방법
- [Satake 동형](satake-isomorphism.md): 비분기 Hecke 대수와 쌍대군의 표현환이 같다는 동형
  - [Rankin–Selberg 적분](rankin-selberg.md): 두 형식의 곱에 Eisenstein 급수를 짝지어 꼰 $L$ 함수를 얻는 적분
    - [Whittaker 모형](whittaker-models.md): 퇴화 지표에 대한 함수 모형과 그 유일성이 주는 Euler 곱 분해
      - [Casselman–Shalika 공식](casselman-shalika.md): 구면 Whittaker 함수의 값을 쌍대군의 기약지표로 주는 공식
  - [기하학적 Satake 대응](geometric-satake.md): 아핀 Grassmann 다양체의 퍼버스 층 범주와 쌍대군 표현 범주의 동치
    - [MV 순환](mv-cycles.md)(Mirkovic–Vilonen): 그 동치에서 표현의 무게 공간 기저를 주는 순환
    - [기하학적 Langlands 강령](geometric-langlands.md): 곡선 위 다발의 모듈라이에서 층의 범주 사이 동치로 올린 대응
- [기본 보조정리](fundamental-lemma.md): 두 군의 대각합 공식을 비교하는 데 필요한 국소 궤도적분 항등식

## Galois 표현과 p 진 Hodge 이론

먼저 읽을 갈래: Langlands 강령과 자기동형 표현. 시작 문서: [Galois 표현](galois-representations.md).

- [Galois 표현](galois-representations.md): 절대 Galois 군의 연속 표현과 기하에서 오는 그 예
  - [대수적 K 이론](algebraic-k-theory.md): Quillen–Lichtenbaum 정리가 수체의 $K$ 군을 에탈 코호몰로지로 계산한다
  - [Eichler–Shimura 관계](eichler-shimura.md): 모듈러 곡선 위에서 Hecke 작용소가 Frobenius 와 그 쌍대의 합으로 적히는 등식. 이 등식으로 고유형식에서 2 차원 Galois 표현을 만든다
  - [Dwork 의 유리성 정리](dwork-rationality.md): 유한체 위 다양체의 zeta 함수가 유리함수라는 $p$ 진 증명
    - [Deligne 의 Weil 추측 증명](deligne-weil-conjectures.md): Frobenius 고윳값의 절댓값을 확정하는 Riemann 가설 부분
      - [Weil 지표합 한계](weil-character-sum-bound.md): 다항식의 값에 곱셈 지표를 넣은 합이 (d−1)√q 이하라는 부등식, y² = x³ + x 의 p = 5 점 세기와 합 −2, 곡선 yᵐ = f(x) 의 제타 함수로 하는 증명, 이차식의 합 −(a/p), Hasse 한계, 가법 지표의 합, Stepanov 의 초등적 증명
        - [Burgess 한계](burgess-bound.md): 길이가 p 의 1/4 제곱보다 조금 긴 구간에서 지표합이 구간 길이보다 작은 차수라는 부등식, 구간을 ab 만큼 밀어 모은 합, 짧은 합의 2r 제곱 평균과 Weil 한계, [Hölder 부등식](holder-inequality.md)과 귀납법, 가장 작은 제곱비잉여와 원시근, L 함수의 아볼록 상한. 먼저 Pólya–Vinogradov 부등식을 읽는다
          - [가장 작은 제곱비잉여](least-quadratic-nonresidue.md): 법 p 의 어떤 제곱과도 합동이 아닌 가장 작은 양의 정수, 법 23 의 5, 그 값이 소수라는 것, 매끄러운 수의 비율을 쓴 Vinogradov 의 지수 1/(2√e) 와 Burgess 의 1/(4√e), 일반화된 Riemann 가설 아래 Bach 의 2(log p)², 이차 상호법칙으로 만드는 큰 값과 Linnik 의 드문 예외
            - [가장 작은 원시근](least-primitive-root.md): 법 p 의 가장 작은 원시근 g(p), 법 41 의 6, Vinogradov 의 지시함수 공식과 √p log p 꼴 상한, Burgess 의 지수 1/4, 일반화된 Riemann 가설 아래 Shoup 의 상한, g(p) ≥ nₚ 와 평균
  - [Herbrand–Ribet 정리](herbrand-ribet.md): 류수의 $p$ 부분과 Bernoulli 수 합동의 동치
- [p 진 Hodge 이론](p-adic-hodge-theory.md): 국소 $p$ 진 표현을 de Rham, 반안정, 결정적 등급으로 가르는 이론
  - [Sen 이론](sen-theory.md): Hodge–Tate 표현의 무게를 Lie 작용으로 읽는 이론
  - [Fontaine–Mazur 추측](fontaine-mazur.md): 기하에서 오는 표현을 국소 조건으로 판정하는 추측
  - [Galois 표현의 변형환](deformation-rings.md): 잉여 표현의 올림을 매개하는 보편환과 그 국소 조건
    - [Serre 추측과 Khare–Wintenberger 정리](serre-conjecture.md): 2 차원 mod $p$ 표현이 모듈러라는 추측과 그 증명
      - [Fermat 마지막 정리](fermats-last-theorem.md): Frey 곡선, 레벨 낮추기, 반안정 곡선의 모듈러성으로 $x^n+y^n=z^n$ 의 해가 없음을 보이는 증명과 Kummer 의 정칙 소수 경우
  - [강체해석공간](rigid-analytic-spaces.md): 허용 덮개만 인정하는 Grothendieck 위상 위에 친화 준위를 붙여 비아르키메데스 체에서 해석접속을 되살린 공간
  - [Fargues–Scholze 기하화](fargues-scholze.md): 번들의 모듈라이 위에서 국소 Langlands 를 층으로 다시 쓴 구성

## L 꾸러미와 주기 공식

먼저 읽을 갈래: Galois 표현과 p 진 Hodge 이론. 시작 문서: [Vogan L 꾸러미](vogan-packets.md).

- [Vogan L 꾸러미](vogan-packets.md): 한 L 매개변수에 모이는 표현의 꾸러미와 그 내부 매개화
  - [Arthur 매개변수](arthur-parameters.md): L 매개변수에 $\mathrm{SL}\_2$ 를 더해 비템퍼드 표현까지 분류하는 매개변수
    - [Speh 표현](speh-representations.md): 첨점 표현의 분할에서 얻는 잉여 스펙트럼의 표현
  - [Gan–Gross–Prasad 추측](gan-gross-prasad.md): 부분군에 제한한 주기의 비소멸과 $L$ 함수 중심값의 대응
    - [Waldspurger 정리](waldspurger-formula.md): 토릭 주기의 제곱과 꼰 $L$ 함수 중심값의 등식
      - [Tunnell–Saito 공식](tunnell-saito.md): 그 주기가 소멸하지 않는 사원수 대수를 $\varepsilon$ 인자로 판정하는 공식

## Iwasawa 이론과 비틀림점

먼저 읽을 갈래: Galois 표현과 p 진 Hodge 이론. 시작 문서: [Sato–Tate 분포](sato-tate.md).

- [Sato–Tate 분포](sato-tate.md): Frobenius 각이 반원 측도를 따른다는 분포 정리
  - [Lang–Trotter 추측](lang-trotter.md): 고정한 $a_p$ 값이 나타나는 소수의 개수에 대한 추측
- [Eisenstein 아이디얼과 Mazur 의 비틀림점 정리](eisenstein-ideal.md): 유리수체 위 타원곡선의 비틀림군이 15 가지뿐이라는 정리
  - [Merel 의 일양 유계성 정리](merel-theorem.md): 비틀림군의 크기가 수체의 차수만으로 유계라는 정리
- [Vandiver 추측](vandiver-conjecture.md): 순환체 류군의 $p$ 부분에서 짝수 지표 성분이 소멸한다는 주장
- [Greenberg 추측](greenberg-conjecture.md): 총실수체의 $\mathbb Z_p$ 확대 탑에서 류수의 $p$ 부분이 유계라는 주장

## 지수합과 영점 통계

먼저 읽을 갈래: Iwasawa 이론과 비틀림점. 시작 문서: [원법](circle-method.md).

- [원법](circle-method.md): 가법적 문제의 해의 개수를 지수합의 주기 적분으로 적고 단위원을 주 호와 부 호로 가르는 절차, Waring 문제와 삼소수 정리
  - [Goldbach 추측](goldbach-conjecture.md): 짝수를 두 소수의 합으로 쓰는 문제의 주 호 점근식과 삼소수 형태의 증명
  - [Waring 문제](waring-problem.md): 모든 자연수를 $k$ 제곱수의 합으로 쓰는 데 드는 항의 개수, 모든 수를 덮는 $g(k)$ 와 충분히 큰 수를 덮는 $G(k)$ 의 구분
  - [Vinogradov 평균값 정리](vinogradov-mean-value.md): 차수 $k$ 까지의 지수합의 $2s$ 제곱 평균이 세는 멱합 방정식의 해 개수, 효율적 합동법과 분해 정리가 준 주 추측
- [Kloosterman 합](kloosterman-sums.md): 역원을 지수에 올린 합의 Weil 상계 $2\sqrt p$ 와 Salié 합의 닫힌 꼴, 모듈러 형식의 계수와 원법의 오차항에서의 쓰임
  - [Petersson 공식](petersson-formula.md): 정칙 첨점 형식 기저의 Fourier 계수 가중 합을 대각 항과 Kloosterman 합의 Bessel 가중 합으로 가르는 등식, $L$ 함수의 적률과 비소멸
    - [Kuznetsov 공식](kuznetsov-formula.md): Kloosterman 합의 가중 합과 Maass 형식 계수의 스펙트럼 합을 잇는 등식, 이동 합성곱 합과 아족 평균
  - [저수준 영점](low-lying-zeros.md): 족을 모아 재는 임계점 근처 영점의 분포, 세 대칭형 커널과 곡선족의 모노드로미

## 곡선의 점 세기와 동종사상 암호

먼저 읽을 갈래: Iwasawa 이론과 비틀림점. 시작 문서: [Schoof–Elkies–Atkin 알고리즘](sea-algorithm.md).

- [Schoof–Elkies–Atkin 알고리즘](sea-algorithm.md): 분할 다항식과 동종사상으로 유한체 위 타원곡선의 점의 개수를 세는 다항시간 알고리즘
- [Kedlaya 알고리즘](kedlaya-algorithm.md): 결정적 코호몰로지의 Frobenius 행렬로 초타원곡선의 zeta 함수를 계산하는 절차
- [쌍선형 암호](pairing-based-cryptography.md): Weil 쌍과 Tate 쌍을 쓰는 암호 구성과 그 안전성 가정
- [초특이 동종사상 그래프](supersingular-isogeny-graphs.md): 초특이 곡선을 정점으로 하는 확장자 그래프와 동종사상 기반 암호
  - [Deuring 대응](deuring-correspondence.md): 초특이 곡선의 자기준동형환과 사원수 대수의 아이디얼의 대응

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [정수의 합동](modular-arithmetic.md)
- [Dedekind 정역](dedekind-domains.md)
- [격자](lattices.md)
- [모듈러 형식](modular-forms.md)

#number_theory #overview
