# Zhu 대수

# 개요

**Zhu 대수(Zhu algebra)** $A(V)$ 는 [정점작용소대수](vertex-operator-algebras.md) $V$ 에서 만든 결합대수로, 그 기약 가군이 $V$ 의 기약 가군의 최저 무게 공간과 일대일 대응한다. $V$ 는 무한차원이어서, $V$ 의 기약 [가군](modules.md)이 몇 개인지와 각 가군의 등급 차원을 모은 급수가 어떻게 변환하는지를 $V$ 에서 직접 계산하기 어렵다. Zhu 대수는 이 물음을 결합대수 $A(V)$ 의 가군을 찾는 문제로 바꾼다. [Virasoro 대수](virasoro-algebra.md)의 경우 $A(V)$ 는 [다항식환](polynomial-rings.md) $\mathbb C\lbrack x\rbrack$ 이고, 기약 가군을 찾는 일이 다항식 하나의 근을 찾는 일이 된다.

# 직관

$V$ 의 가군 $M$ 에 $q=e^{2\pi i\tau}$ 로 다음 지표를 매긴다.

$$
\mathop{\mathrm{ch}}\nolimits_M(\tau)=\mathop{\mathrm{tr}}\nolimits_Mq^{L_0-c/24}
$$

정의상 이것은 등급 차원의 [생성함수](generating-functions.md)이고 $q$ 의 형식급수다. 그런데 알려진 예마다 모듈러 성질을 갖는다. 격자 VOA(vertex operator algebra) 에서 [theta 급수](theta-series.md)를 $\eta$ 로 나눈 꼴이 나오고, Virasoro 최소모형에서 Rocha-Caridi 공식이 나오고, [괴물 달빛](monstrous-moonshine.md)에서는 $j-744$ 가 나온다. Zhu 는 1996 년에 이것이 정리임을 증명했다.

물리 쪽 그림에서 $\mathop{\mathrm{ch}}\nolimits_M(\tau)$ 는 복소 [원환면](torus.md) $\mathbb C/(\mathbb Z+\mathbb Z\tau)$ 위의 분배함수다. 원환면은 $\tau$ 와 $-1/\tau$ 를 같은 모양으로 보므로 분배함수도 그 두 값에서 같아야 한다. 그런데 대각합을 계산할 때는 한 방향을 시간, 다른 방향을 공간으로 고르고, 두 방향을 맞바꾼 계산이 같은 값을 준다는 논증은 급수가 수렴하고 대각합이 잘 정의될 때만 성립한다. Heisenberg VOA 처럼 $C_2$ 여유한이 아닌 VOA 는 기약 가군이 연속족을 이루어, 지표들이 유한차원 공간 안에서 서로 섞이지 않는다.

$C_2$ 여유한 조건은 모든 $a,b\in V$ 에 대한 $a_{-2}b$ 들이 펼치는 공간 $C_2(V)$ 에 대해 $\dim V/C_2(V)\lt\infty$ 를 요구한다. $V/C_2(V)$ 가 유한차원이면 그 위의 연산이 유한 단계에서 선형종속을 만들고, 그것이 [모듈러 형식](modular-forms.md)을 계수로 갖는 다음 선형 [상미분방정식](ordinary-differential-equations.md)으로 번역된다.

$$
\mathcal D^nf+g_2\mathcal D^{n-2}f+\cdots+g_nf=0
$$

$\mathcal D^k$ 는 Serre 미분을 $k$ 번 한 것이고, $g_k$ 는 $\mathrm{SL}(2,\mathbb Z)$ 의 무게 $2k$ 모듈러 형식이다. 계수가 모듈러 형식이므로 방정식이 $\mathrm{SL}(2,\mathbb Z)$ 에 불변이고, 따라서 유한차원 해공간도 불변이다. 지표들이 그 해공간에 들어 있으므로 모듈러 변환 아래에서 서로 섞인다. 방정식이 $q=0$ 에서 정칙 특이점만 가지므로 지표의 형식급수도 수렴한다.

# 정의

## Zhu 대수

$V$ 를 등급 $V_n$ 들의 직합으로 쓰이는 VOA 라 하고, 동차원소 $a\in V_{\mathrm{wt}\thinspace a}$ 에 대해 다음 두 연산을 정의한다.

$$
\begin{gathered}
a\ast b=\mathop{\mathrm{Res}}\nolimits_z\left(Y(a,z)b\thinspace\frac{(1+z)^{\mathrm{wt}\thinspace a}}{z}\right)\cr
a\circ b=\mathop{\mathrm{Res}}\nolimits_z\left(Y(a,z)b\thinspace\frac{(1+z)^{\mathrm{wt}\thinspace a}}{z^2}\right)
\end{gathered}
$$

$a\circ b$ 들이 펼치는 공간을 $O(V)$ 로 두면, 몫 $A(V)=V/O(V)$ 에 $\ast$ 를 곱으로 준 대수를 **Zhu 대수(Zhu algebra)** 라 한다. 두 식은 $z$ 의 거듭제곱 하나만 다르고, $\ast$ 는 곱을, $\circ$ 는 몫으로 없앨 부분공간을 정한다.

$a=\mathbf1$ 이면 $\mathrm{wt}\thinspace\mathbf1=0$ 이고 $Y(\mathbf1,z)$ 는 항등사상이므로 $\mathbf1\ast b=b$, $\mathbf1\circ b=0$ 이다.

## 허용가군과 최저층

**허용가군(admissible module)** 은 $M(0),M(1),M(2),\dots$ 의 직합으로 등급이 매겨지고 $V$ 의 작용이 이 등급을 지키는 $V$ 가군이다. 기약 허용가군에서는 $L_0$ 이 $M(n)$ 위에 어떤 수 $h$ 에 대해 $h+n$ 으로 작용한다.

$M(0)$ 을 **최저층(top level)** 이라 하고, $a\in V$ 의 성분 가운데 등급을 보존하는 것을 $o(a)=a_{\mathrm{wt}\thinspace a-1}$ 로 적는다.

$V$ 자신은 $h=0$ 인 허용가군이고 최저층은 $V_0=\mathbb C\mathbf1$ 이다. $o(\omega)=L_0$ 은 최저층 위에서 $h$ 로 작용한다.

## 유한성 조건

- $C_2$ 여유한($C_2$-cofinite). $\dim V/C_2(V)\lt\infty$ 인 것.
- 유리적(rational). 모든 허용가군이 완전가약인 것.

둘 다 만족하고 $V_0=\mathbb C\mathbf1$ 이며 자기쌍대인 VOA 를 **강유리적(strongly rational)** 이라 부른다. 양의 정부호 짝수 격자의 격자 VOA 가 그 예다.

# 성질

## 두 정리

$\ast$ 가 $O(V)$ 를 지키고 몫에서 결합적이 되며, $\lbrack\mathbf1\rbrack$ 이 단위원이고 $\lbrack\omega\rbrack$ 가 중심에 들어간다. $M$ 이 기약이면 최저층 $M(0)$ 이 전체를 생성한다. $o(a)$ 는 $M(0)$ 을 $M(0)$ 으로 보내고 $a\in O(V)$ 이면 $M(0)$ 위에서 $0$ 이 되므로, $M(0)$ 이 $A(V)$ 가군이 된다. $C_2$ 여유한이면 $A(V)$ 가 유한차원이고 기약가군이 유한개다. $C_2$ 여유한이지만 유리적이 아닌 예가 있고, 유리적이면 $C_2$ 여유한인지는 열린 문제다.

Zhu 의 분류 정리에 따르면, $M\mapsto M(0)$ 이 $V$ 의 기약 허용가군의 동형류와 $A(V)$ 의 기약가군의 동형류 사이의 전단사를 준다.

Zhu 의 모듈러 불변성 정리에 따르면, $V$ 가 $C_2$ 여유한, 유리적이고 $V_0=\mathbb C\mathbf1$ 이면 기약가군 $M_1,\dots,M_k$ 의 지표가 $\mathbb H$ 에서 수렴하고, 지표들이 펼치는 공간이 $\mathrm{SL}(2,\mathbb Z)$ 의 작용으로 닫혀 있다. 곧 $\gamma\in\mathrm{SL}(2,\mathbb Z)$ 마다 복소수 $\rho_{ij}(\gamma)$ 가 있어 다음 변환식이 성립한다.

$$
\mathop{\mathrm{ch}}\nolimits_{M_i}\negthinspace\left(\frac{a\tau+b}{c\tau+d}\right)=\sum\rho_{ij}(\gamma)\mathop{\mathrm{ch}}\nolimits_{M_j}(\tau)
$$

합은 $j=1,\dots,k$ 에 걸친다.

## Virasoro 대수와 격자 VOA 의 Zhu 대수

| V | A(V) | 기약가군 |
|---|---|---|
| 일반 $c$ 의 Virasoro $L(c,0)$ | $\mathbb C\lbrack x\rbrack$ | $x$ 의 값 $h$ 마다 하나, 무한개 |
| Virasoro 최소모형 $L(c_{p,q},0)$ | 유한차원 몫 $\mathbb C\lbrack x\rbrack/(f(x))$ | $(p-1)(q-1)/2$ 개 |
| 격자 VOA $V_L$ ($L$ 짝수) | 유한차원 반단순 대수 | $\vert L^\ast/L\vert$ 개, 잉여류로 색인 |
| $V^\natural$ | $\mathbb C$ | 자기 자신 하나뿐 |

$A(V)=\mathbb C\lbrack x\rbrack$ 인 경우는 Virasoro 대수의 Zhu 대수다. 이때 $x=\lbrack\omega\rbrack$ 이고 그 [고윳값](eigenvalues.md)이 [최고무게 가군](highest-weight-modules.md)의 최고무게 $h$ 다. 최소모형에서는 $f(x)$ 의 근이 Kac 표의 $h_{r,s}$ 값들이라 가군 개수가 유한하다. 기약가군 분류가 다항식 하나의 근을 찾는 문제로 내려온다.

$V^\natural$ 은 $A(V)=\mathbb C$ 라 기약가군이 자기 자신뿐이다. 이런 $V$ 를 **홀로모픽(holomorphic)** 이라 한다. 지표가 펼치는 공간이 1 차원이므로 $\mathrm{SL}(2,\mathbb Z)$ 에 대해 상수배로만 변한다. $c=24$ 이면 지표가 불변이고, 무게 0 이고 첨점에서 극이 하나인 그런 함수는 $j$ 의 상수 이동뿐이다.

## 증명의 단계

1. 원환면 위 1 점 함수 공간의 정의. $a\in V$ 마다 $\mathop{\mathrm{tr}}\nolimits_Mo(a)q^{L_0-c/24}$ 꼴을 모은 공간을 놓고 그것이 만족하는 재귀식(Zhu 재귀)을 세운다. Weierstrass $\wp$ 함수와 [Eisenstein 급수](eisenstein-series.md)가 계수로 들어온다.
2. 유한차원성. $C_2$ 여유한 조건으로 이 공간이 유한차원임을 보인다. $V/C_2(V)$ 의 유한 생성원으로 재귀를 끝내는 논증이며 가장 기술적인 단계다.
3. $\mathrm{SL}(2,\mathbb Z)$ 작용. 1 점 함수 공간이 격자 $\mathbb Z+\mathbb Z\tau$ 의 기저 교체에 불변이므로 작용이 생긴다.
4. 지표가 기저. 유리성으로 기약가군의 지표들이 이 공간을 채운다.

$C_2$ 여유한 가정을 빼면 2 단계가 무너진다. 아핀 VOA 의 승인가능하지 않은 레벨과 로그 등각장론의 일부가 이런 경우다. $C_2$ 여유한이지만 유리적이 아닌 로그 등각장론에서는 지표만으로 모듈러 변환이 닫히지 않고, $\tau$ 의 로그를 포함한 유사지표를 함께 넣어야 한다. Miyamoto 는 이 경우로 정리를 넓혔다[^1].

# 활용

## j 함수의 출현

Zhu 정리는 괴물 달빛에서 $j$ 가 나오는 까닭을 설명한다. $V^\natural$ 이 홀로모픽이므로 지표가 $\mathrm{SL}(2,\mathbb Z)$ 아래 불변인 무게 0 함수이고, 등급이 $-1$ 에서 시작하므로 첨점에서 단순극을 가지며, $V^\natural_1=0$ 이라 상수항이 0 이다. 이 세 조건을 만족하는 함수는 다음 함수 하나뿐이다.

$$
\mathop{\mathrm{ch}}\nolimits_{V^\natural}(\tau)=J(\tau)=j(\tau)-744=q^{-1}+196884q+\cdots
$$

홀로모픽 $c=24$ VOA 이면 $j$ 가 반드시 나오므로, 달빛의 남은 내용은 그 VOA 위에 괴물군이 작용한다는 쪽이다.

## 모듈러 텐서범주와 Verlinde 공식

기약가군들이 융합곱으로 [모듈러 텐서범주](modular-tensor-categories.md)를 이루고, 지표의 $S$ [행렬](matrices.md)이 그 범주의 $S$ 행렬과 일치한다. Verlinde 공식은 융합 구조상수를 $S$ 행렬로 다음 등식처럼 준다.

$$
N_{ij}^k=\sum\frac{S_{im}S_{jm}\overline{S_{km}}}{S_{0m}}
$$

합은 기약가군의 번호 $m$ 전체에 걸친다. 대수의 표현론인 왼쪽이 해석적 변환 행렬인 오른쪽으로 계산된다. 이 등식을 진술하려면 지표의 모듈러성이 먼저 있어야 한다. Huang 이 강유리 VOA 에 대해 증명했고, 3 차원 위상적 장론과 [매듭 불변량](knot-invariants.md)으로 이어진다.

## 등각장론의 분류

$c$ 를 고정하고 홀로모픽 VOA 를 분류하는 문제는 격자 분류의 VOA 판본이다. $c=8$ 에서 $V_{E_8}$ 하나, $c=16$ 에서 둘, $c=24$ 에서 71 개([Schellekens 목록](schellekens-list.md))로 [Niemeier 격자](niemeier-lattices.md)의 24 개와 평행하게 커진다. $c=24$ 에서 지표는 $J$ 에 $V_1$ 의 차원 $N$ 을 더한 $J+N$ 으로 정해지고, Schellekens 는 $V_1$ 의 Lie 대수 구조에 걸리는 조건으로 후보를 71 개로 좁혔다.

[^1]: 원논문은 Y. Zhu, *Modular invariance of characters of vertex operator algebras*, J. Amer. Math. Soc. 9 (1996). C₂ 여유한이지만 유리적이 아닌 경우로 넓힌 것은 M. Miyamoto, *Modular invariance of vertex operator algebras satisfying C₂ cofiniteness*, Duke Math. J. 122 (2004). Verlinde 공식의 증명은 Y.-Z. Huang, *Vertex operator algebras and the Verlinde conjecture*, Commun. Contemp. Math. 10 (2008). 교과서적 정리는 C. Dong, J. Lepowsky 와 A. Matsuo, K. Nagatomo 의 강의록.

# 연관 문서

## 선수지식

- [정점작용소대수](vertex-operator-algebras.md)

## 더 알아보기

- [모듈러 텐서범주](modular-tensor-categories.md)
- [Schellekens 목록](schellekens-list.md)

#algebra #complex_analysis #number_theory #theorem
