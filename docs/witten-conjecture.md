# Witten 추측

# 개요

**Witten 추측(Witten conjecture)** 은 점을 표시한 [곡선의 모듈라이 공간](moduli-of-curves.md) 위의 교차수를 모두 모은 생성함수가 [KdV 위계](kdv-hierarchy.md)를 만족한다는 명제이고, Kontsevich 가 증명했다. 교차수는 종수와 표시점 수마다 무한히 많고, 종수 $1$ 의 가장 작은 것 $\frac1{24}$ 부터 기하로 하나씩 계산해야 한다. 이 정리로 두 값 $1$ 과 $\frac1{24}$ 에서 시작해 미분방정식의 계수를 맞추는 것만으로 모든 교차수가 정해진다.

# 직관

곡선의 모듈라이 공간 $\overline{\mathcal M}\_{g,n}$ 은 종수 $g$ 곡선과 그 위의 서로 다른 점 $n$ 개를 모은 공간에 마디점이 있는 안정 곡선(stable curve)을 더해 콤팩트하게 만든 공간이고, 복소 차원이 $3g-3+n$ 이다. 각 표시점에서 곡선의 여접선을 모으면 선다발이 생기고, 그 첫 Chern 류를 $\psi_i$ 라 한다. $\psi$ 들의 곱을 공간 전체에서 적분한 수가 교차수이고, 다음과 같이 쓴다.

$$
\langle\tau_{d_1}\cdots\tau_{d_n}\rangle_g=\int_{\overline{\mathcal M}\_{g,n}}\psi_1^{d_1}\cdots\psi_n^{d_n}
$$

적분이 $0$ 이 아니려면 지수의 합 $\sum_i d_i$ 가 차원 $3g-3+n$ 과 같아야 한다. $\overline{\mathcal M}\_{0,3}$ 은 한 점이므로 $\langle\tau_0^3\rangle_0=1$ 이다. $\overline{\mathcal M}\_{1,1}$ 은 차원이 $1$ 이고 $\langle\tau_1\rangle_1=\frac1{24}$ 이다.

이 두 값에서 다른 교차수를 얻는 규칙이 성질 절의 문자열 방정식과 팽창 방정식이다. 그것만으로 $\langle\tau_0^2\tau_1\tau_3\rangle_1$ 을 계산하면 $\frac1{24}+\frac1{12}=\frac18$ 이다. 같은 수를 KdV 방정식의 한 계수로도 얻는다는 것이 정의 절의 정리다. 종수가 $2$ 이상이면 두 방정식으로는 모자라고, KdV 위계가 나머지를 정한다.

# 정의

## 교차수의 생성함수

변수 $t_0,t_1,t_2,\dots$ 를 두고, 교차수를 모두 모은 다음 형식적 급수를 **자유 에너지(free energy)** 라 한다.

$$
F(t_0,t_1,\dots)=\sum_{g\ge 0}\sum_{n\ge 1}\frac{1}{n!}\sum_{d_1,\dots,d_n\ge 0}\langle\tau_{d_1}\cdots\tau_{d_n}\rangle_g\thinspace t_{d_1}\cdots t_{d_n}
$$

$2g-2+n\le 0$ 인 항은 $0$ 으로 둔다. $U=\partial^2F/\partial t_0^2$ 라 한다. 직관 절의 두 값은 $F$ 의 항 $\frac{t_0^3}{6}$ 과 $\frac{t_1}{24}$ 이다.

## Witten 추측

$U$ 는 다음 KdV 방정식을 만족하고, 더 높은 $t_k$ 에 대해서도 KdV 위계의 흐름을 만족한다[^1]. $t_0$ 이 위계의 공간 변수이고, 변수를 상수배로 바꾸면 KdV 위계 문서의 $k=1$ 흐름과 같은 식이다.

$$
\frac{\partial U}{\partial t_1}=U\frac{\partial U}{\partial t_0}+\frac1{12}\frac{\partial^3U}{\partial t_0^3}
$$

Kontsevich 가 이 명제를 증명했다[^2]. 직관 절의 $\frac18$ 은 양변에서 $t_3$ 의 계수를 비교한 것이다. 좌변의 계수는 $\langle\tau_0^2\tau_1\tau_3\rangle_1=\frac18$ 이다. 우변에서 $UU\_{t_0}$ 의 계수는 $\langle\tau_0^2\tau_3\rangle_1\langle\tau_0^3\rangle_0=\frac1{24}$ 이고, $\frac1{12}U\_{t_0t_0t_0}$ 의 계수는 $\frac1{12}\langle\tau_0^5\tau_3\rangle_0=\frac1{12}$ 다.

# 성질

## 문자열 방정식과 팽창 방정식

$2g-2+n\gt 0$ 이면 다음 두 식이 성립한다. 첫째 식에서 $d_j-1\lt 0$ 인 항은 $0$ 으로 둔다.

$$
\begin{aligned}
\langle\tau_0\tau_{d_1}\cdots\tau_{d_n}\rangle_g&=\sum_{j=1}^n\langle\tau_{d_1}\cdots\tau_{d_j-1}\cdots\tau_{d_n}\rangle_g\cr
\langle\tau_1\tau_{d_1}\cdots\tau_{d_n}\rangle_g&=(2g-2+n)\langle\tau_{d_1}\cdots\tau_{d_n}\rangle_g
\end{aligned}
$$

첫째가 **문자열 방정식(string equation)**, 둘째가 **팽창 방정식(dilaton equation)** 이다. 둘 다 점 하나를 잊는 사상 $\overline{\mathcal M}\_{g,n+1}\to\overline{\mathcal M}\_{g,n}$ 을 따라 $\psi_i$ 가 어떻게 바뀌는지에서 나온다. 직관 절의 계산은 다음과 같다.

$$
\begin{aligned}
\langle\tau_0^2\tau_1\tau_3\rangle_1&=\langle\tau_0^2\tau_3\rangle_1+\langle\tau_0\tau_1\tau_2\rangle_1\cr
\langle\tau_0^2\tau_3\rangle_1&=\langle\tau_0\tau_2\rangle_1=\langle\tau_1\rangle_1=\tfrac1{24}\cr
\langle\tau_0\tau_1\tau_2\rangle_1&=\langle\tau_0\tau_2\rangle_1+\langle\tau_1^2\rangle_1=\tfrac1{24}+\tfrac1{24}
\end{aligned}
$$

## 종수 0

종수 $0$ 에서는 문자열 방정식과 $\langle\tau_0^3\rangle_0=1$ 만으로 모든 교차수가 정해지고, $d_1+\cdots+d_n=n-3$ 이면 다음과 같다.

$$
\langle\tau_{d_1}\cdots\tau_{d_n}\rangle_0=\frac{(n-3)!}{d_1!\cdots d_n!}
$$

$n$ 에 대한 귀납법으로 증명한다. $d_j$ 가 모두 $1$ 이상이면 합이 $n$ 이상이어서 $n-3$ 과 같을 수 없으므로 어떤 $d_j$ 가 $0$ 이고, 문자열 방정식이 $n$ 을 하나 줄인다.

## 재귀의 완결성

KdV 위계와 문자열 방정식은 함께 $F$ 를 유일하게 정한다. 교차수 하나를 $t$ 의 단항식 계수로 보면, 위계의 각 방정식이 $\tau_{k+1}$ 이 든 교차수를 $\tau_k$ 이하만 든 교차수와 종수가 낮은 교차수로 쓴다. 같은 내용을 미분작용소 $L_m$ $(m\ge -1)$ 이 $e^F$ 를 없앤다는 Virasoro 제약(Virasoro constraints)으로 쓸 수 있고, $L\_{-1}$ 이 문자열 방정식이다[^3].

## 증명

Kontsevich 는 $\overline{\mathcal M}\_{g,n}$ 을 리본 그래프(ribbon graph)로 칸 나누기 하고, 교차수의 생성함수를 행렬 Airy 적분(matrix Airy integral)으로 썼다[^2]. 이 적분이 KdV 위계의 tau 함수라는 것을 보여 정리가 증명된다. Mirzakhani 는 Weil–Petersson 부피의 재귀식으로[^4], Okounkov 와 Pandharipande 는 Hurwitz 수의 극한으로 다른 증명을 주었다.

# 활용

- [KP 위계](kp-hierarchy.md)(Kadomtsev–Petviashvili hierarchy)의 tau 함수. $e^F$ 는 KP 위계의 $2$ 환원, 곧 KdV 위계의 tau 함수이고, 그래서 교차수가 무한 차원 [Grassmann 다양체](grassmannian.md)의 한 점으로 정해진다.
- [Gromov–Witten 불변량](gromov-witten-invariants.md). 교차수 $\langle\tau_{d_1}\cdots\tau_{d_n}\rangle_g$ 는 목표 공간이 한 점인 Gromov–Witten 불변량이고, Witten 추측은 그 생성함수의 미분방정식이다. 목표 공간이 사영직선이면 Toda 위계가 같은 자리를 차지한다.
- [Teichmüller 공간](teichmuller-space.md)의 부피. 모듈라이 공간의 Weil–Petersson 부피가 $\psi$ 와 $\kappa_1$ 의 교차수로 쓰이므로, 부피의 재귀식과 이 정리가 서로를 유도한다[^4].

[^1]: E. Witten, "Two-dimensional gravity and intersection theory on moduli space", *Surveys in Differential Geometry* 1 (1991), 243–310.
[^2]: M. Kontsevich, "Intersection theory on the moduli space of curves and the matrix Airy function", *Communications in Mathematical Physics* 147 (1992), 1–23.
[^3]: R. Dijkgraaf, H. Verlinde, E. Verlinde, "Loop equations and Virasoro constraints in non-perturbative two-dimensional quantum gravity", *Nuclear Physics B* 348 (1991), 435–456.
[^4]: M. Mirzakhani, "Weil–Petersson volumes and intersection theory on the moduli space of curves", *Journal of the American Mathematical Society* 20 (2007), 1–23.

# 연관 문서

## 선수지식

- [곡선의 모듈라이 공간](moduli-of-curves.md)
- [KdV 위계](kdv-hierarchy.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complex_analysis #algebra #topology #analysis
