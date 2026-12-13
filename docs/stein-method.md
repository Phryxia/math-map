# Stein 방법

# 개요

**Stein 방법(Stein's method)** 은 [확률변수](random-variables.md)의 분포가 정규분포에 얼마나 가까운지를 수치로 위에서 누르는 방법이다. 동전 $100$ 개의 앞뒤에 $\pm 1$ 을 주고 더해 $10$ 으로 나눈 $W$ 는 [중심극한정리](central-limit-theorem.md)에 따라 정규분포에 가깝지만, 그 정리는 얼마나 가까운지를 주지 않는다. Stein 방법은 표준정규분포를 따르는 $Z$ 만이 모든 $f$ 에 대해 $\mathbb E\lbrack f'(Z)-Zf(Z)\rbrack=0$ 을 만족한다는 것을 쓰고, $W$ 가 이 항등식을 얼마나 어기는지 계산해 거리의 상한을 얻는다.

# 직관

동전 $n$ 개를 던져 앞면에 $+1$, 뒷면에 $-1$ 을 주고 $W=(\xi_1+\cdots+\xi_n)/\sqrt n$ 이라 한다. 중심극한정리는 $W$ 가 $Z\sim N(0,1)$ 로 분포수렴한다고 하지만, $n=100$ 에서 얼마나 가까운지는 말하지 않는다. [특성함수](characteristic-functions.md)(characteristic function)를 쓰면 가까움이 [Fourier 변환](fourier-transform.md) 쪽에서 나오고, 분포 쪽으로 옮기는 데 다시 계산이 필요하다.

[정규분포](normal-distribution.md)의 밀도 $\varphi$ 는 $\varphi^\prime(z)=-z\varphi(z)$ 를 만족한다. 부분적분하면 매끄러운 $f$ 마다 다음이 성립한다.

$$
\begin{aligned}
\mathbb E\lbrack Zf(Z)\rbrack
&=\int f(z)\thinspace z\varphi(z)\thinspace dz\cr
&=-\int f(z)\varphi^\prime(z)\thinspace dz\cr
&=\int f^\prime(z)\varphi(z)\thinspace dz=\mathbb E\lbrack f^\prime(Z)\rbrack
\end{aligned}
$$

$W$ 에서는 두 기댓값이 얼마나 다른지 계산한다. $\xi_i$ 하나를 뺀 합 $W^{(i)}=W-\xi_i/\sqrt n$ 은 $\xi_i$ 와 독립이고 $\mathbb E\xi_i=0$ 이므로 $\mathbb E\lbrack\xi_if(W^{(i)})\rbrack=0$ 이다. 이 $0$ 을 빼 넣으면 다음과 같다.

$$
\begin{aligned}
\mathbb E\lbrack Wf(W)\rbrack
&=\frac{1}{\sqrt n}\sum_{i=1}^n\mathbb E\lbrack\xi_if(W)\rbrack\cr
&=\frac{1}{\sqrt n}\sum_{i=1}^n\mathbb E\bigl\lbrack\xi_i\bigl(f(W)-f(W^{(i)})\bigr)\bigr\rbrack
\end{aligned}
$$

$W$ 와 $W^{(i)}$ 는 $\xi_i/\sqrt n$ 만큼 다르므로, 괄호를 Taylor 전개하면 일차항과 나머지 $R_i$ 로 나뉜다. 여기서 $\Vert f^{\prime\prime}\Vert_\infty$ 는 $\vert f^{\prime\prime}\vert$ 의 상한이다.

$$
\begin{aligned}
f(W)-f(W^{(i)})&=\frac{\xi_i}{\sqrt n}f^\prime(W^{(i)})+R_i\cr
\vert R_i\vert&\le\frac{\Vert f^{\prime\prime}\Vert_\infty}{2n}
\end{aligned}
$$

$\xi_i^2=1$ 이므로 일차항의 합은 $\tfrac1n\sum_i\mathbb E f^\prime(W^{(i)})$ 다. 이것은 $f^\prime$ 의 값 $n$ 개를 평균한 것이고, 각각이 $\mathbb E f^\prime(W)$ 와 $\Vert f^{\prime\prime}\Vert_\infty/\sqrt n$ 이하로 다르다. 나머지 $R_i$ 들은 $\sqrt n$ 으로 나눠 $n$ 개를 더하므로 합이 $\Vert f^{\prime\prime}\Vert_\infty/(2\sqrt n)$ 이하다. 두 몫을 더하면 다음을 얻는다.

$$
\bigl\vert\mathbb E\lbrack f^\prime(W)-Wf(W)\rbrack\bigr\vert\le\frac{3\Vert f^{\prime\prime}\Vert_\infty}{2\sqrt n}
$$

$W$ 는 정규분포의 항등식을 $1/\sqrt n$ 규모로만 어긴다. 남은 일은 이 어긋남으로 분포의 거리를 누르는 것이다.

# 정의

## Stein 작용소

작용소 $(\mathcal Af)(w)=f^\prime(w)-wf(w)$ 를 정규분포의 **Stein 작용소(Stein operator)** 라 한다. Stein 이 1972 년에 도입했다[^1]. 직관 절의 계산은 $\mathbb E(\mathcal Af)(W)$ 의 크기를 잰 것이다.

$f(w)=w^3$ 이면 $(\mathcal Af)(w)=3w^2-w^4$ 이다. $Z$ 에서는 $\mathbb EZ^2=1$, $\mathbb EZ^4=3$ 이므로 기댓값이 $0$ 이다. 동전 합 $W$ 에서는 $\mathbb EW^2=1$, $\mathbb EW^4=3-2/n$ 이므로 기댓값이 $2/n$ 이고, $n=100$ 이면 $0.02$ 다.

## Stein 방정식

함수 $h$ 에 대해 다음 미분방정식이 **Stein 방정식(Stein equation)** 이다.

$$
f^\prime(w)-wf(w)=h(w)-\mathbb Eh(Z)
$$

$h$ 가 Lipschitz 이면 유계인 해는 하나이고 다음과 같다. 왼쪽 변에 $e^{-w^2/2}$ 를 곱하면 $\bigl(e^{-w^2/2}f(w)\bigr)^\prime$ 이 되므로, 양변을 적분해 얻는 식이다.

$$
\begin{aligned}
f_h(w)&=e^{w^2/2}\int_{-\infty}^{w}k(x)\thinspace e^{-x^2/2}\thinspace dx\cr
k(x)&=h(x)-\mathbb Eh(Z)
\end{aligned}
$$

$w$ 에 $W$ 를 넣고 기댓값을 취하면 다음과 같다. 분포의 차가 직관 절에서 계산한 양으로 바뀐다.

$$
\mathbb Eh(W)-\mathbb Eh(Z)=\mathbb E\lbrack f_h^\prime(W)-Wf_h(W)\rbrack
$$

$h(w)=w$ 이면 $\mathbb Eh(Z)=0$ 이고 $f_h=-1$ 이며, 양변이 $\mathbb EW$ 로 같다.

## Wasserstein 거리

$1$-Lipschitz 함수 전체를 $\mathcal H$ 라 할 때 다음을 **Wasserstein 거리(Wasserstein distance)** 라 한다.

$$
d_{\mathrm W}(W,Z)=\sup_{h\in\mathcal H}\bigl\vert\mathbb Eh(W)-\mathbb Eh(Z)\bigr\vert
$$

$n=1$ 이면 $W=\pm 1$ 이다. $h(w)=\vert w\vert$ 는 $1$-Lipschitz 이고 $\mathbb E\vert W\vert=1$, $\mathbb E\vert Z\vert=\sqrt{2/\pi}\approx 0.80$ 이므로 거리가 $0.20$ 이상이다.

# 성질

## Stein 특징화

실확률변수 $W$ 가 $N(0,1)$ 을 따르는 것과, 도함수가 유계인 모든 $C^1$ 함수 $f$ 에서 $\mathbb E(\mathcal Af)(W)=0$ 인 것이 동치다. 이것이 Stein 보조정리(Stein's lemma)다.

한 방향은 직관 절의 [부분적분](integration-by-parts.md)이다. 다른 방향은 유계인 Lipschitz 함수 $h$ 마다 Stein 방정식의 해 $f_h$ 를 넣으면 $\mathbb Eh(W)=\mathbb Eh(Z)$ 가 나오고, 이런 $h$ 전체에서 기댓값이 같은 두 분포는 같다.

## 해의 유계성

$h$ 가 Lipschitz 이면 Stein 방정식의 해가 다음을 만족한다[^2].

$$
\begin{aligned}
\Vert f_h\Vert_\infty&\le 2\Vert h^\prime\Vert_\infty\cr
\Vert f_h^\prime\Vert_\infty&\le\sqrt{2/\pi}\thinspace\Vert h^\prime\Vert_\infty\cr
\Vert f_h^{\prime\prime}\Vert_\infty&\le 2\Vert h^\prime\Vert_\infty
\end{aligned}
$$

해와 그 도함수는 $h$ 의 기울기의 상수배를 넘지 않는다. 증명은 위 적분 표현을 직접 추정하는 것이다. 적분 표현의 앞에 붙은 $e^{w^2/2}$ 는 $w$ 가 커지면 빠르게 커지지만, 정규밀도의 꼬리가 그만큼 빨리 줄어 상쇄한다. $w\gt 0$ 에서는 다음 부등식이 그 상쇄를 정량으로 준다.

$$
\int_w^\infty e^{-x^2/2}\thinspace dx\le\frac{e^{-w^2/2}}{w}
$$

## 독립합의 수렴 속도

$\xi_1,\dots,\xi_n$ 이 독립이고 평균 $0$, 분산 $1$, 3 차 절대적률이 $\rho$ 이하이면, $W=\sum_i\xi_i/\sqrt n$ 과 $n$ 에 무관한 절대상수 $C$ 에 대해 다음이 성립한다[^2].

$$
d_{\mathrm W}(W,Z)\le\frac{C\rho}{\sqrt n}
$$

증명의 요지는 직관 절의 계산에 해의 유계성을 넣는 것이다. $h$ 가 $1$-Lipschitz 이면 $\Vert f_h^{\prime\prime}\Vert_\infty\le 2$ 이므로, 직관 절의 마지막 부등식에서 동전 합의 거리가 $3/\sqrt n$ 이하로 나온다. $n=100$ 이면 $0.3$ 이하다. 이 분포의 실제 거리를 누적분포함수의 차의 적분으로 계산하면 약 $0.05$ 이므로, 상수는 넉넉하지만 $1/\sqrt n$ 이라는 차수가 맞다. 누적분포함수의 차로 재는 Kolmogorov 거리(Kolmogorov distance)에서는 $h$ 가 지시함수라 매끄럽지 않으므로 더 섬세한 계산이 필요하고, 그 결과가 Berry–Esseen 부등식(Berry–Esseen inequality)과 같은 차수다.

## 교환가능한 쌍

순서를 바꿔도 결합분포가 같은 확률변수 쌍 $(W,W^\prime)$ 를 **교환가능한 쌍(exchangeable pair)** 이라 한다. $\mathbb EW^2=1$ 이고 어떤 $0\lt\lambda\lt 1$ 에 대해 $\mathbb E\lbrack W^\prime-W\mid W\rbrack=-\lambda W$ 이면, 다음 꼴의 상한이 성립한다.

$$
\begin{aligned}
d_{\mathrm W}(W,Z)
&\le\sqrt{\frac2\pi}\thinspace\mathbb E\Bigl\vert 1-\frac{1}{2\lambda}\mathbb E\lbrack(W^\prime-W)^2\mid W\rbrack\Bigr\vert\cr
&\quad+\frac{1}{3\lambda}\mathbb E\vert W^\prime-W\vert^3
\end{aligned}
$$

첫 항은 한 걸음의 제곱 크기가 $W$ 에 따라 얼마나 흔들리는지를 재고, 둘째 항은 한 걸음이 얼마나 큰지를 잰다. 둘 다 작으면 $W$ 는 정규분포에 가깝다.

동전 합에서는 무작위로 고른 $\xi_i$ 하나를 새로 던진 값으로 바꾼 것이 $W^\prime$ 이다. $\xi_i$ 를 고를 확률이 $1/n$ 이고, 바꾸면 평균이 $0$ 이 되어 $W$ 에서 평균 $\xi_i/\sqrt n$ 이 빠진다. $i$ 에 대해 평균하면 $\mathbb E\lbrack W^\prime-W\mid W\rbrack=-W/n$ 이므로 $\lambda=1/n$ 이다. 독립이 없는 합에서도 $W$ 를 조금 바꾼 $W^\prime$ 을 만들어 이 상한을 쓴다. 무작위 순열의 고정점 수나 그래프의 부분그래프 수처럼 항들이 서로 의존하는 합이 그 예다.

# 활용

- Poisson 근사. [Poisson 분포](poisson-distribution.md)의 Stein 작용소는 $(\mathcal Af)(k)=\lambda f(k+1)-kf(k)$ 다. 같은 절차로 약하게 의존하는 지시함수 합의 분포와 Poisson 분포의 [전변동거리](total-variation-distance.md)를 위에서 누르는 것이 Chen–Stein 방법(Chen–Stein method)이다.
- 무작위 그래프. [Erdős–Rényi 랜덤 그래프](erdos-renyi-graphs.md)에서 삼각형의 개수가 정규분포나 Poisson 분포에 가까운 정도를 Stein 방법으로 정량화한다.
- [Malliavin 미적분](malliavin-calculus.md). Nourdin 과 Peccati 는 Gauss 공간의 다중 적분에서 Stein 방정식을 Malliavin 미분(Malliavin derivative)과 결합해, 4 차 적률이 $3$ 으로 가는 것만으로 정규 수렴이 따라오는 [4차 적률 정리](fourth-moment-theorem.md)에 거리 상한을 붙였다[^3].

[^1]: C. Stein, *A bound for the error in the normal approximation to the distribution of a sum of dependent random variables*, Proc. Sixth Berkeley Symp. Math. Statist. Prob. 2 (1972), 583–602.
[^2]: L. H. Y. Chen, L. Goldstein, Q.-M. Shao, *Normal Approximation by Stein's Method*, Springer (2011), Ch. 2–3.
[^3]: I. Nourdin, G. Peccati, *Stein's method on Wiener chaos*, Probab. Theory Related Fields 145 (2009), 75–118.

# 연관 문서

## 선수지식

- [중심극한정리](central-limit-theorem.md)
- [정규분포](normal-distribution.md)

## 더 알아보기

- [4차 적률 정리](fourth-moment-theorem.md)

#probability #statistics #analysis
