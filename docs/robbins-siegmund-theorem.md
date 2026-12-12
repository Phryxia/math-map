# Robbins–Siegmund 정리

# 개요

**Robbins–Siegmund 정리(Robbins–Siegmund theorem)** 는 한 걸음마다 평균적으로 조금씩 늘 수 있는 음이 아닌 양도, 늘어나는 몫의 합이 유한하면 수렴한다는 정리다. 표본을 하나씩 받아 평균을 고쳐 가는 사람의 오차 제곱은 새 표본의 잡음 때문에 다음 걸음에 평균적으로 늘 수도 있어서, 평균이 줄어드는 양에 쓰는 수렴 정리를 그대로 쓸 수 없다. 이 정리는 늘어나는 몫을 따로 모아 그 합이 유한하면 수렴이 따른다는 것을 보이고, 함께 줄어드는 몫의 합이 유한하다는 것도 준다.

# 직관

평균 $\mu$, 분산 $\sigma^2$ 인 분포에서 표본 $X_1, X_2, \dots$ 를 하나씩 받아 표본평균 $\theta_{t+1}=\theta_t+\frac1t(X_t-\theta_t)$ 로 고쳐 간다. 오차 제곱 $V_t=(\theta_t-\mu)^2$ 이 $0$ 으로 가는지 보려고 다음 걸음의 조건부 기댓값을 계산한다. 갱신식에서 $\mu$ 를 빼면 다음과 같다.

$$\theta_{t+1}-\mu=\Bigl(1-\frac1t\Bigr)(\theta_t-\mu)+\frac1t(X_t-\mu)$$

새 표본의 잡음은 과거와 독립이며 평균이 $0$ 이므로 다음이 나온다.

$$\mathbb E\lbrack V_{t+1}\mid\mathcal F_t\rbrack=\Bigl(1-\frac1t\Bigr)^2V_t+\frac{\sigma^2}{t^2}$$

$V_t=0$ 이면 오른쪽이 $\sigma^2/t^2$ 이어서 다음 걸음에 평균적으로 늘어난다. 그래서 $(V_t)$ 는 supermartingale 이 아니다.

늘어나는 몫 $\sigma^2/t^2$ 을 모두 더해도 $\sigma^2\pi^2/6$ 으로 유한하다. 시각 $t$ 까지 붙은 몫을 빼서 $U_t=V_t-\sum_{k\lt t}\sigma^2/k^2$ 로 두면 $(U_t)$ 는 supermartingale 이고 $-\sigma^2\pi^2/6$ 아래로 내려가지 않으므로 수렴한다. 빼 준 합도 수렴하므로 $V_t$ 가 수렴한다.

극한이 $0$ 인지는 줄어드는 몫에서 나온다. 위 식의 $(1-\frac1t)^2V_t$ 는 $V_t$ 에서 $(\frac2t-\frac1{t^2})V_t$ 를 뺀 것이다. 이 정리는 이렇게 빠지는 몫의 합 $\sum_t(\frac2t-\frac1{t^2})V_t$ 가 유한하다는 것도 준다. $\sum_t 1/t=\infty$ 이므로 $V_t$ 의 극한이 양수이면 이 합이 무한이 되어, 극한은 $0$ 이다.

# 정의

## 거의 supermartingale

여과 $(\mathcal F_n)$ 에 적합한 음이 아닌 확률변수열 $V_n, \beta_n, \xi_n, \zeta_n$ 이 모든 $n$ 에서 다음을 만족하면 $(V_n)$ 을 **거의 supermartingale(almost supermartingale)** 이라 한다[^1].

$$\mathbb E\lbrack V_{n+1}\mid\mathcal F_n\rbrack\le(1+\beta_n)V_n+\xi_n-\zeta_n$$

$\beta_n$ 은 곱으로 늘어나는 몫, $\xi_n$ 은 더해져 늘어나는 몫, $\zeta_n$ 은 줄어드는 몫이다. 직관 절의 표본평균에서는 $\beta_t=0$, $\xi_t=\sigma^2/t^2$, $\zeta_t=(\frac2t-\frac1{t^2})V_t$ 이다. $\beta_n=\xi_n=\zeta_n=0$ 이면 음이 아닌 supermartingale 이다.

## 정리

$(V_n)$ 이 거의 supermartingale 이면, 사건 $\lbrace\sum_n\beta_n\lt\infty,\thickspace\sum_n\xi_n\lt\infty\rbrace$ 위에서 거의 확실하게 다음 둘이 성립한다[^1].

- $V_n$ 은 유한한 극한으로 수렴한다.
- $\sum_n\zeta_n\lt\infty$ 이다.

# 성질

## 증명

$\pi_n=\prod_{k\lt n}(1+\beta_k)$ 로 나누어 곱으로 늘어나는 몫을 없앤다. $V_n'=V_n/\pi_n$, $\xi_n'=\xi_n/\pi_{n+1}$, $\zeta_n'=\zeta_n/\pi_{n+1}$ 로 두면 $\pi_n$ 이 $\mathcal F_{n-1}$ 가측이므로 다음이 성립한다.

$$\mathbb E\lbrack V_{n+1}'\mid\mathcal F_n\rbrack\le V_n'+\xi_n'-\zeta_n'$$

$U_n=V_n'-\sum_{k\lt n}(\xi_k'-\zeta_k')$ 는 supermartingale 이다. 상수 $a\gt 0$ 에 대해 $\tau_a$ 를 $\sum_{k\le n}\xi_k'\gt a$ 가 처음 되는 $n$ 으로 두면, $\xi_n'$ 이 $\mathcal F_n$ 가측이므로 $\tau_a$ 는 정지시간이고 멈춘 과정 $U_{n\wedge\tau_a}$ 는 $-a$ 아래로 내려가지 않는다. [Martingale](martingales.md) 수렴 정리로 이 과정이 수렴하고, $\lbrace\sum\xi_n'\le a\rbrace$ 위에서는 $\tau_a=\infty$ 다.

$a$ 를 자연수 전체로 움직이면 $\lbrace\sum\xi_n'\lt\infty\rbrace$ 위에서 $U_n$ 이 수렴한다. $U_n+\sum_{k\lt n}\xi_k'=V_n'+\sum_{k\lt n}\zeta_k'$ 의 왼쪽이 수렴하므로 오른쪽도 수렴한다. 오른쪽의 두 항은 음이 아니므로 둘 다 유계이고, 단조증가하는 $\sum\zeta_k'$ 가 수렴하므로 $V_n'$ 도 수렴한다. $\sum\beta_n\lt\infty$ 이면 $\pi_n$ 이 양의 유한한 극한으로 수렴하므로 $V_n$ 과 $\sum\zeta_n$ 에 대한 결론이 따른다.

## 확률근사의 수렴

[확률근사](stochastic-approximation.md)의 Robbins–Monro 반복 $\theta_{t+1}=\theta_t+\alpha_tY_t$ 에서 $V_t=\Vert\theta_t-\theta^\ast\Vert^2$ 을 본다. 관측의 크기에 조건 $\mathbb E\lbrack\Vert Y_t\Vert^2\mid\mathcal F_t\rbrack\le K(1+\Vert\theta_t\Vert^2)$ 를 두고 제곱을 전개한 뒤 $\Vert\theta_t\Vert^2\le 2V_t+2\Vert\theta^\ast\Vert^2$ 을 쓰면, $V_t$ 는 다음 몫을 갖는 거의 supermartingale 이다.

$$\beta_t=2K\alpha_t^2,\qquad \xi_t=K\alpha_t^2(1+2\Vert\theta^\ast\Vert^2),\qquad \zeta_t=-2\alpha_t(\theta_t-\theta^\ast)^{\mathsf T}f(\theta_t)$$

조건 $(\theta-\theta^\ast)^{\mathsf T}f(\theta)\lt 0$ 이 $\zeta_t\ge 0$ 을 준다. $\sum\alpha_t^2\lt\infty$ 가 $\sum\beta_t$ 와 $\sum\xi_t$ 를 유한하게 하므로 $V_t$ 가 수렴하고 $\sum_t\zeta_t\lt\infty$ 다. 극한이 양수이고 $f$ 가 연속이면 $\zeta_t/\alpha_t$ 가 어떤 양수 아래로 내려가지 않으므로, $\sum\alpha_t=\infty$ 에서 $\zeta_t$ 의 합이 무한이 되어 극한은 $0$ 이다. 직관 절의 표본평균은 $f(\theta)=\mu-\theta$, $\alpha_t=1/t$ 인 경우다.

# 활용

- [확률적 경사하강법](stochastic-gradient-descent.md). 볼록 손실에서 반복값과 최소점의 거리 제곱이 거의 supermartingale 이고, 보폭 조건 $\sum\alpha_t=\infty$, $\sum\alpha_t^2\lt\infty$ 아래에서 이 정리로 거의 확실한 수렴을 얻는다.
- [Q 학습](q-learning.md). 표의 오차를 최대노름으로 잰 양에 같은 논법을 쓴다. Bellman 작용소의 축약성이 줄어드는 몫 $\zeta_t$ 를 준다.
- [Kiefer–Wolfowitz 절차](kiefer-wolfowitz.md). 차분으로 만든 기울기의 치우침이 $\xi_t$ 에 들어가고, 차분폭 조건이 그 합을 유한하게 한다.

[^1]: H. Robbins, D. Siegmund, A convergence theorem for non negative almost supermartingales and some applications, in: Optimizing Methods in Statistics, J. S. Rustagi (ed.), Academic Press (1971), 233–257.

# 연관 문서

## 선수지식

- [확률근사](stochastic-approximation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #optimization #machine_learning
