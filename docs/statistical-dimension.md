# 통계적 차원

# 개요

**통계적 차원(statistical dimension)** 은 볼록 원뿔이 공간을 얼마나 차지하는지를 부분공간의 차원과 같은 방식으로 잰 수다. 미지수 $100$ 개에 계수를 무작위로 뽑은 일차방정식 $m$ 개를 세우고 모든 미지수가 $0$ 이상인 해를 찾으면, $m=40$ 이면 거의 언제나 해가 있고 $m=60$ 이면 거의 언제나 $0$ 말고는 해가 없다. 통계적 차원은 해가 있고 없음이 갈리는 방정식의 개수를 원뿔 하나의 수로 준다.

# 직관

평면에서 두 미지수가 모두 $0$ 이상인 점들, 곧 제1사분면을 생각한다. 계수 $a_1$, $a_2$ 를 표준정규분포에서 뽑은 방정식 $a_1x_1+a_2x_2=0$ 의 해는 원점을 지나는 무작위 직선이다. 이 직선의 방향은 고르게 무작위이므로, 직선이 제1사분면을 지날 확률은 $1/2$ 이다.

미지수가 $n$ 개이고 방정식이 $m$ 개일 때, 모든 미지수가 $0$ 이상이고 $0$ 이 아닌 해가 있는 사건을 $E$ 라 한다. J. G. Wendel 의 계산으로 $E$ 의 확률은 다음과 같다[^1].

$$
P(E)=\frac{1}{2^{n-1}}\sum_{j=m}^{n-1}\binom{n-1}{j}
$$

이 값은 동전을 $n-1$ 번 던져 앞면이 $m$ 번 이상 나올 확률이다. $n=100$ 이면 $m=40$, $45$, $50$, $55$, $60$ 에서 각각 약 $0.978$, $0.843$, $0.5$, $0.157$, $0.022$ 다.

확률은 $m$ 이 $n/2$ 근처를 지날 때 $1$ 에서 $0$ 으로 떨어지고, 떨어지는 구간의 폭은 $\sqrt n$ 정도다. 해를 $k$ 차원 부분공간에서 찾았다면 경계는 $m=k$ 였을 것이므로, 제1사분면과 같은 모든 좌표가 $0$ 이상인 원뿔은 $n/2$ 차원처럼 행동한다. 이 $n/2$ 가 그 원뿔의 통계적 차원이다.

# 정의

## 통계적 차원

$C\subset\mathbb R^n$ 이 닫힌 볼록 원뿔이고 $\Pi_C$ 가 $C$ 위로의 사영, 곧 $C$ 에서 가장 가까운 점으로 보내는 사상이다. $g$ 가 $n$ 차원 표준정규 벡터일 때 다음 값을 $C$ 의 통계적 차원이라 한다[^2].

$$
\delta(C)=\mathbb E\bigl\lbrack\Vert\Pi_C(g)\Vert^2\bigr\rbrack
$$

$C$ 가 $k$ 차원 부분공간이면 $\Pi_C(g)$ 는 $g$ 의 좌표 $k$ 개만 남긴 것과 같은 분포이므로 $\delta(C)=k$ 다. $C$ 가 모든 좌표가 $0$ 이상인 원뿔 $\mathbb R^n_{+}$ 이면 $\Pi_C(g)$ 는 $g$ 의 음수 좌표를 $0$ 으로 바꾼 것이다. 좌표마다 $\mathbb E\lbrack(g_i^+)^2\rbrack=1/2$ 이므로 $\delta(\mathbb R^n_{+})=n/2$ 다.

## 극 원뿔

$C$ 의 모든 점과 둔각 이상을 이루는 벡터들의 집합을 $C$ 의 **극 원뿔(polar cone)** 이라 한다.

$$
C^\circ=\lbrace y:\langle y,x\rangle\le 0\ \text{for all}\ x\in C\rbrace
$$

$\mathbb R^n_{+}$ 의 극 원뿔은 모든 좌표가 $0$ 이하인 원뿔이고, 부분공간의 극 원뿔은 직교여공간이다.

## 내재 부피

$C$ 가 다면 원뿔이면 $\Pi_C(g)$ 는 확률 $1$ 로 $C$ 의 어느 한 면의 상대 내부에 놓인다. 그 면의 차원이 $k$ 일 확률을 $v_k(C)$ 라 하고 $C$ 의 $k$ 번째 **원뿔 내재 부피(conic intrinsic volume)** 라 한다. 일반 볼록 원뿔에서는 다면 원뿔로 근사해 정의한다. $\mathbb R^n_{+}$ 에서는 양수인 좌표의 개수가 $k$ 일 확률이므로 $v_k=\binom nk/2^n$ 이다.

# 성질

## 기본 성질

- 내재 부피의 평균. $\delta(C)$ 는 사영이 놓이는 면의 차원의 평균, 곧 $v_k(C)$ 를 확률로 한 $k$ 의 평균이다. $\mathbb R^n_{+}$ 에서는 이항분포의 평균 $n/2$ 이다.
- 극 원뿔과의 합. $g=\Pi_C(g)+\Pi_{C^\circ}(g)$ 이고 두 항이 직교하므로(Moreau 분해) 제곱 길이가 나뉜다. 평균을 취하면 $\mathbb E\Vert g\Vert^2=n$ 에서 $\delta(C)+\delta(C^\circ)=n$ 이다.
- 단조성. $C\subset K$ 이면 $\delta(C)\le\delta(K)$ 다.
- Gauss 폭과의 관계. [Gordon 부등식](gordon-inequality.md)의 Gauss 폭 $w$ 와 단위구면 $S^{n-1}$ 로 다음이 성립한다[^2]. 통계적 차원은 Gauss 폭의 제곱과 $1$ 이하로만 다르다.

$$
\begin{aligned}
w(C\cap S^{n-1})^2
&\le\delta(C)\cr
&\le w(C\cap S^{n-1})^2+1
\end{aligned}
$$

## Crofton 공식

$C$ 가 부분공간이 아닌 닫힌 볼록 원뿔이고 $L$ 이 여차원 $m$ 인 고르게 무작위인 부분공간이면 다음이 성립한다[^2].

$$
\begin{aligned}
&P\bigl(C\cap L\ne\lbrace 0\rbrace\bigr)\cr
&=2\bigl(v_{m+1}(C)+v_{m+3}(C)+\cdots\bigr)
\end{aligned}
$$

차원이 $m$ 보다 큰 면에 사영될 확률을 하나 걸러 더한 것의 두 배다. 방정식 $m$ 개의 해 공간이 여차원 $m$ 인 무작위 부분공간이므로, $\mathbb R^n_{+}$ 에 넣으면 직관 절의 Wendel 확률이 나온다. $v_k=\binom nk/2^n$ 에서 각 이항계수를 둘로 쪼갠다.

$$
\binom nk=\binom{n-1}k+\binom{n-1}{k-1}
$$

그러면 $k=m+1,m+3,\dots$ 의 항들이 $j\ge m$ 인 $\binom{n-1}{j}$ 를 하나씩 빠짐없이 덮어, 확률이 $2\cdot 2^{-n}\sum_{j\ge m}\binom{n-1}j$ 가 된다. 이것이 직관 절의 식이다.

## 상전이

D. Amelunxen, M. Lotz, M. B. McCoy, J. A. Tropp 은 내재 부피의 분포가 평균 $\delta(C)$ 근처에 몰려 있음을 보이고 다음 근사 운동학 공식을 얻었다[^2]. $C$, $K$ 가 닫힌 볼록 원뿔이고 $Q$ 가 고르게 무작위인 직교행렬, $\eta\in(0,1)$ 이며 $a_\eta=\sqrt{8\log(4/\eta)}$ 이다.

$$
\begin{aligned}
\delta(C)+\delta(K)\le n-a_\eta\sqrt n\ &\Longrightarrow\ P\bigl(C\cap QK\ne\lbrace 0\rbrace\bigr)\le\eta\cr
\delta(C)+\delta(K)\ge n+a_\eta\sqrt n\ &\Longrightarrow\ P\bigl(C\cap QK\ne\lbrace 0\rbrace\bigr)\ge 1-\eta
\end{aligned}
$$

$K$ 를 $n-m$ 차원 부분공간으로 두면 $\delta(K)=n-m$ 이고, 조건은 $\delta(C)$ 와 $m$ 의 비교가 된다. 무작위 방정식 $m$ 개의 해 공간이 $C$ 를 $0$ 에서만 만나는지는 $m$ 이 $\delta(C)$ 보다 $\sqrt n$ 규모만큼 크냐 작으냐로 정해진다. 직관 절에서 $n=100$ 인 $\mathbb R^n_{+}$ 의 경계는 $\delta=50$ 이다. 이 정리의 상수로는 $\eta=0.05$ 에서 $a_\eta\approx 6.5$ 라 보장 구간이 $50\pm 65$ 로 넓지만, 실제 Wendel 확률은 $50\pm 10$ 에서 이미 $0.022$ 와 $0.978$ 이다. 상수는 넉넉하게 잡힌 것이고 폭이 $\sqrt n$ 꼴이라는 것이 요점이다.

## 하강 원뿔

볼록함수 $f$ 와 점 $x_0$ 에서 $f$ 를 늘리지 않는 방향들이 이루는 원뿔의 닫힘 $\mathcal D(f,x_0)$ 를 **하강 원뿔(descent cone)** 이라 한다. 측정 $y=Ax_0$ 에서 $f(x)$ 를 $Ax=y$ 아래 최소로 하는 볼록 계획이 $x_0$ 를 유일한 해로 내는 것은 $A$ 의 영공간이 $\mathcal D(f,x_0)$ 를 $0$ 에서만 만나는 것과 같다. $A$ 가 $m\times n$ 표준정규 행렬이면 영공간은 여차원 $m$ 인 고르게 무작위인 부분공간이므로, 복원의 성패는 $m$ 과 $\delta(\mathcal D(f,x_0))$ 의 비교로 갈린다.

$f$ 가 $\ell_1$ 노름이고 $x_0$ 의 $0$ 아닌 좌표가 $s$ 개이면 다음 상한이 있다[^2].

$$
\begin{aligned}
&\delta\bigl(\mathcal D(\Vert\cdot\Vert_1,x_0)\bigr)\cr
&\le\inf_{\tau\ge 0}\Bigl\lbrace s(1+\tau^2)\cr
&\qquad+(n-s)\thinspace\mathbb E\bigl\lbrack\max(\vert g\vert-\tau,0)^2\bigr\rbrack\Bigr\rbrace
\end{aligned}
$$

여기서 $g$ 는 표준정규 확률변수 하나다. 첫 항은 $0$ 아닌 좌표 $s$ 개가, 둘째 항은 $0$ 인 좌표 $n-s$ 개가 문턱 $\tau$ 를 넘는 몫이다. 예를 들어 $n=100$, $s=5$ 이면 $\tau\approx 1.4$ 에서 오른쪽이 약 $20.4$ 이므로, 무작위 측정이 $21$ 개를 넘어 $\sqrt n$ 규모만큼 많으면 5-희소 벡터가 복원된다. [Gordon 부등식](gordon-inequality.md) 문서의 대략적인 상한 $2s\log(n/s)+\frac54s\approx 36$ 보다 훨씬 작다.

# 활용

- [압축 센싱](compressed-sensing.md). $\ell_1$ 최소화가 희소 벡터를 복원하는 측정 수의 경계를 하강 원뿔의 통계적 차원으로 정확히 예측하고, D. L. Donoho 와 J. Tanner 가 실험과 다면체 계산으로 찾은 상전이 곡선과 일치한다.
- 저계수 행렬 복원. 핵 노름 최소화로 계수가 낮은 행렬을 무작위 측정에서 복원하는 측정 수도 핵 노름의 하강 원뿔의 통계적 차원으로 정해진다.
- 두 신호의 분리. 희소 신호와 다른 구조의 신호가 섞인 관측에서 두 신호를 볼록 계획으로 가르는 문제는 두 하강 원뿔이 무작위로 돌린 뒤 만나는지의 문제이고, 근사 운동학 공식의 $\delta(C)+\delta(K)$ 와 $n$ 의 비교로 성패가 갈린다.
- 무작위 선형계획의 실행 가능성. 직관 절처럼 무작위 계수의 동차 부등식 계가 $0$ 아닌 해를 갖는지가 원뿔의 통계적 차원으로 정해진다.

[^1]: J. G. Wendel, "A problem in geometric probability", *Mathematica Scandinavica* 11 (1962), 109–111.

[^2]: D. Amelunxen, M. Lotz, M. B. McCoy, J. A. Tropp, "Living on the edge: phase transitions in convex programs with random data", *Information and Inference* 3 (2014), 224–294.

# 연관 문서

## 선수지식

- [Gordon 부등식](gordon-inequality.md)

## 더 알아보기

- [볼록 Gauss 최소최대 정리](convex-gaussian-min-max-theorem.md)

#probability #optimization #statistics
