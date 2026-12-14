# Langlands 강령

# 개요

**Langlands 강령(Langlands program)** 은 환원군의 자기동형 표현과 Galois 군의 표현 사이의 대응을 세워 [유체론](class-field-theory.md)을 비아벨 확대로 넓히려는 추측들의 체계다. $x^2-2$ 가 소수 $p$ 로 나눈 나머지에서 근을 갖는지는 $p$ 를 $8$ 로 나눈 나머지만으로 정해지지만, $x^3-2$ 에는 이런 나머지 규칙이 없다. Langlands 강령은 이런 다항식의 소수별 정보를 [모듈러 형식](modular-forms.md) 같은 자기동형 표현의 계수로 적을 수 있다고 예측한다.

# 직관

$x^2-2$ 가 법 $p$ 에서 근을 갖는 것은 $p\equiv\pm1\pmod 8$ 인 것과 같다. $x^3-2$ 에는 이런 합동 규칙이 없지만, 다른 규칙이 있다. 다음 급수를 본다.

$$
\begin{aligned}
\eta(6z)\eta(18z)&=q\prod_{n\ge1}(1-q^{6n})(1-q^{18n})\cr
&=q-q^7-q^{13}+\cdots+2q^{31}+\cdots
\end{aligned}
$$

$q^p$ 의 계수를 $a_p$ 라 하면, $p\nmid6$ 에서 $x^3-2$ 의 법 $p$ 근의 개수가 $a_p+1$ 이다.

$p=7,13$ 에서 $2$ 는 세제곱수가 아니어서 근이 없고 $a_p=-1$ 이다. $p=31=2^2+27\cdot1^2$ 에서는 근이 셋이고 $a_{31}=2$ 다. $p\equiv2\pmod3$ 이면 세제곱 사상이 전단사여서 근이 하나이고 $a_p=0$ 이다. 이 급수는 무게 $1$ 의 모듈러 형식이고, Langlands 강령은 이런 대응이 일반적으로 존재한다고 예측한다.

유체론은 수체 $K$ 의 아벨 확대를 $K$ 안의 산술로 완전히 분류했다. 이 분류는 Galois 군이 아벨일 때 Frobenius 원소가 소 [아이디얼](ideals-quotient-rings.md) 하나마다 잘 정의된다는 점에 기댄다. $x^3-2$ 의 분해체처럼 Galois 군이 아벨이 아니면 $\mathrm{Frob_{\mathfrak p}}$ 는 원소가 아니라 [켤레류](conjugacy-classes.md)로만 정해지므로, 같은 방법으로는 분류가 되지 않는다.

Langlands 강령은 켤레류를 다룰 수 있는 대상으로 바꾼다. 켤레류에서 수를 뽑는 표준적인 방법은 [표현의 지표](group-representations.md)를 취하는 것이므로, Galois 군의 표현 $\rho\colon\mathrm{Gal}(\bar K/K)\to\mathrm{GL_n}$ 을 대상으로 삼는다. 그리고 각 $\rho$ 에 전혀 다른 종류의 대상, 곧 $\mathrm{GL_n}(\mathbb A_K)$ 위의 자기동형 표현 $\pi$ 가 대응한다고 예측한다. 두 쪽에서 만든 $L$ 함수가 같아야 한다.

$$
\begin{aligned}
&\rho \thickspace\longleftrightarrow\thickspace \pi\cr
&L(s,\rho)=L(s,\pi)
\end{aligned}
$$

$n=1$ 이 유체론이다. $x^3-2$ 의 경우는 $n=2$ 이고, $\rho$ 는 분해체의 Galois 군 $S_3$ 의 2 차원 기약 표현이며 $\pi$ 는 위의 $\eta(6z)\eta(18z)$ 가 정하는 표현이다.

분기하지 않는 $\mathfrak p$ 에 대해 $\mathrm{Frob_{\mathfrak p}}$ 는 켤레류이므로 $\rho(\mathrm{Frob_{\mathfrak p}})$ 는 켤레를 빼고 정해지고, 그 특성다항식은 켤레에 무관하므로 완전히 정해진다. 소수마다 그 다항식을 모아 Euler 곱으로 묶은 것이 [Artin L 함수](artin-l-functions.md)이고, 곱은 $\mathrm{Re}(s)\gt 1$ 에서만 수렴한다. 각 인자가 소수 하나의 정보이므로 이 꼴에서는 복소평면 전체로의 해석적 접속이 유도되지 않는다.

같은 모양의 $L$ 함수를 모듈러 형식에서 만들면 반대가 된다. 형식의 변환 규칙에 [Mellin 변환](mellin-transform.md)을 적용하면 해석적 접속과 함수방정식이 바로 나오고, 대신 계수의 산술적 의미가 보이지 않는다. 두 쪽이 소수마다 $n$ 개의 수를 준다는 점은 같다. Galois 쪽의 Frobenius [고윳값](eigenvalues.md) $n$ 개와 자기동형 쪽의 [Satake 매개변수](satake-isomorphism.md) $n$ 개를 같다고 놓는 것이 강령이고, $n=1$ 에서는 유체론이 그 일치를 증명했다.

# 정의

## Galois 표현

$G_K=\mathrm{Gal}(\bar K/K)$ 는 무한 Galois 군이고 Krull 위상(Krull topology)으로 사유한군(profinite group)이 된다. 계수체 $E$ 에 대한 연속 준동형을 [Galois 표현](galois-representations.md)이라 한다.

$$
\rho\colon G_K\to\mathrm{GL_n}(E)
$$

계수체 $E$ 의 선택이 표현의 성격을 정한다.

- $E=\mathbb C$ : 상이 반드시 유한군이다. $\mathrm{GL_n}(\mathbb C)$ 에는 항등원의 작은 근방 안에 자명하지 않은 부분군이 없고, 사유한군의 연속 상은 그런 근방에 들어가는 열린 부분군을 갖기 때문이다. 이런 $\rho$ 를 **Artin 표현(Artin representation)** 이라 하고, 유한 Galois 확대의 Galois 군의 표현과 같다. 직관 절의 $S_3$ 의 2 차원 표현이 그 예다.
- $E=\overline{\mathbb Q_\ell}$ ($\ell$ 진수체의 대수적 폐포): 상이 무한할 수 있다. $\ell$ 진 위상에는 작은 부분군이 얼마든지 있어 사유한 위상과 어울리기 때문이다. 기하에서 나오는 표현은 대부분 이쪽이며, [대수다양체](algebraic-varieties.md)의 [에탈 코호몰로지](etale-cohomology.md)가 표준적인 공급원이다.

유한 개의 소수를 뺀 모든 $\mathfrak p$ 에서 $\rho$ 가 불분기여야 한다. 그런 $\mathfrak p$ 에서 $\rho(\mathrm{Frob_{\mathfrak p}})$ 의 특성다항식이 $L(s,\rho)$ 의 국소 인자를 준다. $N\mathfrak p$ 는 잉여체 $\mathcal O_K/\mathfrak p$ 의 원소 수다.

$$
L(s,\rho)=\prod_{\mathfrak p}\det\big(1-\rho(\mathrm{Frob_{\mathfrak p}})\thinspace N\mathfrak p^{-s}\big)^{-1}
$$

$n=1$ 이면 Hecke $L$ 함수이고 $K=\mathbb Q$ 로 내려오면 [Dirichlet L 함수](dirichlet-l-functions.md)다.

## 자기동형 표현

$\mathbb A_K$ 를 $K$ 의 [아델](adeles.md) 환이라 하자. $\mathrm{GL_n}(K)$ 는 $\mathrm{GL_n}(\mathbb A_K)$ 의 이산 부분군이고, 그 몫 위의 함수공간을 본다.

$$
L^2\big(\mathrm{GL_n}(K)\backslash\mathrm{GL_n}(\mathbb A_K)\big)
$$

여기에 $\mathrm{GL_n}(\mathbb A_K)$ 가 오른쪽 평행이동으로 작용한다. 이 작용의 기약 성분을 **자기동형 표현(automorphic representation)** 이라 한다. 상수항이 사라지는 부분공간에서 나오는 것을 첨점 표현(cuspidal representation)이라 하고, 이쪽이 Galois 표현에 대응한다. 직관 절의 $\eta(6z)\eta(18z)$ 는 $\mathrm{GL_2}(\mathbb A_{\mathbb Q})$ 의 첨점 표현 하나를 정한다.

모든 자기동형 표현은 각 자리 $v$ 의 국소 표현 $\pi_v$ 의 제한 [텐서곱](tensor-products.md)으로 분해된다.

$$
\pi={\bigotimes_v}'\thinspace\pi_v
$$

거의 모든 $v$ 에서 $\pi_v$ 가 불분기라 $n$ 개의 [복소수](complex-numbers.md) Satake 매개변수 $\alpha_{1,v},\dots,\alpha_{n,v}$ 로 결정된다. $q_v$ 를 $v$ 의 잉여체의 원소 수라 하면 $L$ 함수는 이들로 만든다.

$$
L(s,\pi)=\prod_v\prod_{i=1}^n\big(1-\alpha_{i,v}\thinspace q_v^{-s}\big)^{-1}
$$

Galois 쪽의 국소 인자와 비교하면 $\alpha_{i,v}$ 가 $\rho(\mathrm{Frob_v})$ 의 고윳값 자리에 있다. $n=1$ 일 때 $\mathrm{GL_1}(\mathbb A_K)/K^\times$ 가 이델류군이므로 자기동형 표현이 Hecke 지표이고, 유체론이 Galois 쪽과의 대응을 준다. 유체론이 $\mathrm{GL_1}$ 의 Langlands 대응이다.

## 상호성 추측

**Langlands 상호성(Langlands reciprocity)** 추측은 다음 진술이다. 적당한 조건(기약, 대수적, 국소 조건)을 만족하는 $n$ 차원 Galois 표현 $\rho$ 마다 $\mathrm{GL_n}(\mathbb A_K)$ 의 첨점 자기동형 표현 $\pi$ 가 존재해 $L(s,\rho)=L(s,\pi)$ 이고, 국소 인자들이 모든 자리에서 일치한다.

$L(s,\pi)$ 의 해석적 성질은 자기동형 표현론에서 증명되어 있으므로, 대응이 성립하면 Artin 추측(Artin conjecture)이 따라 나온다.

## 함자성

함자성(functoriality)은 상호성보다 일반적인 추측이다. 각 환원군 $G$ 에 **L 군(L-group)** ${}^LG$ 를 붙이는데, 근계를 뒤집어 만든 쌍대군 $\hat G$ 에 Galois 군을 반직적으로 붙인 것이다. 분해된 군이면 반직적이 직적이 된다.

$$
\begin{aligned}
{}^L\mathrm{GL_n}&=\mathrm{GL_n}(\mathbb C)\times G_K\cr
{}^L\mathrm{SO_{2n+1}}&=\mathrm{Sp_{2n}}(\mathbb C)\times G_K
\end{aligned}
$$

함자성 추측은 $L$ 군 준동형 ${}^LH\to{}^LG$ 가 있으면 $H$ 의 자기동형 표현을 $G$ 의 자기동형 표현으로 보내는 대응이 존재하고 $L$ 함수가 대응한다는 진술이다.

$H$ 를 자명군으로 두면 ${}^LH=G_K$ 이고, $G_K\to\mathrm{GL_n}(\mathbb C)\times G_K$ 준동형이 Galois 표현이다. 그래서 상호성이 함자성의 특수한 경우다. 함자성이 주는 결과는 다음과 같다.

- 밑변경(base change). 확대 $K'/K$ 를 따라 자기동형 표현을 올린다. Wiles 의 증명에서 쓰였다.
- 대칭 거듭제곱(symmetric power). $\mathrm{GL_2}$ 의 $\pi$ 에서 $\mathrm{Sym}^k\pi$ 를 $\mathrm{GL_{k+1}}$ 의 자기동형 표현으로 만든다. 모든 $k$ 에서 이것이 성립하면 Sato–Tate 추측이 따라 나온다.
- 자기동형 유도(automorphic induction). 확대 $K'/K$ 의 차수를 $d$ 라 할 때 $\mathrm{GL_n}(\mathbb A_{K'})$ 의 표현에서 $\mathrm{GL_{nd}}(\mathbb A_K)$ 의 표현을 만든다. Galois 쪽의 [유도 표현](induced-representations.md)에 대응한다.

# 성질

## 대응의 유일성

강한 다중도 1 정리(strong multiplicity one theorem)는 거의 모든 자리에서 국소 성분이 같은 두 첨점 자기동형 표현이 같다고 진술한다. 따라서 $\rho$ 에 대응하는 $\pi$ 는 존재하면 하나뿐이고, 상호성 추측에서 남은 것은 존재다.

## 증명된 범위

| 경우 | 상태 |
|---|---|
| 모든 수체의 $n=1$ | 증명 (유체론) |
| $n=2$ 이고 $K=\mathbb Q$ 인 홀수 기약 mod p 표현 | 증명 ([Serre 추측과 Khare–Wintenberger 정리](serre-conjecture.md), 2009) |
| $\mathbb Q$ 위 타원곡선 | 증명 (Wiles–Taylor 1995, Breuil–Conrad–Diamond–Taylor 2001) |
| 함수체 $\mathbb F_q(X)$ 의 모든 $n$ | 증명 (Drinfeld 가 $n=2$ 를, L. Lafforgue 가 일반 $n$ 을) |
| 일반 수체, $n\ge2$ | 증명되지 않음[^1] |

함수체의 Galois 군은 곡선의 [기본군](fundamental-group.md)이라 기하학적 대상이고, [모듈라이 공간](moduli-space.md) 위에서 논증을 펼 수 있어 먼저 풀렸다. 이 관점을 복소 곡선으로 옮긴 것이 [기하학적 Langlands 강령](geometric-langlands.md)이고, 물리의 게이지 이론과도 연결된다.

## 모듈러 형식과 GL₂

$K=\mathbb Q$ 이고 $n=2$ 인 자기동형 표현은 고전적인 모듈러 형식으로 번역된다. 무게 $k$ 와 레벨 $N$ 의 첨점형식은 상반평면 위의 [정칙함수](holomorphic-functions.md) $f$ 로서, $\Gamma_0(N)$ 의 모든 행렬에 대해 다음 변환 규칙을 만족하고 첨점에서 0 이 되는 것이다.

$$
\begin{aligned}
&f\Big(\frac{az+b}{cz+d}\Big)=(cz+d)^kf(z)\cr
&\Big(\begin{smallmatrix}a&b\cr c&d\end{smallmatrix}\Big)\in\Gamma_0(N)
\end{aligned}
$$

[Hecke 작용소](hecke-operators.md)의 동시 고유벡터를 잡고 $q=e^{2\pi iz}$ 전개 $f=\sum a_nq^n$ 을 $a_1=1$ 로 정규화하면, Hecke 작용소 $T_p$ 의 고윳값이 곧 $a_p$ 이다. 그 계수로 만든 $L$ 함수는 Euler 곱이 된다.

$$
\begin{aligned}
L(s,f)&=\sum_{n\ge1}\frac{a_n}{n^s}\cr
&=\prod_p\big(1-a_pp^{-s}+p^{k-1-2s}\big)^{-1}
\end{aligned}
$$

오른쪽의 이차 인자를 $X=p^{-s}$ 의 다항식 $1-a_pX+p^{k-1}X^2$ 으로 보면, 대각합이 $a_p$ 이고 행렬식이 $p^{k-1}$ 인 2×2 행렬 $A$ 의 $\det(1-AX)$ 와 같다. 그래서 2 차원 표현의 국소 인자와 같은 모양이다.

Deligne 은 [모듈러 곡선](modular-curves.md)의 코호몰로지에서 잘라내는 방식으로, 무게 $k\ge2$ 의 고유형식마다 $\mathrm{tr}\thinspace\rho_f(\mathrm{Frob_p})=a_p$ 인 2 차원 $\ell$ 진 Galois 표현이 있음을 증명했다. 자기동형에서 Galois 로 가는 방향이고, 어려운 것은 반대 방향이다.

## 모듈러성 정리와 Fermat

모듈러성 정리(modularity theorem)는 $\mathbb Q$ 위의 모든 [타원곡선](elliptic-curves.md) $E$ 가 모듈러라는 정리다. 곧 무게 2, 레벨 $N=\mathrm{cond}(E)$ 의 고유형식 $f$ 가 있어 모든 $p\nmid N$ 에서 $a_p(E)=a_p(f)$ 다.

좌변은 [유한체](finite-fields.md) 위의 점 개수로 정한다.

$$
a_p(E)=p+1-\vert E(\mathbb F_p)\vert
$$

우변은 복소해석적 대상의 Fourier 계수다.

[Fermat 마지막 정리](fermats-last-theorem.md)의 증명은 다음 순서다.

1. $a^p+b^p=c^p$ 의 자명하지 않은 해를 가정하고 Frey 곡선(Frey curve) $y^2=x(x-a^p)(x+b^p)$ 을 만든다.
2. 판별식이 $(abc)^{2p}$ 에 $2$ 의 거듭제곱을 곱한 값이라 홀수 소인수의 지수가 모두 $p$ 의 배수다. 그래서 mod $p$ Galois 표현이 $2$ 와 $p$ 밖에서는 분기하지 않는다.
3. Ribet 의 레벨 낮추기 정리(level-lowering theorem)를 쓰면 레벨 2, 무게 2 의 고유형식이 있어야 하는데 $S_2(\Gamma_0(2))=0$ 이다.
4. Wiles 가 Frey 곡선이 모듈러임을 증명해 3 의 전제를 채운다. 모순이므로 해가 없다.

Wiles 의 증명은 변형환과 Hecke 대수의 동형 $R=T$ 를 세우는 방식이고, 이후 모듈러성 올림 정리(modularity lifting theorem)들이 같은 방식으로 증명되었다.

## Sato–Tate 분포

모듈러성은 $a_p$ 의 값을 하나씩 주지만 분포는 주지 않는다. Hasse 정리의 $\vert a_p\vert\le2\sqrt p$ 에서 $a_p=2\sqrt p\cos\theta_p$ 로 쓰고 $\theta_p$ 를 $\lbrack 0,\pi\rbrack$ 에서 고른다. 복소곱셈이 없는 $E$ 에서 $\theta_p$ 의 분포를 묻는 것이 [Sato–Tate 추측](sato-tate.md)이고, 예측하는 분포는 다음과 같다.

$$
\mu_{ST}=\frac2\pi\sin^2\theta\thinspace d\theta
$$

모든 $k$ 에서 $\mathrm{Sym}^k\pi_E$ 의 $L$ 함수가 $\mathrm{Re}(s)\ge1$ 에서 $0$ 이 되지 않으면 Tauber 논증이 분포를 준다. 2011 년의 증명(Clozel, Harris, Shepherd-Barron, Taylor)은 $\mathrm{Sym}^k\pi_E$ 의 자기동형성 대신 확대체 위에서의 자기동형성, 곧 잠재적 자기동형성(potential automorphy)으로 이 비소멸을 얻었다.

# 활용

## 따라 나오는 추측

강령이 참이면 다음 고전적 추측이 따라 나온다.

- Artin 추측. 자명하지 않은 기약 Artin 표현의 $L$ 함수는 정함수다. $\mathbb Q$ 위의 홀수 2 차원 경우는 모듈러성으로 증명되었다.
- Ramanujan–Petersson 추측(Ramanujan–Petersson conjecture). 무게 $k$ 의 고유형식에서 $\vert a_p\vert\le2p^{(k-1)/2}$ 이다. Deligne 이 Weil 추측에서 유도했다.
- [Birch–Swinnerton-Dyer 추측](birch-swinnerton-dyer.md). $L(s,E)$ 의 $s=1$ 에서의 영점 차수가 순위와 같다는 추측이다. 모듈러성으로 $L(s,E)$ 가 $s=1$ 을 포함하는 복소평면 전체로 해석적으로 접속된다.

[^1]: S. Gelbart, "An elementary introduction to the Langlands program", Bulletin of the AMS 10 (1984), 177–219. 상호성 추측의 진술과 당시까지 증명된 경우를 정리한다. 함수체의 해결은 L. Lafforgue, "Chtoucas de Drinfeld et correspondance de Langlands", Inventiones Mathematicae 147 (2002), 1–241.

# 연관 문서

## 선수지식

- [유체론](class-field-theory.md)
- [군의 표현](group-representations.md)
- [모듈러 형식](modular-forms.md)

## 더 알아보기

- [Galois 표현](galois-representations.md)
- [Godement–Jacquet 적분](godement-jacquet.md)
- [Vogan L 꾸러미](vogan-packets.md)
- [Jacquet–Langlands 대응](jacquet-langlands.md)
- [Langlands–Tunnell 정리](langlands-tunnell.md)

#number_theory #group_theory #field_theory
