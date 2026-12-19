# Weyl 지표 공식

# 개요

**Weyl 지표 공식(Weyl character formula)** 은 [Lie 대수](lie-algebras.md)의 기약표현이 어느 무게에 몇 차원씩 놓이는지를 식 하나로 주는 공식이다. 대각합이 $0$ 인 $3\times3$ [행렬](matrices.md)들의 Lie 대수 $\mathfrak{sl}(3)$ 의 $8$ 차원 표현은 무게를 평면에 찍으면 정육각형의 꼭짓점 여섯 개와 중심 하나이고, 중심에만 차원이 $2$ 다. 더 큰 표현에서는 점이 수백 개로 늘어 점마다 차원을 하나씩 셀 수 없다. 공식은 최고 무게 하나를 [Weyl 군](weyl-groups.md)으로 옮긴 점들에 부호를 매겨 더한 합 두 개의 비로 이 수를 전부 준다.

# 직관

$\mathfrak{sl}(2)$ 의 기약표현은 각 차원마다 하나씩 있고, $n+1$ 차원 표현 $V_n$ 의 무게는 $n,n-2,\dots,-n$ 이 하나씩이다. 형식지표를 $e^1=x$ 로 쓰면 유한 등비급수가 다음 닫힌 꼴로 접힌다.

$$
\mathrm{ch}V_n=x^n+x^{n-2}+\cdots+x^{-n}=\frac{x^{n+1}-x^{-(n+1)}}{x-x^{-1}}
$$

접힌 모양에 일반 공식의 세 요소가 들어 있다. $W=\lbrace 1,s\rbrace$ 이고 $s$ 가 $x\mapsto x^{-1}$ 이라 분자와 분모 모두 $W$ 에 대한 교대합이다. $\rho=1$ 이고 분자의 지수가 $\pm(n+1)=\pm(\lambda+\rho)$ 이므로 지표에 나타나는 것은 $\lambda$ 가 아니라 $\lambda+\rho$ 이며, 분모는 $\lambda=0$ 을 넣은 분자여서 자명표현의 지표를 $1$ 로 만드는 정규화다. 일반 공식은 $x\mapsto x^{-1}$ 대신 Weyl 군을, $\pm$ 부호 대신 $(-1)^{\ell(w)}$ 를, 등비급수 대신 여러 방향의 급수를 쓴다.

# 정의

## 무게와 최고무게

[Cartan 부분대수](cartan-subalgebras.md) $\mathfrak h$ 의 표현 $V$ 에 대한 동시 고유공간 분해가 다음 무게공간 분해다.

$$
V=\bigoplus V_\mu
$$

직합은 $\mu\in\mathfrak h^\ast$ 에 걸치고, $V_\mu$ 는 모든 $h\in\mathfrak h$ 에 대해 $h\cdot v=\mu(h)v$ 인 $v$ 들의 공간이다. $V_\mu\neq0$ 인 $\mu$ 가 **무게(weight)** 이고 $\dim V_\mu$ 가 그 **중복도(multiplicity)** 다.

[근계](root-systems.md)의 양근 $\Phi^+$ 를 고정하면 무게에 [부분순서](partial-orders.md)가 생긴다. $\mu\le\lambda$ 는 $\lambda-\mu$ 가 단순근의 음이 아닌 정수결합이라는 뜻이다. $V$ 의 무게 가운데 이 순서로 자기보다 큰 무게가 없는 것을 **최고무게(highest weight)** 라 한다.

$\mathfrak{sl}(2)$ 의 $V_n$ 은 무게가 $n,n-2,\dots,-n$ 이고 중복도가 모두 $1$ 이다. 단순근이 $2$ 이므로 $-n\le\cdots\le n-2\le n$ 이고 최고무게는 $n$ 이다.

## 지배적 정수 무게

무게 $\lambda$ 가 모든 단순근 $\alpha_i$ 에 대해 다음 값이 음이 아닌 정수이면 **지배적 정수 무게(dominant integral weight)** 라 하고 그 집합을 $P^+$ 로 쓴다.

$$
\langle\lambda,\alpha_i^\vee\rangle=\frac{2(\lambda,\alpha_i)}{(\alpha_i,\alpha_i)}
$$

기본무게 $\omega_1,\dots,\omega_n$ 을 $\langle\omega_i,\alpha_j^\vee\rangle=\delta_{ij}$ 로 정의하면 $P^+=\mathbb Z_{\ge0}\omega_1\oplus\cdots\oplus\mathbb Z_{\ge0}\omega_n$ 이고, $P^+$ 의 원소는 음이 아닌 정수 $n$ 개, 곧 **Dynkin 라벨(Dynkin label)** 로 적힌다.

$\mathfrak{sl}(2)$ 에서는 $\langle\lambda,\alpha^\vee\rangle=\lambda(h)$ 이므로 $P^+=\mathbb Z_{\ge0}\omega_1$ 이고, $V_n$ 의 최고무게 $n\omega_1$ 의 Dynkin 라벨이 $n$ 이다.

## 지표

무게격자 $P$ 의 원소 $\mu$ 마다 형식기호 $e^\mu$ 를 두고 $e^\mu e^\nu=e^{\mu+\nu}$ 로 곱해 [군환](group-rings.md)을 만든다. 그 안의 다음 합을 **형식지표(formal character)** 라 한다.

$$
\mathrm{ch}V=\sum\dim(V_\mu)\thinspace e^\mu
$$

합은 $\mu\in P$ 에 걸친다. $\mathfrak{sl}(2)$ 에서 $e^{\omega_1}=x$ 로 쓰면 $\mathrm{ch}V_1=x+x^{-1}$ 이다.

# 성질

## 무게격자와 최고무게 분류

유한차원 표현의 무게는 모두 무게[격자](lattices.md) $P$ 에 들어간다. 유한차원 기약표현에는 최고무게 $\lambda$ 가 유일하게 있고, 무게공간 $V_\lambda$ 는 1 차원이며 $\alpha\gt 0$ 에 대해 $\mathfrak g_\alpha\cdot V_\lambda=0$ 이다. 그 한 벡터가 표현 전체를 생성하므로 유한차원 기약표현은 [최고무게 가군](highest-weight-modules.md)이다.

최고무게 정리(theorem of the highest weight)에 따르면 $\lambda\mapsto V_\lambda$ 는 $P^+$ 에서 유한차원 기약표현의 동형류 전체로 가는 전단사다.

각 단순근의 $\mathfrak{sl}(2)$ 부분대수로 제한하면 정수성이 나오고, 음이 아니어야 한다는 조건은 최고무게 벡터가 무게열의 위쪽 끝이라는 뜻이다. [Weyl 완전가약성 정리](weyl-complete-reducibility.md)로 모든 유한차원 표현이 기약표현의 직합이므로, 이 목록이 유한차원 표현 전체를 정한다.

## 지표의 성질

콤팩트군 쪽에서는 $e^\mu$ 를 극대원환면 위의 함수 $t\mapsto\mu(t)$ 로 읽고, 그때 $\mathrm{ch}V$ 가 표현의 대각합 $\chi_V(t)=\mathrm{tr}\rho(t)$ 와 같다. 형식지표는 직합과 텐서곱을 합과 곱으로 바꾼다. 곧 다음 두 등식이 성립한다.

$$
\begin{gathered}
\mathrm{ch}(V\oplus W)=\mathrm{ch}V+\mathrm{ch}W\cr
\mathrm{ch}(V\otimes W)=\mathrm{ch}V\cdot\mathrm{ch}W
\end{gathered}
$$

## 세 공식

### Weyl 지표 공식

$\lambda\in P^+$ 에 대해 다음 등식이 성립한다.

$$
\mathrm{ch}V_\lambda=\frac{\sum(-1)^{\ell(w)}e^{w(\lambda+\rho)}}{\prod\left(e^{\alpha/2}-e^{-\alpha/2}\right)}
$$

분자의 합은 $w\in W$ 에, 분모의 곱은 $\alpha\in\Phi^+$ 에 걸친다.

$\mathrm{ch}V_\lambda$ 는 무게 다이어그램의 대칭 때문에 $W$ 에 대해 대칭이고, 반대칭 함수는 모든 $W$ 궤도에서 한 번씩만 항을 골라 부호를 매긴 것이라 다루기 쉽다. 대칭인 것을 반대칭으로 바꾸려고 곱하는 것이 분모 $\Delta$ 다. $\Delta$ 를 합과 곱 두 가지로 쓴 다음 등식이 **Weyl 분모 항등식(Weyl denominator identity)** 이다.

$$
\Delta=\sum(-1)^{\ell(w)}e^{w\rho}=\prod\left(e^{\alpha/2}-e^{-\alpha/2}\right)
$$

합과 곱의 범위는 위와 같다. 곱 쪽에서 각 인수의 최고차항 $e^{\alpha/2}$ 를 모으면 $e^\rho$ 가 되고, 그래서 $\rho$ 는 양근 전체의 합의 절반이다. $\lambda$ 가 지배적이면 $\lambda+\rho$ 는 엄격히 지배적이라 $W$ 궤도가 자유롭고, 반대칭 함수 공간에서 궤도 하나가 기저 하나를 준다. $\rho$ 를 더하는 것은 고정점이 있던 무게를 내부로 밀어 궤도를 자유롭게 만드는 조작이다.

### Weyl 차원 공식

위 식에서 $e^\mu\mapsto e^{t(\mu,\rho^\vee)}$ 로 특수화하고 $t\to0$ 극한을 취하면(양쪽이 $0/0$ 이라 [L'Hôpital 법칙](lhopital-rule.md)을 $\vert\Phi^+\vert$ 번 쓴다) 분모와 분자가 곱으로 풀린다. 그 결과가 다음 Weyl 차원 공식(Weyl dimension formula)이다.

$$
\dim V_\lambda=\prod\frac{(\lambda+\rho,\alpha)}{(\rho,\alpha)}
$$

곱은 $\alpha\in\Phi^+$ 에 걸친다. $A_2$ 에서 $\lambda=a\omega_1+b\omega_2$ 이면 양근이 셋이므로 차원은 다음 값이다.

$$
\dim V_{(a,b)}=\frac{(a+1)(b+1)(a+b+2)}{2}
$$

$(1,1)\mapsto8$ 과 $(3,0)\mapsto10$ 이 $\mathrm{SU}(3)$ 의 8 중항과 10 중항이다.

### Kostant 중복도 공식

Kostant 중복도 공식(Kostant multiplicity formula)은 무게별 중복도를 Verma 지표의 분모를 급수로 펼쳐 얻는다. $\nu$ 를 양근들의 음이 아닌 정수결합으로 쓰는 방법의 수 $\mathcal P(\nu)$ 를 **Kostant 분할 함수(Kostant partition function)** 라 하면, 무게 $\mu$ 의 중복도는 다음 합이다.

$$
\dim{(V_\lambda)}_\mu=\sum(-1)^{\ell(w)}\thinspace\mathcal P\big(w(\lambda+\rho)-(\mu+\rho)\big)
$$

합은 $w\in W$ 에 걸친다. $\vert W\vert$ 개의 항이 크게 상쇄되어 손계산에는 불리하다. 실제 계산에는 재귀식인 다음 Freudenthal 공식(Freudenthal formula)을 쓴다.

$$
\big((\lambda+\rho,\lambda+\rho)-(\mu+\rho,\mu+\rho)\big)\dim{(V_\lambda)}_\mu=2\sum\sum\dim{(V_\lambda)}_{\mu+k\alpha}\thinspace(\mu+k\alpha,\alpha)
$$

바깥 합은 $\alpha\in\Phi^+$ 에, 안쪽 합은 $k\ge1$ 에 걸친다.

## 특수화

### Schur 다항식

$\mathfrak{gl}(n)$ 에서 $e^{\varepsilon_i}=x_i$ 로 두면 $W=S_n$ 이고 분모가 [Vandermonde 행렬식](vandermonde-matrices.md)이 되어 지표 공식이 [Schur 다항식](schur-polynomials.md)의 다음 bialternant 공식이 된다.

$$
s_\lambda(x_1,\dots,x_n)=\frac{\det\negthinspace\big(x_i^{\lambda_j+n-j}\big)}{\det\negthinspace\big(x_i^{n-j}\big)}
$$

대칭함수론이 $A_{n-1}$ 형 지표 공식의 특수한 경우이고, [Littlewood–Richardson 규칙](littlewood-richardson.md)의 계수는 [텐서곱](tensor-products.md) 분해의 중복도다.

### Weyl 분모 항등식

$\lambda=0$ 을 넣으면 좌변이 $1$ 이라 분자와 분모가 같아져 다음 등식이 된다.

$$
\sum(-1)^{\ell(w)}e^{w\rho}=\prod\left(e^{\alpha/2}-e^{-\alpha/2}\right)
$$

$A_1$ 에서는 $x-x^{-1}$ 이고, 같은 항등식을 아핀 근계로 확장하면 Macdonald 항등식이 되며 $A_1^{(1)}$ 의 경우가 Jacobi 삼중곱 공식, 곧 [theta 급수](theta-series.md)의 고전적 항등식이다.

### 깃발다양체의 단면

$\lambda$ 에 대응하는 [깃발다양체](flag-varieties.md) $G/B$ 위의 직선다발 $\mathcal L_\lambda$ 에 대해 $H^0(G/B,\mathcal L_\lambda)\cong V_\lambda^\ast$ 다. 이것이 Borel–Weil 정리(Borel–Weil theorem)이고, 고차 코호몰로지까지 다루는 것이 [Borel–Weil–Bott 정리](borel-weil-bott.md)다. 이 관점에서 지표 공식은 Atiyah–Bott 고정점 공식(Atiyah–Bott fixed point formula)의 결과다. 분모의 곱은 고정점마다 접공간이 주는 몫이고, $W$ 위의 합은 $T$ 고정점 $\vert W\vert$ 개 위의 합이다.

## 증명의 두 노선

해석적 노선(Weyl 의 원래 증명)은 콤팩트군 $G$ 와 극대원환면 $T$ 에서 시작한다. 모든 원소가 어떤 원환면에 들어가므로 류함수는 $T$ 위의 $W$ 불변 함수로 결정되고, [Haar 측도](haar-measure.md)가 $T$ 위에서 $\vert\Delta\vert^2/\vert W\vert$ 라는 Jacobian 을 갖는다. 류함수 $f$ 에 대한 다음 등식이 Weyl 적분 공식(Weyl integration formula)이다.

$$
\int_Gf(g)\thinspace dg=\frac1{\vert W\vert}\int_Tf(t)\thinspace\vert\Delta(t)\vert^2\thinspace dt
$$

Peter–Weyl 이 주는 직교관계 $\int_G\chi_\lambda\overline{\chi_\mu}=\delta_{\lambda\mu}$ 는 $\chi_\lambda\Delta$ 들이 $T$ 위에서 정규직교라는 말이 된다. 반대칭 지수합들도 정규직교이므로 $\chi_\lambda\Delta$ 가 그중 어느 것인지 고르면 증명이 끝난다.

대수적 노선은 Verma [가군](modules.md) $M_\mu$ 의 지표가 Kostant 분할 함수로 나온다는 관찰에서 출발한다. 그 지표는 다음 식이고, 곱은 $\alpha\in\Phi^+$ 에 걸친다.

$$
\mathrm{ch}M_\mu=\frac{e^\mu}{\prod(1-e^{-\alpha})}
$$

$w\cdot\lambda=w(\lambda+\rho)-\rho$ 로 이동 작용을 정의한다. 기약표현의 지표는 BGG 분해(Bernstein–Gelfand–Gelfand resolution)에서 나오는 다음 교대합으로 Verma 가군들의 지표에 풀린다.

$$
\mathrm{ch}V_\lambda=\sum(-1)^{\ell(w)}\mathrm{ch}M_{w\cdot\lambda}
$$

합은 $w\in W$ 에 걸친다. 이동 작용 $w\cdot\lambda$ 가 $\rho$ 이동이고, 이 식을 정리하면 지표 공식이 나온다.

## 성립 범위

| 상황 | 최고무게 이론 | 지표 공식 |
|---|---|---|
| 유한차원 복소 반단순 $\mathfrak g$ | 성립 | 성립 |
| 콤팩트 연결 [Lie 군](lie-groups.md) | 성립 | 성립 |
| 비콤팩트 실 형식($\mathrm{SL}(2,\mathbb R)$ 등) | 유한차원 유니터리는 자명한 것뿐 | Harish-Chandra 지표(초함수)로 대체 |
| Kac–Moody 대수, 최고무게 적분가능 | 성립 | Weyl–Kac 공식, $W$ 무한군 |
| 표수 $p$ 인 체 | 기약표현은 여전히 $P^+$ 로 색인 | 실패. Lusztig 추측 영역 |

표수 $p$ 에서는 분류가 유효하지만 차원과 중복도 공식이 무너진다. 표수 0 의 공식은 Weyl 가군의 지표를 주고 기약 지표는 그 삼각행렬 조합이다. 그 분해 행렬이 아핀 [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md)으로 기술되리라는 것이 Lusztig 추측이었다. Andersen, Jantzen, Soergel 이 충분히 큰 $p$ 에서 증명했지만, Williamson 은 2017 년에 Coxeter 수보다 훨씬 큰 $p$ 에서도 반례가 있음을 보였다[^1].

# 활용

- 콤팩트 Lie 군의 L² 분해. [Peter–Weyl 정리](peter-weyl.md)는 콤팩트군 $G$ 의 $L^2(G)$ 를 기약표현들로 분해하지만 그 기약표현이 무엇인지는 정하지 않는다. 지표 공식이 그것을 정한다. $G$ 가 콤팩트 연결 Lie 군이면 기약표현이 $P^+$ 로 색인되고 지표가 위 공식으로 주어지므로 $L^2(G)$ 의 정규직교기저가 근계의 조합 자료로 기술된다. $G=S^1$ 에서 이 진술은 [Fourier 급수](fourier-series.md)이고, $G=\mathrm{SU}(2)$ 에서는 정수 스핀 표현의 차원 $2\ell+1$ 이 [구면조화함수](spherical-harmonics.md) 공간의 차원이다.
- 물리의 다중항. $\mathrm{SU}(3)$ 맛깔 대칭에서 쿼크 세 종류는 $(1,0)$ 의 3 차원 표현이고, 중간자는 $3\otimes\bar3=8\oplus1$, 바리온 10 중항은 $(3,0)$ 이다. Gell-Mann 과 Ne'eman 이 알려진 입자를 무게 다이어그램에 배치했을 때 10 중항에서 비어 있던 무게를 차원 공식이 지목했다. Brookhaven 연구진이 1964 년에 그 무게의 입자 $\Omega^-$ 를 찾았다.
- 텐서곱과 융합 규칙. 텐서곱의 기약 분해는 지표를 곱해 다시 지표 기저로 펼치는 계산이고, 이를 조합적으로 수행하는 것이 Littlewood–Richardson 규칙($A$ 형)과 [Littelmann 경로 모형](littelmann-path-model.md)(일반)이다. 레벨 $k$ 를 고정한 [아핀 Lie 대수](affine-lie-algebras.md)나 [양자군](quantum-groups.md)에서는 같은 계산이 유한 집합 안에서 닫히고 구조상수를 Verlinde 공식이 준다. [정점작용소대수](vertex-operator-algebras.md)와 등각장론에서 지표가 [모듈러 형식](modular-forms.md)이 되는 현상의 근거가 Weyl–Kac 공식이다.
- 조화해석. $L^2(G)$ 분해에서 각 조각의 크기가 $(\dim V_\lambda)^2$ 이므로 차원 공식이 $G$ 위 조화해석의 스펙트럼 밀도를 준다. $G=\mathrm{SU}(2)$ 에서 $\dim V_n=n+1$ 이라 $S^3$ 위 Laplace 작용소의 [고윳값](eigenvalues.md) 중복도가 나오고, $S^2=\mathrm{SU}(2)/T$ 로 내리면 구면조화함수의 $2\ell+1$ 이 된다. [열핵 전개](heat-kernel-asymptotics.md), 격자 게이지 이론의 분배함수, 랜덤 행렬의 적률 계산이 같은 형태의 합으로 표현된다.

[^1]: 표준 참고서는 J. Humphreys, *Introduction to Lie Algebras and Representation Theory* (1972) 6 장(대수적 노선)과 T. Bröcker–T. tom Dieck, *Representations of Compact Lie Groups* (1985) 6 장(해석적 노선). Kostant 와 Freudenthal 공식은 Humphreys 24 절. Lusztig 추측의 반례는 G. Williamson, *Schubert calculus and torsion explosion*, J. Amer. Math. Soc. 30 (2017).

# 연관 문서

## 선수지식

- [최고무게 가군](highest-weight-modules.md)
- [Weyl 완전가약성 정리](weyl-complete-reducibility.md)
- [Peter–Weyl 정리](peter-weyl.md)

## 더 알아보기

- [Borel–Weil–Bott 정리](borel-weil-bott.md)
- [Schur 다항식](schur-polynomials.md)
- [MV 순환](mv-cycles.md)
- [Littelmann 경로 모형](littelmann-path-model.md)

#algebra #group_theory #combinatorics #theorem
