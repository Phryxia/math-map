# 타원곡선

# 개요

**타원곡선(elliptic curve)** 은 체 위의 매끄러운 삼차 곡선에 무한원점을 더한 것이고, 그 점들은 기하적인 덧셈으로 아벨군을 이룬다. $y^2=x^3-2x$ 위의 두 점을 직선으로 이으면 그 직선이 곡선과 셋째 점에서 다시 만나고, 이것으로 점 두 개에서 새 점 하나를 얻는 계산이 정해진다. 타원곡선의 이론은 이 덧셈으로 유리점 전체의 구조를 분석하고, 유한체 위에서는 이 덧셈을 반복하는 계산을 암호에 쓴다.

# 직관

$y^2=x^3-2x$ 위의 두 점 $P=(-1,1)$ 과 $Q=(0,0)$ 을 잇는 직선은 $y=-x$ 다. 대입하면 $x^3-x^2-2x=x(x-2)(x+1)=0$ 이므로 교점의 $x$ 좌표가 $-1,\thinspace 0,\thinspace 2$ 이고 세 번째 교점은 $(2,-2)$ 다. 삼차식의 근이 셋이므로 두 점을 알면 세 번째 교점이 항상 따라온다. 그 점을 $x$ 축에 대해 반사한 $(2,2)$ 를 $P+Q$ 로 정의한다.

직선이 수직이면 세 번째 교점이 없으므로 무한원점 $O$ 를 더해 항등원으로 삼고, 같은 점 둘을 더할 때는 직선 대신 접선을 쓴다. 이렇게 정한 연산에서 닫힘, 항등원, 역원, 교환법칙은 정의에서 바로 보인다. 결합법칙만 좌표로 전개하면 큰 다항식 항등식이 되어 따로 증명해야 한다.

같은 식을 원소가 $5$ 개인 [유한체](finite-fields.md) $\mathbb F_5$ 에서 풀면 $x=0$ 에서 $y=0$, $x=1,2,3,4$ 에서 각각 $y$ 가 둘이므로 무한원점까지 점이 $10$ 개다. 덧셈 공식은 사칙연산만 쓰므로 이 $10$ 개도 같은 덧셈으로 유한 아벨군이 된다. 이런 군에서 $P$ 와 $kP$ 로부터 $k$ 를 찾는 문제가 [이산로그](discrete-logarithm.md) 문제이고, 암호는 이 문제가 어렵다는 것을 쓴다.

# 정의

## Weierstrass 형

표수가 2, 3 이 아닌 체 $K$ 위에서 타원곡선은 다음 방정식의 해와 무한원점 $O$ 로 이루어진다.

$$
E:\thinspace y^2=x^3+ax+b,\qquad a,b\in K
$$

[판별식](discriminant.md)이 0 이 아니어야 한다.

$$
\Delta=-16\big(4a^3+27b^2\big)\ne0
$$

이 조건은 곡선에 특이점이 없다는 것과 같다. $y^2=x^3-2x$ 는 $4(-2)^3=-32\ne0$ 이므로 타원곡선이고, $y^2=x^3$ 은 $\Delta=0$ 이고 원점이 특이점이다.

## 덧셈 공식

$P=(x_1,y_1)$ , $Q=(x_2,y_2)$ , $P+Q=(x_3,y_3)$ 일 때 기울기는 다음과 같다.

$$
\lambda=\begin{cases}\dfrac{y_2-y_1}{x_2-x_1}&P\ne Q\cr\dfrac{3x_1^2+a}{2y_1}&P=Q\end{cases}
$$

$$
x_3=\lambda^2-x_1-x_2,\qquad y_3=\lambda(x_1-x_3)-y_1
$$

$x_1=x_2$ 이고 $y_1=-y_2$ 이면 $P+Q=O$ 다. 역원은 $-(x,y)=(x,-y)$ 다.

## 스칼라 곱

$kP$ 는 $P$ 를 $k$ 번 더한 것이다. 직관 절의 $P=(-1,1)$ 에서 접선의 기울기는 $(3-2)/2=1/2$ 이므로 $2P=(9/4,-21/8)$ 이다. $Q=kP$ 에서 $k$ 를 찾는 문제를 타원곡선 이산로그 문제(elliptic curve discrete logarithm problem)라 한다.

# 성질

## 스칼라 곱의 계산

$kP$ 는 반복 제곱과 같은 방식으로 $O(\log k)$ 번의 군 연산에 계산된다.

## 결합법칙

곡선 위 점들에 정수를 붙인 형식합을 인자(divisor)라 하고, 유리함수의 영점에 $+1$, 극점에 $-1$ 을 중복도만큼 붙인 인자를 주인자(principal divisor)라 한다. 계수의 합이 $0$ 인 인자들의 군을 주인자들로 나눈 몫이 인자류군(divisor class group)이다. 결합법칙은 곡선의 점들과 인자류군의 대응에서 나온다. 점 $P$ 를 인자 $\lbrack P\rbrack-\lbrack O\rbrack$ 에 대응시키면 세 점이 한 직선 위에 있다는 조건이 그 인자들의 합이 주인자라는 조건이 되고, 이 대응이 군 동형이다. 군 연산을 인자류군의 덧셈에서 물려받으므로 결합법칙이 따라온다.

## Hasse 정리

Hasse 정리(Hasse's theorem)에 의해 유한체 $\mathbb F_q$ 위 타원곡선의 점 개수는 $q+1$ 근처에 있다.

$$
\big|\thinspace\char35{}E(\mathbb F_q)-(q+1)\thinspace\big|\le2\sqrt q
$$

각 $x$ 에 대해 $x^3+ax+b$ 가 제곱수일 확률이 대략 절반이고 그때 $y$ 가 둘이므로 점이 평균 $q$ 개 남짓이라는 어림이 맞다는 진술이다. 오차가 $\sqrt q$ 규모라는 것이 유한체 위의 [Riemann 가설](riemann-hypothesis.md)에 해당하며 Hasse 가 증명하고 Weil 이 일반화했다. 직관 절의 $\mathbb F_5$ 에서는 $\vert10-6\vert=4\le2\sqrt5$ 다.

$\char35{}E(\mathbb F_q)$ 는 Schoof 알고리즘(Schoof's algorithm)으로 다항시간에 정확히 센다. 암호용 곡선의 위수가 큰 소인수를 갖는지 확인하는 절차가 이것이다.

## 군 구조

$$
E(\mathbb F_q)\cong\mathbb Z/n_1\mathbb Z\times\mathbb Z/n_2\mathbb Z,\qquad n_2\mid n_1,\ n_2\mid q-1
$$

대개 순환군이거나 순환군에 작은 인자가 붙은 형태다. 암호에서는 위수가 큰 소수인 순환 부분군을 골라 생성원으로 쓴다. 위수의 소인수가 모두 작으면 Pohlig–Hellman 알고리즘(Pohlig–Hellman algorithm)이 이산로그를 소인수별로 나누어 풀기 때문이다.

## Mordell–Weil 정리

[Mordell–Weil 정리](canonical-height.md)는 $E(\mathbb Q)$ 가 유한생성 아벨군이라는 정리다.

$$
E(\mathbb Q)\cong\mathbb Z^r\times T
$$

$T$ 는 유한한 비틀림 부분군이고 $r$ 이 계수다. [Mazur 의 비틀림점 정리](eisenstein-ideal.md)가 $T$ 로 가능한 군을 15 가지로 분류했다. $r$ 은 계산하기 어렵고, $\mathbb Q$ 위의 곡선들에서 계수가 유계인지도 알려져 있지 않다[^1].

[Birch–Swinnerton-Dyer 추측](birch-swinnerton-dyer.md)은 $r$ 이 곡선의 $L$ 함수가 $s=1$ 에서 갖는 영점의 차수와 같다는 추측이다.

## 두 군의 비교

| | 유한체 곱셈군 | 타원곡선군 |
|---|---|---|
| 최선 공격 | [지표 계산법](index-calculus.md), 준지수 | [Pollard rho 알고리즘](pollard-rho.md), $O(\sqrt N)$ |
| 128 비트 보안 | 3072 비트 | 256 비트 |
| 연산 비용 | 모듈러 곱셈 | 여러 번의 모듈러 곱셈 |
| 취약 사례 | 작은 표수 유한체 | 이상 곡선, 작은 매장 차수 |

$(\mathbb Z/p\mathbb Z)^\times$ 의 지표 계산법은 원소를 작은 소수들의 곱으로 쪼개는데, 타원곡선군의 원소는 좌표쌍이라 곱으로 쪼개지지 않고 작은 원소라는 개념도 없다. 알려진 공격은 일반 군 알고리즘뿐이고 그 시간이 $O(\sqrt N)$ 이므로, 같은 안전성에 더 짧은 키를 쓴다.

한 번의 점 덧셈은 여러 번의 체 연산이지만, 다루는 수가 작아 전체 계산은 유한체 곱셈군보다 가볍다.

$\char35{}E(\mathbb F_p)=p$ 인 이상 곡선(anomalous curve)에서는 가법군으로의 동형이 있어 이산로그가 다항시간에 풀리고, 매장 차수(embedding degree)가 작으면 Weil 쌍(Weil pairing)으로 문제를 유한체로 옮기는 MOV(Menezes–Okamoto–Vanstone) 공격이 통한다. 그래서 표준 곡선을 쓰거나 생성 시 이 조건들을 검사한다.

## 쌍선형 쌍

Weil 쌍과 Tate 쌍(Tate pairing)은 곡선의 점 둘을 받아 유한체의 원소를 내놓는 쌍선형 사상이다.

$$
e:E[n]\times E[n]\to\mu_n,\qquad e(aP,bQ)=e(P,Q)^{ab}
$$

$E[n]$ 은 $nP=O$ 인 점 $P$ 들의 군이고, $\mu_n$ 은 $1$ 의 $n$ 제곱근들의 곱셈군이다. 공격 도구로 먼저 쓰였고, 같은 성질로 신원 기반 암호, 짧은 서명, 세 사람의 1 회 키 교환이 구성된다. 쌍이 있는 군에서는 판정적 Diffie–Hellman 문제(decisional Diffie–Hellman problem)가 쉽고, 계산적 Diffie–Hellman 문제(computational Diffie–Hellman problem)는 어렵다고 여겨진다.

# 활용

- TLS(transport layer security), SSH(secure shell), 비트코인, Signal 이 타원곡선을 쓴다. 키 교환에 X25519, 서명에 Ed25519 나 ECDSA(elliptic curve digital signature algorithm)가 표준이고, Curve25519 계열은 상수 시간 구현이 쉽게 설계되었다. 스칼라 곱에서 비트에 따라 다른 연산을 하면 시간과 전력으로 비밀이 새므로 Montgomery 사다리(Montgomery ladder)처럼 비트와 무관한 구현을 쓴다.
- Lenstra 의 [타원곡선 인수분해](elliptic-curve-factorization.md)는 합성수를 법으로 하는 곡선에서 역원 계산이 실패하는 지점을 이용하며, 곡선을 바꿔 가며 반복할 수 있어 중간 크기 인수를 찾는 데 쓴다. [타원곡선 소수 증명](elliptic-curve-primality-proving.md)은 위수 계산으로 검증 가능한 증명서를 만든다.
- [Fermat 마지막 정리](fermats-last-theorem.md)의 증명은 가상의 반례에서 타원곡선을 만들고 그 곡선이 모듈러일 수 없음을 보인다. 모든 유리 타원곡선이 [모듈러 형식](modular-forms.md)에 대응한다는 모듈러성 정리(modularity theorem)는 Wiles, Taylor, Breuil, Conrad, Diamond 가 증명했다. 합동수 문제도 특정 타원곡선의 계수가 양수인지의 문제로 번역된다.
- [Shor 알고리즘](shor-algorithm.md)은 타원곡선 이산로그도 다항시간에 풀고, 키가 짧아 필요한 큐비트 수가 적다. 한편 곡선들 사이의 동종사상 그래프에서 경로를 찾는 문제는 양자 다항시간 알고리즘이 알려져 있지 않아 CSIDH(commutative supersingular isogeny Diffie–Hellman)와 SQIsign 같은 후양자 구성이 연구되고 있다[^2].

[^1]: J. Park, B. Poonen, J. Voight, M. M. Wood, *A heuristic for boundedness of ranks of elliptic curves*, Journal of the European Mathematical Society **21** (2019), 2859–2903. 계수의 유계성이 판정되지 않은 채임을 밝히고 유계라고 예측하는 휴리스틱을 세운다.
[^2]: W. Castryck, T. Lange, C. Martindale, L. Panny, J. Renes, *CSIDH: An Efficient Post-Quantum Commutative Group Action*, ASIACRYPT 2018, LNCS **11274**, 395–427. 동종사상 경로 찾기에 알려진 양자 알고리즘의 비용을 안전성 근거로 정리한다.

# 연관 문서

## 선수지식

- [이산로그](discrete-logarithm.md)
- [유한체](finite-fields.md)

## 더 알아보기

### 유리점의 산술

- [Nagell–Lutz 정리](nagell-lutz-theorem.md)
- [Néron–Tate 높이와 Mordell–Weil 정리](canonical-height.md)
- [Selmer 군과 Tate–Shafarevich 군](selmer-tate-shafarevich.md)
- [Siegel 의 정수점 정리](siegel-integral-points.md)
- [Szpiro 추측](szpiro-conjecture.md)
- [택시 수](taxicab-numbers.md)

### 국소적 구조

- [Tate 곡선](tate-curve.md)

### 고차원 일반화

- [아벨 다양체](abelian-varieties.md)

### 모듈러성과 복소 곱셈

- [j 불변량](j-invariant.md)
- [모듈러 곡선](modular-curves.md)
- [복소 곱셈](complex-multiplication.md)

### 사영기하에서의 쓰임

- [Poncelet 폐형 정리](poncelet-porism.md)

### 암호에서의 쓰임

- [타원곡선 인수분해](elliptic-curve-factorization.md)
- [쌍선형 암호](pairing-based-cryptography.md)

#number_theory #cryptography #group_theory
