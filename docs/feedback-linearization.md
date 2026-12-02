# 되먹임 선형화

# 개요

**되먹임 선형화(feedback linearization)** 는 비선형계의 비선형 항을 입력으로 정확히 지워, 닫힌 계가 선형계가 되게 하는 설계 방법이다. 진자를 세우는 제어기를 평형점 근처의 일차 근사로 설계하면, 진자가 크게 기울었을 때는 근사가 맞지 않아 설계한 대로 움직이지 않는다. 이 방법은 중력 항 $\sin\theta$ 를 입력에 그대로 넣어 지우고, 남은 선형계에 [가제어성](controllability.md)의 극배치를 써서 모든 각도에서 설계한 대로 움직이게 한다.

# 직관

진자의 각도 $\theta$ 가 토크 $u$ 를 받아 다음을 따른다.

$$
\theta''=-\sin\theta+u
$$

$\theta=0$ 근처에서 $\sin\theta\approx\theta$ 로 근사하면 $\theta''=-\theta+u$ 다. 입력을 $u=-\theta-3\theta'$ 으로 두면 근사한 계는 $\theta''+3\theta'+2\theta=0$ 이 되어 고윳값이 $-1$, $-2$ 다. 그런데 $\theta=2$ 에서 $\sin 2=0.909$ 는 $2$ 와 크게 달라서, 실제 진자는 이 식을 따르지 않는다.

근사하는 대신 중력 항을 입력으로 지운다.

$$
u=\sin\theta-2\theta-3\theta'
$$

이 입력을 넣으면 $\theta''=-2\theta-3\theta'$ 이고, 근사 없이 모든 각도에서 $\theta''+3\theta'+2\theta=0$ 이다. $\theta(0)=1$, $\theta'(0)=0$ 에서 해는 $\theta=2e^{-t}-e^{-2t}$ 다. 이 계산이 되려면 입력이 $\sin\theta$ 와 같은 식에 더해져야 한다. 출력을 몇 번 미분해야 입력이 나타나는지가 이 방법의 첫 번째 계산이다.

# 정의

## 입력 아핀 계와 Lie 미분

상태 $x\in\mathbb R^n$, 입력 $u\in\mathbb R$, 출력 $y\in\mathbb R$ 의 다음 계를 **입력 아핀 계(control-affine system)** 라 한다. $f$, $g$ 는 매끄러운 [벡터장](vector-fields.md)이고 $h$ 는 매끄러운 함수다.

$$
x'=f(x)+g(x)u,\qquad y=h(x)
$$

함수 $h$ 를 벡터장 $f$ 방향으로 미분한 $L_fh=\nabla h\cdot f$ 를 $h$ 의 [Lie 미분](lie-derivative.md)이라 하고, $L_f^kh$ 는 $k$ 번 되풀이한 것이다. 출력을 시간으로 미분하면 $y'=L_fh+(L_gh)u$ 다.

직관 절은 $x=(\theta,\theta')$, $f=(\theta',-\sin\theta)$, $g=(0,1)$, $h=\theta$ 다. $L_gh=0$ 이고 $L_gL_fh=1$ 이다.

## 상대 차수

점 $x_0$ 근방에서 $k=0,\dots,r-2$ 에 대해 $L_gL_f^kh=0$ 이고 $L_gL_f^{r-1}h(x_0)\ne 0$ 이면, 계의 **상대 차수(relative degree)** 가 $r$ 이라 한다. 출력을 $r$ 번 미분해야 입력이 처음 나타난다는 뜻이다.

$$
y^{(r)}=L_f^rh+\bigl(L_gL_f^{r-1}h\bigr)u
$$

직관 절의 진자는 $r=2$ 다.

## 입출력 선형화

상대 차수가 $r$ 일 때 다음 입력을 **입출력 선형화 되먹임(input–output linearizing feedback)** 이라 한다.

$$
u=\frac{v-L_f^rh(x)}{L_gL_f^{r-1}h(x)}
$$

이 입력을 넣으면 $y^{(r)}=v$ 가 되어, 새 입력 $v$ 에서 출력까지가 적분기 $r$ 개를 이은 선형계다. 직관 절은 $v=-2\theta-3\theta'$ 이다.

## 영 동역학

상대 차수 $r$ 이 $n$ 보다 작으면, 출력이 계속 $0$ 이 되도록 입력을 정했을 때 상태는 $n-r$ 차원 곡면 $h=L_fh=\cdots=L_f^{r-1}h=0$ 위를 움직인다. 이 움직임을 **영 동역학(zero dynamics)** 이라 한다.

$x_1'=-x_1+x_2$, $x_2'=u$, $y=x_2$ 는 $r=1$ 이고, $y\equiv 0$ 이면 남는 움직임이 $x_1'=-x_1$ 이다. $x_1'=x_1+x_2$ 로 바꾸면 영 동역학은 $x_1'=x_1$ 이 되어 $x_1$ 이 커진다.

# 성질

## 정규형

상대 차수가 $r$ 이면 점 $x_0$ 근방에서 좌표 $\xi_i=L_f^{i-1}h$ ($i=1,\dots,r$) 와 $n-r$ 개의 좌표 $\eta$ 를 골라 계를 다음 꼴로 쓸 수 있다[^1].

$$
\xi_1'=\xi_2,\ \ \dots,\ \ \xi\_{r-1}'=\xi_r,\qquad\xi_r'=L_f^rh+\bigl(L_gL_f^{r-1}h\bigr)u,\qquad\eta'=q(\xi,\eta)
$$

$\eta$ 의 식에는 입력이 나타나지 않게 고를 수 있다. $\eta'=q(0,\eta)$ 가 영 동역학이다.

## 최소 위상과 국소 안정화

영 동역학의 평형점이 국소적으로 점근 안정이면 계를 **최소 위상(minimum phase)** 이라 한다. 최소 위상인 계에서 새 입력을 $v=-k_1\xi_1-\cdots-k_r\xi_r$ 로 두고 계수를 다음 다항식의 근이 모두 왼쪽 반평면에 있게 고르면, 원래 계의 평형점이 국소적으로 점근 안정이다[^1].

$$
s^r+k_rs^{r-1}+\cdots+k_2s+k_1
$$

증명의 요지. $\xi$ 는 지수적으로 $0$ 으로 가고, $\xi=0$ 위에서 $\eta$ 가 안정하므로 두 부분을 이은 계가 국소적으로 안정하다. 정규형의 영 동역학이 불안정하면 출력이 $0$ 으로 가도 $\eta$ 가 커지므로, 영 동역학의 안정성은 빠질 수 없는 조건이다. 정의 절의 둘째 예가 그렇다.

## 상태 선형화의 조건

상대 차수가 $n$ 인 출력을 고를 수 있으면 영 동역학이 없고 상태 전체가 선형계로 바뀐다. 입력이 하나일 때 그런 출력이 존재하는 것은 다음 두 조건과 동치다[^1].

- 벡터장 $g,\thinspace\mathrm{ad}\_fg,\dots,\mathrm{ad}\_f^{n-1}g$ 가 $x_0$ 에서 일차독립이다. 여기서 $\mathrm{ad}\_fg=\lbrack f,g\rbrack$ 는 Lie 괄호다.
- 분포 $\mathrm{span}\lbrace g,\dots,\mathrm{ad}\_f^{n-2}g\rbrace$ 가 대합적(involutive)이다. 곧 그 안의 두 벡터장의 Lie 괄호가 다시 그 안에 든다. 이 조건에서 [Frobenius 적분가능성 정리](frobenius-integrability-theorem.md)로 분포의 적분다양체가 존재하고, 그것을 등위집합으로 갖는 함수가 출력이 된다.

선형계 $f=Ax$, $g=b$ 에서는 $\mathrm{ad}\_f^kg=(-1)^kA^kb$ 이므로 첫 조건이 가제어성의 Kalman 계수 조건이 되고, 둘째 조건은 상수 벡터장이라 자동으로 성립한다. 직관 절의 진자는 $g=(0,1)$, $\mathrm{ad}\_fg=(-1,0)$ 이 일차독립이므로 상태 선형화가 된다.

## 다입력 계

입력과 출력이 $m$ 개씩인 계 $x'=f(x)+\sum\_jg\_j(x)u\_j$, $y\_i=h\_i(x)$ 에서 출력 $y\_i$ 의 상대 차수 $r\_i$ 를 어떤 입력이 처음 나타나는 미분 횟수로 정한다[^1]. 출력마다 다음 식이 나온다.

$$
y\_i^{(r\_i)}=L\_f^{r\_i}h\_i+\sum\_{j=1}^mL\_{g\_j}L\_f^{r\_i-1}h\_i\thinspace u\_j
$$

성분이 $L\_{g\_j}L\_f^{r\_i-1}h\_i$ 인 $m\times m$ 행렬 $\Gamma(x)$ 를 **분리 행렬(decoupling matrix)** 이라 한다. $\Gamma(x\_0)$ 가 가역이면 다음 입력으로 $y\_i^{(r\_i)}=v\_i$ 가 출력마다 따로 성립한다.

$$
u=\Gamma(x)^{-1}\bigl(v-\beta(x)\bigr),\qquad\beta\_i=L\_f^{r\_i}h\_i
$$

새 입력 $v\_i$ 가 출력 $y\_i$ 만 움직이므로 출력마다 적분기 $r\_i$ 개의 선형계가 된다. 남는 영 동역학의 차원은 $n-(r\_1+\dots+r\_m)$ 이다.

예를 들어 $x\_1'=x\_2^2+u\_1$, $x\_2'=x\_1u\_1+u\_2$ 에서 $y\_1=x\_1$, $y\_2=x\_2$ 로 두면 $r\_1=r\_2=1$ 이다. 분리 행렬과 $\beta$ 는 다음과 같다.

$$
\Gamma=\begin{pmatrix}1&0\cr x\_1&1\end{pmatrix},\qquad\beta=\begin{pmatrix}x\_2^2\cr 0\end{pmatrix}
$$

$\det\Gamma=1$ 이므로 $u\_1=v\_1-x\_2^2$, $u\_2=v\_2-x\_1u\_1$ 로 두면 $x\_1'=v\_1$, $x\_2'=v\_2$ 다.

## 한계

비선형 항을 지우려면 모형이 정확해야 한다. 모형의 $\sin\theta$ 가 실제와 다르면 지워지지 않은 차이가 닫힌 계에 남는다. 또 감쇠처럼 안정에 도움이 되는 비선형 항도 함께 지우므로 입력이 필요 이상으로 커질 수 있다.

# 활용

- 로봇 팔. 관성 행렬과 원심력 항을 입력으로 지우는 계산 토크 제어(computed torque control)가 상태 선형화다.
- 궤적 계획. 상대 차수 $n$ 인 출력은 [미분 평탄성](differential-flatness.md)의 평탄 출력이어서, 그 출력의 궤적을 정하면 상태와 입력이 미분으로 나온다.
- 항공기와 헬리콥터. 출력이 둘 이상인 계에서 출력마다 상대 차수를 맞추는 다입력판을 쓴다.
- [역진 설계](backstepping.md). 엄격 되먹임 꼴의 계에서 비선형 항을 모두 지우는 대신 Lyapunov 함수를 줄이는 항만 남겨, 같은 계를 더 작은 입력으로 안정화한다.
- [미끄럼 모드 제어](sliding-mode-control.md). 정규형의 $\xi$ 로 미끄럼 곡면을 정하고, 모형 오차를 부호 입력으로 지운다.

[^1]: A. Isidori, *Nonlinear Control Systems*, 3rd ed., Springer (1995), 4 장과 5 장.

# 연관 문서

## 선수지식

- [가제어성](controllability.md)

## 더 알아보기

- [미분 평탄성](differential-flatness.md)

#optimization #differential_geometry #linear_algebra
