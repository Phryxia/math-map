# 대수적 K 이론

# 개요

**대수적 K 이론(algebraic K-theory)** 은 환 위의 가군과 가역행렬에서 아벨군을 뽑아 그 환의 불변량으로 삼는 이론이다. 정수 성분의 가역행렬을 행 연산으로 단순하게 만들면, 다른 것은 모두 지워지고 [행렬식](determinants.md)의 부호 $\pm1$ 만 끝까지 남는다. 대수적 K 이론은 이렇게 남는 것을 군 $K_1$ 로 모으고, 같은 방식으로 만든 군 $K_0,K_2,K_3,\dots$ 를 계산해 환의 산술 정보를 얻는다.

# 직관

$K_0$ 은 사영 [가군](modules.md)이 직합에서 만드는 관계를 담고, $K_1$ 은 가군의 자기동형을 담는다. $K_2$ 는 한 단계 더 올라가, 자기동형을 기본행렬의 곱으로 적는 방식들 사이의 관계를 Steinberg 군의 핵으로 담는다. 같은 식으로 관계의 관계를 생성원과 관계로 적어 $K_3$ 을 만들려 하면 목록이 길어져 적을 수 없다.

관계를 손으로 적는 대신 관계를 담는 공간을 만든다. 이산군 $\mathrm{GL}(R)$ 의 [분류공간](classifying-spaces.md) $BGL(R)$ 은 [기본군](fundamental-group.md)이 $\mathrm{GL}(R)$ 이고 2 차 이상의 호모토피군은 전부 $0$ 이다. 여기에 세포를 더해 기본군만 아벨화하고 호몰로지는 그대로 두면 기본군이 $\mathrm{GL}(R)^{\mathrm{ab}}=K_1(R)$ 로 줄고, 보존된 [호몰로지](homology.md)가 2 차 이상의 호모토피군으로 나타난다. 이 조작은 $\mathrm{GL}(R)$ 의 교환자 부분군 $E(R)$ 이 완전군이라서 가능하고, 이렇게 나오는 호모토피군이 $K_n(R)$ 이다.

# 정의

## 낮은 차수

- $K_0(R)$ 은 유한생성 사영 $R$ 가군의 동형류가 직합에 대해 만드는 [Grothendieck 군](grothendieck-group.md)이다. 곧 동형류 $\lbrack P\rbrack$ 의 형식적 차 $\lbrack P\rbrack-\lbrack Q\rbrack$ 들의 군이고 $\lbrack P\oplus Q\rbrack=\lbrack P\rbrack+\lbrack Q\rbrack$ 이다.
- $K_1(R)=\mathrm{GL}(R)/E(R)$ 이다. $\mathrm{GL}(R)$ 은 $\mathrm{GL}(n,R)$ 들의 합집합이고 $E(R)$ 은 기본행렬이 생성하는 부분군이다.
- $K_2(R)$ 은 Steinberg 군(Steinberg group) $St(R)\to E(R)$ 의 핵이다. $St(R)$ 은 기본행렬이 만족하는 관계만을 관계로 두고 기본행렬의 기호로 생성한 군이다.

체 $k$ 위의 유한생성 [사영가군](projective-modules.md)은 유한차원 벡터공간이고 차원으로 분류된다. 그래서 $\lbrack V\rbrack\mapsto\dim V$ 가 $K_0(k)\cong\mathbb Z$ 를 준다. $R=\mathbb Z$ 이면 $E(\mathbb Z)=\mathrm{SL}(\mathbb Z)$ 이므로 $K_1(\mathbb Z)$ 의 원소는 행렬식의 부호로 정해지고, 개요의 $\pm1$ 이 $K_1(\mathbb Z)=\mathbb Z/2$ 다.

## Quillen 의 정의

$BGL(R)^{+}$ 는 분류공간 $BGL(R)$ 에 세포를 더해 기본군을 $K_1(R)$ 로 줄이고 호몰로지는 그대로 둔 공간이다. 이 조작을 **플러스 구성(plus construction)** 이라 한다. $n\ge1$ 이면 고차 $K$ 군을 다음 식으로 정의한다.

$$
K_n(R)=\pi_n\big(BGL(R)^{+}\big)
$$

$K_0$ 은 따로 둔다. $n=1$ 이면 $\pi_1(BGL(R)^{+})=\mathrm{GL}(R)^{\mathrm{ab}}=K_1(R)$ 이므로 낮은 차수의 정의와 같다.

# 성질

## 낮은 차수의 계산

- $R$ 이 [Dedekind 정역](dedekind-domains.md)이면 $K_0(R)\cong\mathbb Z\oplus\mathrm{Cl}(R)$ 이다.
- $R$ 이 가환환이면 $\det$ 이 $K_1(R)\to R^{\times}$ 의 분해를 주고, 수체의 정수환 $\mathcal O_F$ 에서는 $K_1(\mathcal O_F)=\mathcal O_F^{\times}$ 다.
- 체 $F$ 에서 $K_2(F)$ 는 Matsumoto 정리(Matsumoto's theorem)로 기호 $\lbrace a,b\rbrace$ 가 생성하고, 관계는 쌍선형성과 $\lbrace a,1-a\rbrace=1$ 뿐이다.
- [유한체](finite-fields.md)에서는 $K_{2i-1}(\mathbb F_q)=\mathbb Z/(q^{i}-1)$ 이고 $i\ge1$ 인 짝수 차수 $K_{2i}(\mathbb F_q)$ 는 $0$ 이다.

## 국소화 완전열

Dedekind 정역 $\mathcal O_F$ 와 그 분수체 $F$ 사이에 다음 [완전열](exact-sequences.md)이 존재한다.

$$
\cdots\to\bigoplus K_n(\mathcal O_F/\mathfrak p)\to K_n(\mathcal O_F)\to K_n(F)\to\bigoplus K_{n-1}(\mathcal O_F/\mathfrak p)\to\cdots
$$

직합은 $\mathcal O_F$ 의 영 아닌 소 아이디얼 $\mathfrak p$ 전체에 걸친다. 그 항이 유한체의 $K$ 군이므로 수체 쪽 계산이 위 값을 입력으로 쓴다.

## Quillen–Lichtenbaum 정리

Voevodsky, Rost, Suslin 등의 결과에 따르면, $F$ 가 수체, $p$ 가 홀수 소수, $n\ge2$ 이면 $p$ 진 $K$ 군에서 에탈 $K$ 군으로 가는 다음 사상이 동형이다.

$$
K_n(\mathcal O_F\lbrack 1/p\rbrack;\mathbb Z_p)\to K^{\mathrm{et}}_n(\mathcal O_F\lbrack 1/p\rbrack;\mathbb Z_p)
$$

우변은 [에탈 코호몰로지](etale-cohomology.md) 다음 군들을 항으로 갖는 스펙트럼열로 계산된다.

$$
H^i_{\mathrm{et}}\big(\mathcal O_F\lbrack 1/p\rbrack,\mathbb Z_p(j)\big)
$$

계수 $\mathbb Z_p(j)$ 는 원분 지표의 $j$ 제곱인 [Galois 표현](galois-representations.md)이다. 수체에서 이 코호몰로지는 단수군과 류군으로 계산되므로, 고차 $K$ 군의 비틀림 부분이 류군 정보로 옮겨진다.

## Z 의 K 군

| n | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $K_n(\mathbb Z)$ | $\mathbb Z$ | $\mathbb Z/2$ | $\mathbb Z/2$ | $\mathbb Z/48$ | $0$ | $\mathbb Z$ | $0$ | $\mathbb Z/240$ |

$\zeta(-1)=-1/12$ 와 $\zeta(-3)=1/120$ 의 분모에 2 를 곱하면 $24$ 와 $240$ 이다. 이 두 수는 [Bernoulli 수](bernoulli-numbers.md) $B_{2k}/4k$ 의 분모이기도 하고, 구면의 안정 [호모토피군](homotopy-groups.md)에서 im $J$ 부분의 크기다. $K_7(\mathbb Z)=\mathbb Z/240$ 은 이 수 그대로이고, $K_3(\mathbb Z)=\mathbb Z/48$ 은 $24$ 의 두 배다. 분모는 von Staudt–Clausen 정리가 정하고, $B_{2k}/4k$ 의 분자는 $K_{4k-2}(\mathbb Z)$ 의 크기와 이어진다.

$K_5(\mathbb Z)=\mathbb Z$ 의 계수 1 은 Borel 이 계산했다. 일반적으로 $i\ge1$ 이면 $K_{2i+1}(\mathcal O_F)$ 의 계수는 $\zeta_F$ 가 $s=-i$ 에서 갖는 영점의 차수와 같다. 유리계수 부분은 Borel 이 해석적으로, 비틀림 부분은 Quillen–Lichtenbaum 정리가 산술적으로 정한다.

## Vandiver 추측과 동치인 진술

$K_{4k}(\mathbb Z)$ 의 $p$ 부분은 순환체 $\mathbb Q(\mu_p)$ 의 류군에서 짝수 지표 성분으로 적힌다. 그래서 모든 $k\ge1$ 에 대해 $K_{4k}(\mathbb Z)=0$ 일 필요충분조건은 [Vandiver 추측](vandiver-conjecture.md)이 모든 소수 $p$ 에서 성립한다는 것이다. Vandiver 추측은 $p$ 가 $\mathbb Q(\mu_p)^{+}$ 의 류수를 나누지 않는다는 진술이다.

$K_4(\mathbb Z)=0$ 은 Rognes 가 Vandiver 추측을 쓰지 않고 증명했다. 더 높은 $K_{4k}(\mathbb Z)$ 의 $p$ 부분은 그 $p$ 에서 Vandiver 추측이 성립하는지로 정해진다. Vandiver 추측이 성립하는 $p$ 에서는 $\mathbb Q(\mu_p)^{+}$ 의 원분 $\mathbb Z_p$ 확대에서 류수가 $p$ 와 서로소로 남으므로, [Greenberg 추측](greenberg-conjecture.md)의 $\lambda^{+}=0$ 도 성립한다.

## ζ 특수값과 맺는 관계

$F$ 가 총실수체면 Lichtenbaum 예상은 다음 등식이다.

$$
\big|\zeta_F(1-2k)\big|\thinspace\doteq\thinspace\frac{\big|K_{4k-2}(\mathcal O_F)\big|}{\big|K_{4k-1}(\mathcal O_F)\big|}
$$

기호 $\doteq$ 는 2 의 거듭제곱 배를 무시한다는 뜻이다. 좌변은 해석적 값, 우변은 $K$ 군의 크기다. 홀수 부분은 Wiles 의 [주추측](iwasawa-main-conjecture.md) 증명과 Quillen–Lichtenbaum 정리를 합쳐 알려져 있고, 2 부분은 따로 증명이 있다. 이 등식은 류수 공식의 고차 판본이며, Beilinson 예상으로 일반화된다.

## 계산의 한계

$K_n(\mathbb Z)$ 는 $n$ 이 커질수록 손으로 계산할 수 없다. 정의가 호모토피군이라 직접 접근이 막혀 있고, 에탈 쪽으로 옮겨도 순환체의 류군이 있어야 한다. $K_{4k-2}(\mathbb Z)$ 의 크기는 위 등식으로 알지만, 그 군이 순환군인지와 $K_{4k}(\mathbb Z)=0$ 인지는 Vandiver 추측을 가정해야 나온다.

# 활용

## 수술 이론과 Whitehead 군

$K_1(\mathbb Z\lbrack\pi\rbrack)$ 의 몫인 Whitehead 군 $\mathrm{Wh}(\pi)$ 가 $h$ 코보르디즘의 분류를 지배한다. $\mathrm{Wh}(\pi)=0$ 이면 5 차원 이상에서 $h$ 코보르디즘이 곱과 같아져 [고차원 Poincaré 추측](s-cobordism.md)의 증명이 작동한다. [군환](group-rings.md)의 $K$ 이론이 [다양체](manifolds.md)의 기하를 통제하는 사례이고, 같은 군환의 [이차형식](quadratic-forms.md)이 [수술 이론](surgery-theory.md)의 장애군을 준다.

## Borel 조절자와 특수값

$K$ 군의 유리계수 부분에서 정의되는 Borel 조절자(Borel regulator)가 $\zeta_F$ 의 특수값을 준다. [Dirichlet 단수 정리](dirichlet-unit-theorem.md)가 $K_1$ 단계의 진술이라면 Borel 의 정리는 그 모든 차수 판본이며, 이 관점이 Beilinson 예상의 출발이다.

## 동기 코호몰로지

Quillen–Lichtenbaum 의 증명은 $K$ 이론을 동기 코호몰로지로 번역하고 거기서 노름 잉여 동형 정리를 쓴다. 이 방법으로 Voevodsky 와 Rost 는 $F$ 에서 가역인 정수 $m$ 에 대해 [Milnor K 이론](milnor-k-theory.md)과 [Galois 코호몰로지](galois-cohomology.md) 사이의 다음 동형을 증명했다.

$$
K^M_n(F)/m\to H^n_{\mathrm{et}}\big(F,\mu_m^{\otimes n}\big)
$$

$n=1$ 은 [Kummer 이론](kummer-theory.md)이고, $n=2$ 는 Merkurjev–Suslin 정리로 [Brauer 군](brauer-groups.md)의 구조 정리를 포함한다[^1].

[^1]: D. Quillen, *Higher algebraic K-theory I*, Lecture Notes in Math. 341 (1973). 표준 교과서는 C. Weibel, *The K-book: An Introduction to Algebraic K-theory* (2013) 이며 Kₙ(Z) 의 표와 Vandiver 추측과 동치인 진술이 6 장에 정리되어 있다. Quillen–Lichtenbaum 의 증명 경로는 V. Voevodsky, *On motivic cohomology with Z/l coefficients*, Ann. of Math. 174 (2011).

# 연관 문서

## 선수지식

- [Galois 표현](galois-representations.md)
- [사영가군](projective-modules.md)
- [Grothendieck 군](grothendieck-group.md)

## 더 알아보기

- [Bloch 군](bloch-group.md)

#algebra #algebraic_topology #number_theory
