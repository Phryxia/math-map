# 직교 모듈러 형식

# 개요

**직교 모듈러 형식(orthogonal modular form)** 은 서명 $(2,n)$ 인 정수 격자의 직교군에 대해 정해진 규칙으로 변하는 여러 변수의 정칙함수다. 두 변수 함수 $j(\sigma)-j(\tau)$ 는 $\sigma$ 와 $\tau$ 를 각각 모듈러 변환해도 값이 그대로이고, $\sigma$ 와 $\tau$ 를 맞바꾸면 부호만 바뀐다. 이 두 종류의 대칭을 한 군으로 적으면, $2\times 2$ 정수 행렬의 행렬식을 보존하는 직교군이 된다. 직교 모듈러 형식은 여러 변수의 이런 대칭을 격자 하나의 직교군으로 적어, 한 변수 [모듈러 형식](modular-forms.md)의 도구를 그대로 쓸 수 있게 한다.

# 직관

상반평면의 두 점 $\sigma,\tau$ 로 다음 행렬을 만든다.

$$
Z(\sigma,\tau)=\begin{pmatrix}\sigma\cr 1\end{pmatrix}\begin{pmatrix}\tau&1\end{pmatrix}=\begin{pmatrix}\sigma\tau&\sigma\cr\tau&1\end{pmatrix}
$$

이 행렬의 행렬식은 $\sigma\tau-\sigma\tau=0$ 이다. $g,h\in\mathrm{SL_2}(\mathbb Z)$ 로 $Z$ 를 $gZh^{\mathsf T}$ 로 옮기면, $g$ 의 아래 행을 $(c,d)$, $h$ 의 아래 행을 $(c',d')$ 이라 할 때 다음이 성립한다.

$$
gZ(\sigma,\tau)h^{\mathsf T}=(c\sigma+d)(c'\tau+d')\thinspace Z(g\sigma,h\tau)
$$

전치는 $Z(\sigma,\tau)$ 를 $Z(\tau,\sigma)$ 로 보낸다. 두 연산은 모두 행렬식을 보존하는 정수 행렬 위의 선형변환이다.

행렬식이 $0$ 인 행렬 위에서 $F(tZ)=t^{-k}F(Z)$ 이고 $F(gZh^{\mathsf T})=F(Z)$ 인 함수 $F$ 를 잡는다. $f(\sigma,\tau)=F(Z(\sigma,\tau))$ 로 두면 위 식에서 다음이 나온다.

$$
f(g\sigma,h\tau)=(c\sigma+d)^k(c'\tau+d')^kf(\sigma,\tau)
$$

곧 $f$ 는 각 변수에 대해 무게 $k$ 의 모듈러 형식이다. $j(\sigma)-j(\tau)$ 는 $k=0$ 이고 전치에서 부호가 $-1$ 인 경우다.

# 정의

## 짝수 격자와 대칭공간

**짝수 격자(even lattice)** 는 자유 $\mathbb Z$ 가군 $L$ 과 비퇴화 대칭 쌍선형형식 $(\cdot,\cdot)$ 의 쌍으로, 모든 $x\in L$ 에서 [이차형식](quadratic-forms.md) $q(x)=(x,x)/2$ 가 정수인 것이다. $\mathbb Z^2$ 에 $q(x,y)=xy$ 를 준 것을 $U$ 라 쓴다. 직관 절의 $2\times 2$ 정수 행렬에 $q=-\det$ 를 준 격자는 $U\oplus U$ 이고 서명이 $(2,2)$ 다. 부호를 뒤집은 까닭은 아래 대칭공간의 조건 $(Z,\bar Z)\gt 0$ 을 직관 절의 행렬이 만족하게 하려는 것이고, 행렬식을 보존하는 변환은 $-\det$ 도 보존한다.

$L$ 의 서명이 $(2,n)$ 이라 한다. 다음 집합은 연결성분이 둘이고, 한 성분을 $\mathcal D$ 라 쓴다.

$$
\lbrace\lbrack Z\rbrack\in\mathbb P(L\otimes\mathbb C):q(Z)=0,\ (Z,\bar Z)\gt 0\rbrace
$$

$\mathcal D$ 는 $n$ 차원 복소다양체이고, $\mathrm O(2,n)$ 의 Hermite [대칭공간](symmetric-spaces.md)이다. $L$ 을 보존하고 $\mathcal D$ 를 자기 자신으로 보내는 직교변환의 군을 $\mathrm O^+(L)$ 로 쓴다. 직관 절에서 행렬식이 $0$ 인 $Z(\sigma,\tau)$ 의 사영 류가 $\mathcal D$ 의 점이다. $q=-\det$ 에서 쌍선형형식 $(X,Y)$ 는 $q(X+Y)-q(X)-q(Y)$ 이고, $X=Z$, $Y=\bar Z=Z(\bar\sigma,\bar\tau)$ 를 넣으면 다음과 같다.

$$
\begin{aligned}
(Z,\bar Z)&=\sigma\bar\tau+\bar\sigma\tau\cr
&\quad-\sigma\tau-\bar\sigma\bar\tau\cr
&=-(\sigma-\bar\sigma)(\tau-\bar\tau)\cr
&=4\thinspace\mathrm{Im}\thinspace\sigma\thinspace\mathrm{Im}\thinspace\tau\gt 0
\end{aligned}
$$

## 직교 모듈러 형식

$\Gamma$ 를 $\mathrm O^+(L)$ 의 지수가 유한한 부분군, $\chi$ 를 $\Gamma$ 의 지표, $k$ 를 정수라 한다. $\mathcal D$ 위의 원뿔 $\mathcal D^\bullet=\lbrace Z\ne 0:\lbrack Z\rbrack\in\mathcal D\rbrace$ 위의 정칙함수 $F$ 가 다음 두 조건을 만족하면 $F$ 를 $\Gamma$ 에 대한 무게 $k$, 지표 $\chi$ 의 **직교 모듈러 형식** 이라 한다.

$$
F(tZ)=t^{-k}F(Z)\quad(t\in\mathbb C^\times),\qquad F(\gamma Z)=\chi(\gamma)F(Z)\quad(\gamma\in\Gamma)
$$

$n\le 2$ 이면 여기에 첨점에서의 유계 조건을 더한다. 직관 절의 $F$ 는 $\Gamma$ 가 $\mathrm{SL_2}(\mathbb Z)\times\mathrm{SL_2}(\mathbb Z)$ 와 전치로 생성된 군이고 $\chi$ 가 전치에서 $-1$ 인 경우다.

## 관 영역 모형

$L=U\oplus L_0$ 으로 쪼개지고 $U$ 의 기저 $e,f$ 가 $(e,f)=1$ 을 만족한다고 한다. $L_0$ 의 서명은 $(1,n-1)$ 이다. $L_0\otimes\mathbb R$ 에서 $q\gt 0$ 인 원뿔의 한 성분을 $C^+$ 라 하고 다음 집합을 **관 영역(tube domain)** 이라 한다.

$$
\mathcal H_n=\lbrace z\in L_0\otimes\mathbb C:\mathrm{Im}\thinspace z\in C^+\rbrace
$$

다음 사상은 $\mathcal H_n$ 에서 $\mathcal D$ 로 가는 동형이다.

$$
z\mapsto\lbrack Z(z)\rbrack,\qquad Z(z)=-q(z)e+f+z
$$

$q(Z(z))=-q(z)(e,f)+q(z)=0$ 이므로 $Z(z)$ 는 원뿔 위에 있다. $f(z)=F(Z(z))$ 로 두면 무게 $k$ 의 조건은 $f(\gamma z)=\chi(\gamma)j(\gamma,z)^kf(z)$ 다. 여기서 $j(\gamma,z)$ 는 $\gamma Z(z)=j(\gamma,z)Z(\gamma z)$ 로 정해지는 수다. $L_0=U$ 이면 $z=(\sigma,\tau)$, $q(z)=\sigma\tau$ 이고 $\mathcal H_2$ 가 상반평면 두 개의 곱이다.

# 성질

## 작은 n 의 대응

서명이 작은 직교군은 다른 고전군과 같은 대칭공간을 갖는다. 그래서 다음 모듈러 형식은 직교 모듈러 형식의 특수한 경우다.

| n | 격자의 예 | 대칭공간 | 대응하는 형식 |
| --- | --- | --- | --- |
| $1$ | $U\oplus\langle 2\rangle$ | 상반평면 | 타원 모듈러 형식 |
| $2$ | $U\oplus U$ | 상반평면 두 개의 곱 | 두 변수 모듈러 형식, [Hilbert 모듈러 형식](hilbert-modular-forms.md) |
| $3$ | $U\oplus U\oplus\langle -2\rangle$ | 2 차 Siegel 상반공간 | 2 차 [Siegel 모듈러 형식](siegel-modular-forms.md) |
| $4$ | $U\oplus U\oplus\langle -2\rangle\oplus\langle -2\rangle$ | $\mathrm{SU}(2,2)$ 의 대칭공간 | Hermite 모듈러 형식(Hermitian modular form) |

$n=1$ 의 격자는 서명이 $(2,1)$ 이어야 하므로 $U$ 에 양의 정부호 $\langle 2\rangle$ 를 더한다. $n\ge 2$ 의 예는 $U\oplus U$ 에 음의 정부호 조각을 더해 서명 $(2,n)$ 을 맞춘다. $n=2$ 에서 실이차체 $K$ 의 정수환에 노름 형식을 준 격자를 $L_0$ 으로 쓰면 Hilbert 모듈러 형식이 나온다.

## Fourier 전개

관 영역에서 $\gamma z=z+\lambda$ $(\lambda\in L_0)$ 인 평행이동은 $j(\gamma,z)=1$ 이다. 그래서 $\chi$ 가 평행이동에서 자명하면 $f$ 는 다음 꼴로 전개된다.

$$
f(z)=\sum_{\lambda\in L_0'}a(\lambda)\thinspace e^{2\pi i(\lambda,z)}
$$

$L_0'$ 은 $L_0$ 의 쌍대 격자다. $f$ 가 정칙 모듈러 형식이면 $a(\lambda)\ne 0$ 인 $\lambda$ 는 $C^+$ 의 닫힘에 들어 있다.

## Koecher 원리

> **정리.** $n\ge 3$ 이면 정의 절의 두 조건을 만족하는 정칙함수는 첨점에서 저절로 유계다[^1].

이를 **Koecher 원리(Koecher principle)** 라 한다. $\Gamma\backslash\mathcal D$ 의 Baily–Borel 콤팩트화(Baily–Borel compactification)에서 첨점이 이루는 경계의 차원은 $1$ 이하이므로, $n\ge 3$ 이면 경계의 여차원이 $2$ 이상이다. 그래서 $n\le 2$ 일 때만 정의에 유계 조건을 따로 둔다.

## 특이 무게

> **정리.** $n\ge 3$ 일 때 상수가 아닌 정칙 직교 모듈러 형식의 무게는 $n/2-1$ 이상이다[^2].

무게 $n/2-1$ 을 **특이 무게(singular weight)** 라 한다. 특이 무게의 형식은 $q(\lambda)=0$ 인 $\lambda$ 에서만 Fourier 계수가 $0$ 이 아니다. 서명 $(2,26)$ 의 짝수 유니모듈러 격자 위에서 Borcherds 가 만든 무게 $12$ 의 형식 $\Phi_{12}$ 가 특이 무게의 예다. $n=26$ 이므로 $n/2-1=12$ 다.

# 활용

- [Borcherds 곱](borcherds-products.md). Borcherds 곱의 출력은 직교 모듈러 형식이고, 그 인자는 Heegner 인자의 일차결합이다. 개요의 $j(\sigma)-j(\tau)$ 는 $L=U\oplus U$ 위의 Borcherds 곱이다.
- [K3 곡면](k3-surfaces.md)의 모듈라이 공간. 차수 $2d$ 의 편극 K3 곡면의 모듈라이 공간은 서명 $(2,19)$ 격자의 직교군에 대한 $\Gamma\backslash\mathcal D$ 와 같다. $\Phi_{12}$ 는 이 공간의 대칭공간 위에서 $0$ 이 되므로 그대로 제한할 수 없다. Gritsenko, Hulek, Sankaran 은 그 $0$ 을 나눠 낸 형식(quasi-pullback)으로 첨점형식을 만들어 $d$ 가 크면 이 공간이 일반형임을 증명했다[^3].
- 일반화된 Kac–Moody 대수(generalized Kac–Moody algebra)의 분모 공식. 분모 공식의 양변이 특이 무게나 그 근처의 직교 모듈러 형식으로 적힌다.

[^1]: J. H. Bruinier, *Borcherds Products on O(2, l) and Chern Classes of Heegner Divisors*, Lecture Notes in Mathematics 1780, Springer, 2002.
[^2]: R. E. Borcherds, "Automorphic forms on Oₛ₊₂,₂(R) and infinite products", *Inventiones Mathematicae* 120 (1995), 161–213.
[^3]: V. Gritsenko, K. Hulek, G. K. Sankaran, "The Kodaira dimension of the moduli of K3 surfaces", *Inventiones Mathematicae* 169 (2007), 519–567.

# 연관 문서

## 선수지식

- [모듈러 형식](modular-forms.md)
- [대칭공간](symmetric-spaces.md)

## 더 알아보기

- [Borcherds 곱](borcherds-products.md)

#number_theory #complex_analysis #group_theory
