# 전변동거리

# 개요

**전변동거리(total variation distance)** 는 두 확률분포가 같은 사건에 주는 확률이 가장 크게 다른 정도다. 공정한 동전과 앞면 확률이 $0.6$ 인 동전에서 앞면이라는 사건의 확률 차는 $0.1$ 이고, 이 두 분포 사이에서는 어느 사건을 골라도 차가 $0.1$ 을 넘지 않으므로 전변동거리가 $0.1$ 이다. 전변동거리 $d$ 는 표본 하나를 보고 어느 분포에서 나왔는지 맞히는 최선의 확률 $(1+d)/2$ 를 정하므로, 두 분포가 서로 얼마나 가까운지를 재는 데 쓴다.

# 직관

앞면 확률이 $1/2$ 인 동전과 $0.6$ 인 동전이 있다. 둘 중 하나를 같은 확률로 받아 한 번 던지고, 그 결과만 보고 어느 동전인지 맞히려 한다. 성공 확률을 가장 높이려면 두 동전이 주는 확률의 차가 가장 큰 사건을 찾아야 한다.

사건이 넷뿐이다. 공집합과 전체에서는 차가 $0$ 이고, 앞면에서는 $0.1$, 뒷면에서는 $0.1$ 이다. 앞면이 나오면 $0.6$ 동전이라고 답하는 규칙을 쓰면, 받은 동전이 $0.6$ 동전일 때 앞면이 나와야 맞고 공정한 동전일 때 뒷면이 나와야 맞는다.

$$
\begin{aligned}
\Pr\lbrack\text{성공}\rbrack
&=\tfrac12\times0.6+\tfrac12\times0.5\cr
&=0.5+\tfrac12\times0.1\cr
&=0.55
\end{aligned}
$$

둘째 줄의 $0.1$ 이 앞면이라는 사건에서 두 확률의 차다. 일반적으로 두 확률질량함수 $p$, $q$ 에서 차가 가장 큰 사건은 $p$ 가 $q$ 보다 큰 자리를 모두 모은 것이다.

$$
\begin{aligned}
A^\ast&=\lbrace x:\ p(x)\gt q(x)\rbrace\cr
\mu(A^\ast)-\nu(A^\ast)&=\sum_{p\gt q}\big(p(x)-q(x)\big)
\end{aligned}
$$

두 함수의 합이 각각 $1$ 이므로 $p\gt q$ 인 자리의 초과분과 $p\lt q$ 인 자리의 부족분이 같다.

$$
\begin{aligned}
0&=\sum_x\big(p(x)-q(x)\big)\cr
&=\sum_{p\gt q}\big(p(x)-q(x)\big)-\sum_{p\lt q}\big(q(x)-p(x)\big)
\end{aligned}
$$

$\sum_x\vert p(x)-q(x)\vert$ 는 두 합을 더한 것이므로, 위 값이 $\frac12\sum_x\vert p(x)-q(x)\vert$ 다. 동전 예에서 $\frac12(0.1+0.1)=0.1$ 이다.

같은 양을 다른 방향에서 재려면 두 분포를 한 확률공간에 올려 가능한 한 같게 만든다. 각 자리 $x$ 에서 $\min(p(x),q(x))$ 만큼은 두 변수가 함께 $x$ 를 갖게 할 수 있고, 남는 부분만 다르게 된다. 그래서 다를 확률의 최솟값은 $1-\sum_x\min(p(x),q(x))$ 다. $\min(p,q)=\frac12(p+q-\vert p-q\vert)$ 이므로 이 값도 $\frac12\sum\vert p-q\vert$ 와 같다. 동전 예에서는 앞면에서 $0.5$, 뒷면에서 $0.4$ 를 맞출 수 있어 $1-0.9=0.1$ 이다.

# 정의

## 전변동거리

$(X,\mathcal B)$ 위의 확률측도 $\mu,\nu$ 에 대해

$$
d_{\mathrm{TV}}(\mu,\nu)=\sup_{A\in\mathcal B}\vert\mu(A)-\nu(A)\vert
$$

를 **전변동거리(total variation distance)** 라 한다. 직관 절의 두 동전에서 $\mu$ 는 앞면에 $1/2$, $\nu$ 는 앞면에 $0.6$ 을 주고 $d_{\mathrm{TV}}(\mu,\nu)=0.1$ 이다. 같은 측도끼리는 $0$ 이고, 겹치지 않는 집합에 실린 두 측도, 예를 들어 한 점 $0$ 과 한 점 $1$ 에 실린 두 측도 사이는 $1$ 이다.

공통 지배측도 $\lambda$ 를 잡고 [Radon–Nikodym 도함수](radon-nikodym.md) $p=d\mu/d\lambda$, $q=d\nu/d\lambda$ 를 쓰면 다음이 성립한다.

$$
d_{\mathrm{TV}}(\mu,\nu)=\frac12\int_X\vert p-q\vert\thinspace d\lambda
$$

직관 절의 합을 $\lambda$ 에 대한 적분으로 바꾼 것이다. $\lambda=\mu+\nu$ 로 잡으면 언제나 지배측도가 된다.

## 결합

$X\times X$ 위의 확률측도 $\pi$ 의 두 주변분포가 각각 $\mu,\nu$ 이면 $\pi$ 를 $\mu$ 와 $\nu$ 의 **결합**이라 한다. $(X,Y)$ 가 $\pi$ 를 따르면 $X$ 는 $\mu$, $Y$ 는 $\nu$ 를 따른다. 결합은 [최적 수송](optimal-transport.md)의 수송계획과 같은 대상이다.

# 성질

## 세 표현의 동치

다음 세 값이 같고, 오른쪽의 최솟값은 결합 $\pi$ 전체에서 달성된다.

$$
\begin{aligned}
d_{\mathrm{TV}}(\mu,\nu)
&=\frac12\Vert p-q\Vert_1\cr
&=\min_\pi\thinspace\Pr\lbrack X\ne Y\rbrack
\end{aligned}
$$

첫 등식은 직관 절의 계산이고 상한이 $A^\ast$ 에서 달성된다. 둘째 등식의 한 방향은 임의의 결합에서 두 확률의 차가 $X$ 와 $Y$ 가 다른 경우에서만 생기기 때문이다.

$$
\begin{aligned}
\mu(A)-\nu(A)
&=\Pr\lbrack X\in A\rbrack-\Pr\lbrack Y\in A\rbrack\cr
&=\Pr\lbrack X\in A,\ Y\notin A\rbrack-\Pr\lbrack X\notin A,\ Y\in A\rbrack
\end{aligned}
$$

두 항은 모두 $X\ne Y$ 인 사건의 부분이므로 차의 절댓값은 $\Pr\lbrack X\ne Y\rbrack$ 이하다. 다른 방향은 $\min(p,q)$ 를 대각선에 몰아 놓고 남은 질량을 초과분과 부족분 사이에 임의로 잇는 결합을 만들면 $\Pr\lbrack X\ne Y\rbrack$ 이 정확히 전변동거리가 된다.

## 거리의 성질

$0\le d_{\mathrm{TV}}\le1$ 이고 삼각부등식이 성립한다. 가측사상 $f$ 로 옮긴 측도 $f_\ast\mu(B)=\mu(f^{-1}(B))$ 에 대해 다음이 성립한다.

$$
d_{\mathrm{TV}}(f_\ast\mu,\thinspace f_\ast\nu)\le d_{\mathrm{TV}}(\mu,\nu)
$$

옮긴 측도의 사건 $B$ 는 원래 공간의 사건 $f^{-1}(B)$ 와 같은 확률을 가진다. 그래서 왼쪽의 상한은 원래 공간의 사건 가운데 $f^{-1}(B)$ 꼴인 것들만 보고, 오른쪽보다 크지 않다.

## 검정의 최적 오류

Le Cam 에 따르면 $\mu$ 와 $\nu$ 를 구분하는 [가설검정](hypothesis-testing.md)에서 제1종 오류와 제2종 오류의 합의 하한은 $1-d_{\mathrm{TV}}(\mu,\nu)$ 다.

판별규칙은 가측집합 $A$ 하나로, 표본이 $A$ 에 들면 $\mu$ 라고 답한다. 참인 분포가 $\mu$ 인데 $A$ 밖이 나오는 것이 제1종 오류, $\nu$ 인데 $A$ 안이 나오는 것이 제2종 오류다.

$$
\begin{aligned}
\mu(A^c)+\nu(A)
&=1-\mu(A)+\nu(A)\cr
&=1-\big(\mu(A)-\nu(A)\big)
\end{aligned}
$$

이 합은 $A^\ast$ 에서 최소가 되고 최솟값이 $1-d_{\mathrm{TV}}(\mu,\nu)$ 다. 전변동거리가 작은 두 분포는 표본 하나로 구분할 수 없다.

## Pinsker 부등식

다음이 성립한다.

$$
d_{\mathrm{TV}}(\mu,\nu)\le\sqrt{\frac12\mathrm{KL}(\mu\Vert\nu)}
$$

[KL divergence](kl-divergence.md)(Kullback–Leibler divergence)는 계산이 쉬운 대신 거리가 아니고 유계가 아니다. 이 부등식이 KL 상한을 전변동거리 상한으로 바꿔 주므로, 분포 근사의 오차를 KL 로 계산하고 결론을 확률의 차로 진술할 수 있다. 직관 절의 두 동전에서 $\mathrm{KL}(\mu\Vert\nu)\approx0.0204$ 이고 오른쪽은 약 $0.101$ 이라, 실제 값 $0.1$ 에 거의 붙는다.

## 곱측도

$$
d_{\mathrm{TV}}(\mu^{\otimes n},\nu^{\otimes n})\le n\thinspace d_{\mathrm{TV}}(\mu,\nu)
$$

좌변은 $n$ 개의 독립 표본으로 두 분포를 구분하는 문제의 난이도다. 결합 표현에서 각 좌표 $(X_i,Y_i)$ 를 다를 확률이 전변동거리인 결합으로 독립하게 잇는다. 두 열이 다르려면 어느 한 좌표라도 달라야 하므로 다음이 나온다.

$$
\begin{aligned}
\Pr\lbrack(X_1,\dots,X_n)\ne(Y_1,\dots,Y_n)\rbrack
&\le\sum_{i=1}^n\Pr\lbrack X_i\ne Y_i\rbrack\cr
&=n\thinspace d_{\mathrm{TV}}(\mu,\nu)
\end{aligned}
$$

# 활용

- [Markov 연쇄의 혼합시간](mixing-time.md). [Markov 연쇄](markov-chains.md)의 $t$ 걸음 분포와 정상분포의 전변동거리가 $\varepsilon$ 아래로 떨어지는 가장 작은 $t$ 를 혼합시간이라 한다. 결합 표현이 그 상한을 주는 표준 수단이고, 두 사본을 함께 돌려 만날 때까지의 시간을 재면 된다.
- Poisson 근사. 독립이 약한 지시함수들의 합을 [Poisson 분포](poisson-distribution.md)로 바꿀 때 오차를 전변동거리로 재고, [Stein 방법](stein-method.md)의 Poisson 판본인 Chen–Stein 방법이 그 상한을 [공분산](covariance.md)의 합으로 준다.
- 추정 하한. 두 모수에서의 분포가 전변동거리로 가까우면 어느 추정량도 둘을 구분하지 못한다. 모수 공간에서 그런 두 점을 찾는 것이 추정 오차의 하한을 증명하는 두 점 방법이다.
- 비용이 지시함수인 최적 수송. 비용을 $x\ne y$ 에서 $1$, 같은 자리에서 $0$ 으로 두면 최적 수송비용이 전변동거리다. 비용이 거리인 Wasserstein 거리와 달리 점이 얼마나 멀리 옮겨지는지를 보지 않는다.

# 연관 문서

## 선수지식

- [Radon–Nikodym 정리](radon-nikodym.md)
- [최적 수송](optimal-transport.md)

## 더 알아보기

- [결합](coupling.md)
- [Markov 연쇄의 혼합시간](mixing-time.md)
- [최소최대 하한](minimax-lower-bounds.md)
- [Hellinger 거리](hellinger-distance.md)
- [Bretagnolle–Huber 부등식](bretagnolle-huber-inequality.md)

#probability #measure_theory #statistics #information_theory
