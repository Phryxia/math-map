# 고차 미끄럼 모드 제어

# 개요

**고차 미끄럼 모드 제어(higher-order sliding mode control)** 는 부호가 바뀌는 입력으로 한 변수와 그 도함수 몇 개를 유한 시간에 함께 $0$ 으로 만드는 방법이다. 레일 위의 수레를 정해진 세기로 밀거나 당기기만 해서 원점에 정확히 세우려고 한다. 힘은 속도를 거쳐서야 위치를 바꾸므로, 위치가 원점을 지날 때만 힘의 방향을 바꾸면 수레는 원점을 지나쳐 같은 폭으로 끝없이 오간다.

이 방법은 위치의 부호와 속도의 부호를 함께 보고 힘을 정한다. 원점에서 멀어질 때는 세게 당기고 돌아올 때는 약하게 밀면, 오가는 폭이 매번 같은 비율로 줄고 유한 시간에 수레가 원점에 선다.

# 직관

수레의 위치를 $x$ 라 하면 $x''=u$ 이다. 처음에 $x=1$ 에 정지해 있다.

[미끄럼 모드 제어](sliding-mode-control.md)처럼 $u=-3\thinspace\mathrm{sign}(x)$ 를 쓰면 $x\gt 0$ 에서는 원점 쪽으로 $3$ 의 가속도를 받는다. 그런데 원점에 닿을 때의 속도가 $-\sqrt 6$ 이어서 수레는 원점을 지나고, 반대쪽에서 같은 크기의 힘을 받아 $x=-1$ 에서 멈췄다가 돌아온다. $v=x'$ 로 두면 $v^2/2+3\lvert x\rvert$ 가 변하지 않으므로 수레는 $1$ 과 $-1$ 사이를 계속 오간다.

속도의 부호를 더해 다음 입력을 쓴다.

$$
u=-2\thinspace\mathrm{sign}(x)-\mathrm{sign}(x')
$$

$x$ 와 $x'$ 의 부호가 같으면, 곧 원점에서 멀어지면 $\lvert u\rvert=3$ 으로 세게 당기고, 부호가 다르면, 곧 원점으로 돌아오면 $\lvert u\rvert=1$ 로 약하게 민다.

$x=1$ 에서 출발하면 가속도 $-1$ 로 돌아와 $t=\sqrt 2$ 에 속도 $-\sqrt 2$ 로 원점을 지난다. 그 뒤로는 멀어지는 쪽이라 가속도 $3$ 으로 감속하고, 속도 $\sqrt 2$ 를 없애는 동안 $2/(2\cdot 3)=1/3$ 만 나아가 $x=-1/3$ 에서 멈춘다. 같은 계산을 되풀이하면 멈추는 위치는 $1$, $-1/3$, $1/9$, $-1/27$, $\dots$ 로 매번 $1/3$ 배가 된다.

멈춘 위치가 $x_M$ 이면 다음에 멈출 때까지 걸리는 시간은 $\tfrac43\sqrt{2\lvert x_M\rvert}$ 이다. 이 시간을 모두 더하면 다음이 나온다.

$$
\sum\_{i=0}^{\infty}\frac43\sqrt 2\cdot 3^{-i/2}=\frac{4\sqrt 2/3}{1-1/\sqrt 3}\approx 4.46
$$

수레는 $t\approx 4.46$ 에 원점에 서고, 그 뒤로 $x=x'=0$ 에 머문다.

# 정의

## 상대 차수

계 $x'=f(x)+g(x)u$ 와 미끄럼 변수 $s(x)$ 를 둔다. $s$ 를 시간으로 $r$ 번 미분해야 처음으로 $u$ 가 계수 $0$ 아닌 항으로 나타나면 $s$ 의 **상대 차수(relative degree)** 가 $r$ 이라 한다.

$$
s^{(r)}=h(x)+b(x)u,\qquad b(x)\ne 0
$$

수레에서 $s=x$ 의 상대 차수는 $2$ 이고 $h=0$, $b=1$ 이다. [미끄럼 모드 제어](sliding-mode-control.md)의 곡면 $s=x_2+cx_1$ 은 상대 차수가 $1$ 이 되도록 고른 것이다.

## r 차 미끄럼 모드

다음 집합을 $r$ **차 미끄럼 집합(r-th order sliding set)** 이라 한다.

$$
s=s'=\cdots=s^{(r-1)}=0
$$

상태가 유한 시간에 이 집합에 들어가 머물게 하는 불연속 되먹임을 $r$ **차 미끄럼 모드 제어(r-th order sliding mode control)** 라 한다. 수레에서는 $r=2$ 이고 미끄럼 집합은 $x=x'=0$ 이다.

## 꼬임 알고리즘

상대 차수가 $2$ 인 $s$ 에 대해 다음 입력을 **꼬임 알고리즘(twisting algorithm)** 이라 한다.

$$
u=-r_1\thinspace\mathrm{sign}(s)-r_2\thinspace\mathrm{sign}(s'),\qquad r_1\gt r_2\gt 0
$$

직관 절의 입력은 $r_1=2$, $r_2=1$ 인 꼬임 알고리즘이다. 위상 평면 $(s,s')$ 에서 궤적이 원점을 감아 돌며 가까워지므로 이 이름이 붙었다.

# 성질

## 꼬임 알고리즘의 수렴

$s''=h+bu$ 에서 $\lvert h\rvert\le C$, $0\lt K_m\le b\le K_M$ 이라 한다. 다음 두 조건이 성립하면 꼬임 알고리즘은 $s=s'=0$ 을 유한 시간에 만든다[^1].

$$
\begin{aligned}
&(r_1-r_2)K_m\gt C\cr
&(r_1+r_2)K_m-C\gt (r_1-r_2)K_M+C
\end{aligned}
$$

증명의 요지. 첫 조건은 원점으로 돌아오는 쪽의 가속도가 외란을 이기게 한다. 둘째 조건은 멀어지는 쪽의 최소 감속이 돌아오는 쪽의 최대 가속보다 크게 해서, 연속한 두 정지 위치의 비 $q$ 가 $1$ 보다 작게 한다. 정지 위치 $x_M$ 에서 다음 정지까지의 시간은 $\sqrt{\lvert x_M\rvert}$ 에 비례하므로, 걸리는 시간의 합은 공비 $\sqrt q$ 의 등비급수가 되어 유한하다. 수레에서는 $C=0$, $K_m=K_M=1$ 이고 $q=(r_1-r_2)/(r_1+r_2)=1/3$ 이다.

## 초꼬임 알고리즘

[미끄럼 모드 제어](sliding-mode-control.md)의 초꼬임 알고리즘(super-twisting algorithm)은 상대 차수가 $1$ 인 $s$ 에 대해 $s=s'=0$ 을 유한 시간에 만드는 $2$ 차 미끄럼 모드 제어다. 불연속인 $\mathrm{sign}(s)$ 가 적분을 거쳐 입력에 들어가므로 입력이 연속이다.

외란이 없는 $s'=u$ 에서 입력이 $u=-\lambda\lvert s\rvert^{1/2}\mathrm{sign}(s)+v$, $v'=-\alpha\thinspace\mathrm{sign}(s)$ 이면, $\zeta=(\lvert s\rvert^{1/2}\mathrm{sign}(s),\ v)$ 는 $s\ne 0$ 에서 다음을 따른다.

$$
\zeta'=\lvert s\rvert^{-1/2}M\zeta,\qquad M=\begin{pmatrix}-\lambda/2&1/2\cr -\alpha&0\end{pmatrix}
$$

$\lambda,\alpha\gt 0$ 이면 $M$ 의 대각합이 음수이고 행렬식이 양수라 $M$ 의 고윳값의 실수부가 모두 음수다. 그래서 $M^{\mathsf T}P+PM=-I$ 인 양의 정부호 $P$ 가 있고, Moreno 와 Osorio 는 $V=\zeta^{\mathsf T}P\zeta$ 를 Lyapunov 함수로 썼다[^4]. $\lambda=2$, $\alpha=1$ 이면 다음과 같다.

$$
P=\begin{pmatrix}1.5&-1\cr -1&1.75\end{pmatrix}
$$

이때 $V'=-\lvert s\rvert^{-1/2}\lvert\zeta\rvert^2$ 이다. $\lvert s\rvert^{1/2}\le\lvert\zeta\rvert$ 이고 $V\le\mu\lvert\zeta\rvert^2$ 이므로 $V'\le-\lvert\zeta\rvert\le-(V/\mu)^{1/2}$ 이다. 여기서 $\mu\approx 2.633$ 은 $P$ 의 가장 큰 고윳값이다. 따라서 $V^{1/2}$ 는 $1/(2\sqrt\mu)$ 이상의 빠르기로 줄어 시각 $2\sqrt{\mu V(0)}$ 안에 $0$ 이 된다. 외란의 도함수가 유계인 경우도 같은 꼴의 $P$ 로 $\lambda$, $\alpha$ 의 조건이 나온다[^4].

입력의 도함수 $u'$ 을 새 입력으로 보면 $s$ 의 상대 차수가 하나 늘어난다. 이렇게 늘린 계에 $2$ 차 미끄럼 모드 제어를 쓰면 실제 입력 $u$ 는 연속이 되어 떨림이 줄어든다.

## 미끄럼 정확도

입력을 표본 간격 $\tau$ 마다만 바꾸면 상태는 미끄럼 집합에 정확히 머물지 못하고 그 근방에서 오르내린다. $r$ 차 미끄럼 모드 제어에서 그 크기는 다음과 같다[^1][^2].

$$
\lvert s^{(i)}\rvert=O(\tau^{r-i}),\qquad i=0,\dots,r-1
$$

$1$ 차 미끄럼 모드에서는 $\lvert s\rvert=O(\tau)$ 이고, 꼬임 알고리즘에서는 $\lvert s\rvert=O(\tau^2)$ 이다. 차수를 올릴수록 같은 표본 간격에서 $s$ 를 더 작게 유지한다.

## 임의 차수의 제어기

Levant 는 모든 $r$ 에 대해, $s,\dots,s^{(r-1)}$ 의 부호와 거듭제곱으로 만든 $u=-\alpha\Psi\_{r-1,r}(s,s',\dots,s^{(r-1)})$ 꼴의 되먹임이 $\lvert h\rvert\le C$, $K_m\le b\le K_M$ 아래에서 $\alpha$ 가 충분히 크면 $r$ 차 미끄럼 집합으로 유한 시간에 수렴함을 증명했다[^2]. 이 제어기는 $s$ 의 도함수 $r-1$ 개를 쓰고, 그 값은 [견고한 정확 미분기](robust-exact-differentiator.md)가 $s$ 의 측정만으로 내놓는다.

# 활용

- 출력 되먹임. 위치만 재는 기계계에서 [견고한 정확 미분기](robust-exact-differentiator.md)로 속도를 추정해 꼬임 알고리즘이나 임의 차수 제어기에 넣는다[^2].
- 떨림 감소. 구동기가 빠른 스위칭을 견디지 못하는 장치에서 입력의 도함수에 미끄럼 모드 제어를 써서 연속 입력을 만든다.
- 상대 차수가 $1$ 보다 큰 출력의 추종. 항공기 자세와 로봇 관절 각도처럼 입력이 가속도로 들어가는 출력을, 보조 곡면을 고르지 않고 출력 자체를 미끄럼 변수로 두어 유한 시간에 추종한다[^3].

[^1]: A. Levant, "Sliding order and sliding accuracy in sliding mode control", *International Journal of Control* 58 (1993), 1247–1263.
[^2]: A. Levant, "Higher-order sliding modes, differentiation and output-feedback control", *International Journal of Control* 76 (2003), 924–941.
[^3]: Y. Shtessel, C. Edwards, L. Fridman, A. Levant, *Sliding Mode Control and Observation*, Birkhäuser (2014).
[^4]: J. A. Moreno, M. Osorio, "Strict Lyapunov functions for the super-twisting algorithm", *IEEE Transactions on Automatic Control* 57 (2012), 1035–1040.

# 연관 문서

## 선수지식

- [미끄럼 모드 제어](sliding-mode-control.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #analysis
