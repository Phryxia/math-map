# 확률미분방정식

# 개요

**확률미분방정식(stochastic differential equation, SDE)** 은 매 순간 무작위로 흔들리는 힘을 받는 양이 시간에 따라 어떻게 변하는지 적는 방정식이다. 예로 주가가 평균적으로 일정한 비율로 오르면서 매 순간 무작위로 흔들리면 경로가 어디서도 미분가능하지 않아, 주가를 [상미분방정식](ordinary-differential-equations.md)으로 적을 수 없다. 확률미분방정식은 흔들림을 [Brown 운동](brownian-motion.md)에 대한 적분으로 적어 이 운동을 적분 등식으로 다룬다.

# 직관

$x'(t)=\mu x(t)$ 의 해는 $x_0e^{\mu t}$ 다. 성장률 $\mu$ 가 시각마다 흔들리는 값이면 해는 무엇인가.

성장률을 $\mu+\xi(t)$ 로 놓고 $x^\prime/x=\mu+\xi(t)$ 를 변수분리로 풀면 다음과 같다.

$$
\log x(t)=\log x_0+\mu t+\int_0^t\xi(s)\thinspace ds
$$

흔들림을 시각마다 독립이고 평균 $0$ 인 것으로 잡으면, 이 적분은 독립증분을 갖는 연속 과정이므로 Brown 운동 $B_t$ 다. 그러면 $\xi$ 는 $B$ 의 도함수인데 $B$ 의 경로는 어느 점에서도 미분가능하지 않다. $\xi(t)$ 라는 함수가 없으니 $(\mu+\xi)x$ 라는 식도 없다.

$\xi$ 가 미분으로는 존재하지 않고 적분으로만 존재했으니, 방정식도 미분 대신 적분으로 쓴다. $x'=\mu x$ 를 $x(t)=x_0+\int_0^t\mu x(s)\thinspace ds$ 로 고치고 흔들림 항을 $\int_0^t\sigma x(s)\thinspace dB_s$ 로 적는다. $x(s)$ 가 시각 $s$ 까지의 $B$ 만으로 정해지면, 곧 $B$ 에 적합(adapted)하면 이 적분은 [Itô 적분](ito-integral.md)으로 정해진다.

이 등식을 만족하는 과정 $X$ 를 찾는다. 미분형으로 $dX=\mu X\thinspace dt+\sigma X\thinspace dB$ 다. $\log X$ 에 Itô 공식(Itô formula)을 쓴다. 보통의 연쇄법칙에 이계도함수 항이 더 붙고, $(dB)^2=dt$ 이므로 $(dX)^2=\sigma^2X^2\thinspace dt$ 다.

$$
\begin{aligned}
d\log X&=\frac{dX}{X}-\frac{(dX)^2}{2X^2}\cr
&=\mu\thinspace dt+\sigma\thinspace dB-\frac{\sigma^2}{2}\thinspace dt
\end{aligned}
$$

양변을 $0$ 부터 $t$ 까지 적분하고 지수를 취하면 해가 나온다.

$$
X_t=x_0\exp\Big(\big(\mu-\tfrac{\sigma^2}{2}\big)t+\sigma B_t\Big)
$$

$\sigma=0$ 이면 $x_0e^{\mu t}$ 로 돌아간다. $-\sigma^2/2$ 는 $(dB)^2=dt$ 에서 나온 Itô 보정(Itô correction)이고, 고전적 변수분리로 풀면 나오지 않는다. 예를 들어 연 성장률 $\mu=0.1$, 흔들림 $\sigma=0.2$ 이면 $\log X_t$ 는 해마다 평균 $0.1-0.02=0.08$ 씩 는다. 경로의 전형적인 성장률은 $8$ 퍼센트이고, 기댓값의 성장률 $10$ 퍼센트보다 낮다.

# 정의

## 적분형

계수 $a,b:\lbrack 0,T\rbrack\times\mathbb R\to\mathbb R$ 와 Brown 운동 $B$ 의 여과(filtration) $(\mathcal F_t)$ 가 주어졌을 때, SDE 의 **해(solution)** 는 다음을 만족하는 연속 adapted 과정 $X$ 다.

$$
X_t=X_0+\int_0^ta(s,X_s)\thinspace ds+\int_0^tb(s,X_s)\thinspace dB_s\qquad(0\le t\le T)
$$

$a$ 를 **표류계수(drift coefficient)**, $b$ 를 **확산계수(diffusion coefficient)** 라 한다. 미분형 $dX_t=a(t,X_t)\thinspace dt+b(t,X_t)\thinspace dB_t$ 는 이 등식의 약칭이다. 직관 절의 성장 모형은 $a(t,x)=\mu x$, $b(t,x)=\sigma x$ 인 SDE $dX=\mu X\thinspace dt+\sigma X\thinspace dB$ 이고, 위에서 구한 $X_t$ 가 그 해다.

## 강한 해와 약한 해

**강한 해(strong solution)** 는 확률공간과 Brown 운동 $B$ 가 먼저 주어진 상태에서 $(\mathcal F_t)$ 에 적합하고 위 등식을 만족하는 $X$ 다. 직관 절의 $X_t=x_0\exp((\mu-\sigma^2/2)t+\sigma B_t)$ 는 주어진 $B$ 의 함수로 적히므로 강한 해다.

**약한 해(weak solution)** 는 확률공간, Brown 운동 $\tilde B$, 과정 $\tilde X$ 를 함께 구성해 등식을 만족시킨 것이다. $dX=\mathrm{sgn}(X)\thinspace dB$ 에서는 $\tilde X$ 를 먼저 Brown 운동으로 잡고 $\tilde B_t=\int_0^t\mathrm{sgn}(\tilde X_s)\thinspace d\tilde X_s$ 로 두면 $\tilde B$ 가 Brown 운동이고 $d\tilde X=\mathrm{sgn}(\tilde X)\thinspace d\tilde B$ 다. $\tilde B$ 가 Brown 운동인 것은 연속 마팅게일이고 $\mathrm{sgn}^2=1$ 이어서 이차 변동이 $t$ 이기 때문이다(Lévy 판정법). 두 번째 식은 $\mathrm{sgn}^2=1$ 이므로 $\mathrm{sgn}(\tilde X)\thinspace d\tilde B=\mathrm{sgn}(\tilde X)^2\thinspace d\tilde X=d\tilde X$ 에서 나온다.

## 생성작용소

시간에 무관한 계수 $a(x),b(x)$ 의 SDE 에 대해 2차 미분작용소

$$
(Lf)(x)=a(x)f'(x)+\tfrac12b(x)^2f''(x)
$$

를 해의 **생성작용소(generator)** 라 한다. 직관 절의 성장 모형에서는 $(Lf)(x)=\mu xf'(x)+\tfrac12\sigma^2x^2f''(x)$ 이고, $f(x)=x$ 이면 $(Lf)(x)=\mu x$, $f(x)=x^2$ 이면 $(Lf)(x)=(2\mu+\sigma^2)x^2$ 이다.

# 성질

## 존재와 유일성

$a$ 와 $b$ 가 $x$ 에 대해 Lipschitz 이고

$$
\vert a(t,x)\vert+\vert b(t,x)\vert\le C(1+\vert x\vert)
$$

를 만족하며 $\mathbb E\lbrack X_0^2\rbrack\lt\infty$ 이면 강한 해가 존재하고 경로마다 유일하다.

증명은 [축약사상 고정점 정리](banach-fixed-point.md)의 Picard 반복(Picard iteration)이다. 이전 근사 $X^{(n)}$ 을 계수에 넣어 적분한 것을 다음 근사로 정의한다.

$$
\begin{aligned}
X_t^{(n+1)}=X_0&+\int_0^ta\bigl(s,X_s^{(n)}\bigr)\thinspace ds\cr
&+\int_0^tb\bigl(s,X_s^{(n)}\bigr)\thinspace dB_s
\end{aligned}
$$

이웃한 두 근사의 차이를 시각 $t$ 까지의 최대 제곱 거리의 평균으로 잰다.

$$
\Delta_n(t)=\mathbb E\Bigl\lbrack\sup_{s\le t}\bigl\vert X_s^{(n+1)}-X_s^{(n)}\bigr\vert^2\Bigr\rbrack
$$

확률적분 항의 최댓값은 Doob 최대부등식(Doob's maximal inequality)으로 끝점의 값으로 바꾸고, 그 제곱 평균은 Itô 등거리(Itô isometry)로 보통 적분으로 바꾼다. Lipschitz 상수 $K$ 가 계수의 차를 근사의 차로 누르므로, 상수 $C$ 에 대해 다음 부등식이 나온다.

$$
\Delta_n(t)\le C\int_0^t\Delta_{n-1}(s)\thinspace ds
$$

이것을 되풀이하면 $\Delta_n(t)\le\Delta_0(T)(Ct)^n/n!$ 이고, 합이 유한하므로 근사가 수렴한다. 같은 꼴의 부등식에 [Grönwall 부등식](gronwall-inequality.md)을 쓰면 두 해의 차가 $0$ 이어서 유일성도 나온다. 선형 증가 조건(linear growth condition)은 해가 유한 시간에 발산하지 않게 한다.

Lipschitz 조건이 깨지면 유일성도 깨진다. $dX=3X^{2/3}\thinspace dt$ 는 $X_0=0$ 에서 $X_t=0$ 과 $X_t=t^3$ 을 모두 해로 갖는다. 확산계수가 있으면 더 약한 조건으로도 유일성이 나와, $b$ 가 균등타원형(uniformly elliptic)이고 유계일 때는 $a,b$ 가 유계 가측이기만 하면 약한 해가 유일하다[^2].

## 강한 해와 약한 해의 관계

강한 해는 약한 해다. 역은 성립하지 않는다. 정의 절의 $dX=\mathrm{sgn}(X)\thinspace dB$ 는 약한 해를 갖고 강한 해를 갖지 않는다[^1]. 이 방정식을 Tanaka 방정식(Tanaka's equation)이라 한다.

## 기댓값의 시간 변화

Itô 공식을 $f(X_t)$ 에 적용하면 다음이 나온다.

$$
df(X_t)=(Lf)(X_t)\thinspace dt+b(X_t)f'(X_t)\thinspace dB_t
$$

둘째 항의 기댓값이 $0$ 이므로 다음이 성립한다.

$$
\frac{d}{dt}\mathbb E\lbrack f(X_t)\rbrack=\mathbb E\lbrack (Lf)(X_t)\rbrack
$$

성장 모형에 $f(x)=x$ 를 넣으면 $\frac{d}{dt}\mathbb EX_t=\mu\thinspace\mathbb EX_t$ 이므로 $\mathbb EX_t=x_0e^{\mu t}$ 다. 흔들림이 있어도 기댓값은 흔들림 없는 해와 같다.

## Markov 성질

계수가 시간에 무관하면 해는 강 Markov 과정(strong Markov process)이고 추이반군(transition semigroup) $P_tf(x)=\mathbb E^x\lbrack f(X_t)\rbrack$ 의 생성작용소가 $L$ 이다. 적분 등식을 시각 $t$ 부터 다시 쓰면 $t$ 이후의 증분만 남으므로, $t$ 이후의 거동은 $X_t$ 의 값만으로 정해진다.

$u(t,x)=\mathbb E^x\lbrack f(X_t)\rbrack$ 은 후진방정식(backward equation) $\partial_tu=Lu$ 를 만족한다. 이 대응이 [Feynman–Kac 공식](feynman-kac.md)으로 확장되어 퍼텐셜 항과 원천 항까지 포함한다.

## Fokker–Planck 방정식

$X_t$ 의 밀도 $p(t,x)$ 는 $L$ 의 수반작용소(adjoint operator)가 주는 전진방정식(forward equation), 곧 [Fokker–Planck 방정식](fokker-planck.md)을 만족한다.

$$
\partial_tp=-\partial_x\big(a(x)p\big)+\tfrac12\partial_x^2\big(b(x)^2p\big)
$$

좌변의 $p$ 는 결정론적 함수이므로, 경로의 무작위성을 포기하면 SDE 하나가 편미분방정식 하나로 바뀐다. $\partial_tp=0$ 인 해가 정상분포(stationary distribution)다. $a=-V'$ 이고 $b$ 가 상수 $\sqrt{2\varepsilon}$ 이면, 우변이 $\partial_x(V^\prime p+\varepsilon\partial_xp)$ 이므로 괄호가 $0$ 인 $p$ 가 정상분포다.

$$
V^\prime p+\varepsilon\thinspace\partial_xp=0
\quad\Longrightarrow\quad
p\propto e^{-V(x)/\varepsilon}
$$

## 대표적인 해

| SDE | 해 또는 정상분포 |
|---|---|
| $dX=\mu\thinspace dt+\sigma\thinspace dB$ | $X_0+\mu t+\sigma B_t$ |
| $dS=\mu S\thinspace dt+\sigma S\thinspace dB$ | $S_0\exp((\mu-\sigma^2/2)t+\sigma B_t)$ |
| $dX=-\theta X\thinspace dt+\sigma\thinspace dB$ | [Ornstein–Uhlenbeck 과정](ornstein-uhlenbeck-process.md), 정상분포 $N\bigl(0,\sigma^2/(2\theta)\bigr)$ |
| $dX=-V'(X)\thinspace dt+\sqrt{2\varepsilon}\thinspace dB$ | 정상분포 $\propto e^{-V/\varepsilon}$ |

넷째 줄이 [Langevin 방정식](langevin-dynamics.md)(Langevin equation)이다. $\varepsilon\to 0$ 에서 정상분포가 $V$ 의 최솟값에 집중한다.

## Euler–Maruyama 이산화

Euler–Maruyama 법(Euler–Maruyama method)은 보폭 $h=T/N$, $t_k=kh$ 에 대해 적분 등식의 각 항을 왼쪽 끝점으로 근사한다. 한 걸음의 갱신은 다음과 같다. 증분 $B_{t_{k+1}}-B_{t_k}$ 는 분산이 $h$ 인 독립 Gauss 난수이므로 코드에서 $\sqrt h$ 에 표준정규 난수를 곱해 만든다.

$$
\begin{aligned}
\hat X_{k+1}=\hat X_k&+a(t_k,\hat X_k)\thinspace h\cr
&+b(t_k,\hat X_k)\bigl(B_{t_{k+1}}-B_{t_k}\bigr)
\end{aligned}
$$

```javascript
function eulerMaruyama(a, b, x0, h, N, gauss) {
  let x = x0
  const path = [x]
  for (let k = 0; k < N; k++) {
    const dW = Math.sqrt(h) * gauss()
    x = x + a(k * h, x) * h + b(k * h, x) * dW
    path.push(x)
  }
  return path
}
```

Lipschitz 조건에서 강수렴 차수(strong order)는 $1/2$ 이고 약수렴 차수(weak order)는 $1$ 이다. 강수렴은 경로 하나하나의 오차를, 약수렴은 기댓값의 오차를 잰다.

$$
\begin{aligned}
\big(\mathbb E\lbrack\vert X_T-\hat X_N\vert^2\rbrack\big)^{1/2}&\le Ch^{1/2}\cr
\big\vert\mathbb E\lbrack f(X_T)\rbrack-\mathbb E\lbrack f(\hat X_N)\rbrack\big\vert&\le Ch
\end{aligned}
$$

보폭을 $100$ 분의 $1$ 로 줄이면 경로 오차는 $10$ 분의 $1$, 기댓값 오차는 $100$ 분의 $1$ 로 준다. 확률적분의 Taylor 전개에 $\int\int dB\thinspace dB$ 항이 남으므로 강수렴 차수가 결정론적 Euler 법의 $1$ 보다 낮다. 이 항을 명시적으로 넣은 Milstein 법(Milstein method)은 강수렴 차수가 $1$ 이다.

# 활용

## 금융

[Black–Scholes 방정식](black-scholes-equation.md)은 [기하 Brown 운동](geometric-brownian-motion.md) SDE 에 Itô 공식을 적용한 결과다. 위험중립측도(risk-neutral measure)로 옮기는 과정이 [Girsanov 정리](girsanov.md)의 표류항 변경이고, 옮긴 뒤의 가격이 Feynman–Kac 공식의 기댓값 표현이다. [미국형 옵션](american-options.md)은 종료 시각을 고르는 문제이므로 [최적 정지](optimal-stopping.md)의 자유경계 문제가 된다.

## 통계물리

Langevin 방정식은 퍼텐셜 $V$ 안의 입자에 열잡음을 더한 SDE 다. Fokker–Planck 방정식의 정상분포가 Gibbs 측도(Gibbs measure) $e^{-V/\varepsilon}$ 이므로, 이 SDE 를 이산화해 돌리면 Gibbs 측도의 표본이 나온다. [Wasserstein 기울기 흐름](wasserstein-gradient-flow.md)은 이 수렴을 자유에너지의 하강으로 다시 쓴다.

## 필터링

관측 $dY_t=h(X_t)\thinspace dt+dW_t$ 에서 숨은 상태 $X$ 를 추정하는 문제는 조건부 분포가 만족하는 SDE 로 표현된다. $a$ 와 $h$ 가 선형이고 잡음이 Gauss 이면 조건부 분포가 Gauss 로 유지되어 평균과 [공분산](covariance.md)의 유한차원 방정식으로 닫히고, 그 이산시간 판이 [Kalman 필터](kalman-filter.md)다.

## 생성모형

[확산모형](diffusion-models.md)은 자료에 잡음을 더하는 전진 SDE 와 그 시간역전 SDE 를 쓴다. 역전 SDE 의 표류항에 밀도의 로그기울기가 들어가고, 이것을 신경망으로 근사한 뒤 Euler–Maruyama 로 적분해 표본을 만든다.

[^1]: Karatzas, I., Shreve, S. E. *Brownian Motion and Stochastic Calculus*, 2nd ed., Springer, 1991, 5.3절.
[^2]: Stroock, D. W., Varadhan, S. R. S. *Multidimensional Diffusion Processes*, Springer, 1979, 7장.

# 연관 문서

## 선수지식

- [상미분방정식](ordinary-differential-equations.md)
- [Itô 적분](ito-integral.md)

## 더 알아보기

### 해의 분포와 편미분방정식

- [Feynman–Kac 공식](feynman-kac.md)
- [Fokker–Planck 방정식](fokker-planck.md)
- [Doob h 변환](doob-h-transform.md)
- [후방 확률미분방정식](backward-sdes.md)

### 닫힌 꼴로 풀리는 과정

- [Ornstein–Uhlenbeck 과정](ornstein-uhlenbeck-process.md)
- [기하 Brown 운동](geometric-brownian-motion.md)
- [Bessel 과정](bessel-processes.md)

### 응용과 점근

- [확산모형](diffusion-models.md)
- [Freidlin–Wentzell 이론](freidlin-wentzell.md)
- [Wright–Fisher 확산](wright-fisher-diffusion.md)
- [Kalman–Bucy 필터](kalman-bucy-filter.md)

### 경로별 풀이

- [거친 경로](rough-paths.md)

#probability #analysis #machine_learning
