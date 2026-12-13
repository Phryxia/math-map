# 결합

# 개요

**결합(coupling)** 은 따로 주어진 두 [확률변수](random-variables.md)를 같은 실험에서 함께 뽑히도록 짝짓는 방법이다. 앞면 확률이 $0.5$ 인 동전과 $0.6$ 인 동전 중 어느 쪽이 앞면을 더 많이 내는지 비교하려면, 두 동전을 따로 던진 결과로는 매번 비교가 흔들린다. 같은 균등난수 $U$ 를 하나 뽑아 $U\lt 0.5$ 이면 첫 동전이, $U\lt 0.6$ 이면 둘째 동전이 앞면이라고 정하면 첫 동전이 앞면일 때 둘째도 항상 앞면이다. 결합은 이렇게 두 분포를 한 공간에 놓아 값끼리 직접 비교해서 분포 사이의 부등식을 증명한다.

# 직관

앞면 확률이 $0.5$ 인 동전과 $0.51$ 인 동전의 분포를 비교한다. 두 분포의 [전변동거리](total-variation-distance.md)는 $0.01$ 이다.

두 동전을 따로 던지면 첫째만 앞면인 경우와 둘째만 앞면인 경우에 결과가 다르다.

$$
\begin{aligned}
P(\text{결과가 다름})
&=0.5\times0.49+0.5\times0.51\cr
&=0.5
\end{aligned}
$$

거리가 $0.01$ 인 두 분포에서 뽑은 값이 절반의 확률로 어긋난다.

같은 난수를 쓰면 다르다. $U$ 를 $(0,1)$ 의 [균등분포](uniform-distribution.md)라 하고 다음으로 둔다.

$$
\begin{aligned}
X&=\mathbf 1\lbrace U\lt 0.5\rbrace\cr
Y&=\mathbf 1\lbrace U\lt 0.51\rbrace
\end{aligned}
$$

$X$ 는 첫째 분포, $Y$ 는 둘째 분포를 따른다. 두 값이 다른 것은 $U\in\lbrack 0.5,0.51)$ 일 때뿐이므로 $P(X\ne Y)=0.01$ 이고 전변동거리와 같다.

주변분포를 바꾸지 않고 두 변수를 같은 공간에 놓는 방법은 여럿이다. 그 가운데 두 값이 다를 확률이 가장 작은 것을 고르면 그 확률이 전변동거리와 같다.

# 정의

## 결합

확률공간 위의 쌍 $(X,Y)$ 가 두 분포 $\mu,\nu$ 의 **결합** 이라는 것은 $X$ 의 분포가 $\mu$ 이고 $Y$ 의 분포가 $\nu$ 라는 뜻이다. 쌍의 분포 $\pi$ 를 결합측도(coupling measure)라 하고, 가측집합 $A,B$ 에 대해 다음을 만족한다.

$$
\begin{aligned}
\pi(A\times\Omega)&=\mu(A)\cr
\pi(\Omega\times B)&=\nu(B)
\end{aligned}
$$

첫 식은 $Y$ 를 무시하고 $X$ 만 보면 분포가 $\mu$ 라는 뜻이고, 둘째 식은 $Y$ 에 대해 같은 뜻이다.

$\pi=\mu\otimes\nu$ 를 독립 결합(independent coupling)이라 하고 항상 존재한다. 직관 절에서 두 동전을 따로 던진 것이 독립 결합이고, 같은 $U$ 로 정한 $(X,Y)$ 도 결합이다.

## 최적 결합

$P(X\ne Y)$ 를 최소로 하는 결합을 **최적 결합(optimal coupling)** 이라 한다. 직관 절의 동전에서 독립 결합은 $P(X\ne Y)=0.5$ 이고 같은 $U$ 로 정한 결합은 $0.01$ 이며, 아래 결합 부등식에 따라 뒤의 것이 최적 결합이다. 비용함수를 $c(x,y)=\mathbf 1\lbrace x\ne y\rbrace$ 로 둔 [최적 수송](optimal-transport.md) 문제의 해다.

# 성질

## 결합 부등식

모든 결합 $(X,Y)$ 에서 $d_{\mathrm{TV}}(\mu,\nu)\le P(X\ne Y)$ 이고, 등호를 주는 결합이 존재한다. 이것을 결합 부등식(coupling inequality)이라 한다.

부등식은 임의의 사건 $A$ 에서 다음을 보면 된다.

$$
\begin{aligned}
\mu(A)-\nu(A)
&=P(X\in A)-P(Y\in A)\cr
&=P(X\in A,\ Y\notin A)-P(X\notin A,\ Y\in A)\cr
&\le P(X\ne Y)
\end{aligned}
$$

둘째 줄에서 두 변수가 함께 $A$ 에 드는 경우는 양쪽에서 지워진다. 남은 첫 항은 $X\in A$ 이고 $Y\notin A$ 인 경우라서 두 값이 다르다.

등호는 겹치는 부분을 공유하는 결합이 준다. 밀도 $p$, $q$ 로 쓰면 겹치는 부분 $\mu\wedge\nu$ 는 밀도가 $\min(p,q)$ 인 측도이고, 전체 질량이 $1-d_{\mathrm{TV}}$ 다. 확률 $1-d_{\mathrm{TV}}$ 로는 $\mu\wedge\nu$ 를 정규화한 분포에서 한 값을 뽑아 $X=Y$ 로 둔다. 남은 확률 $d_{\mathrm{TV}}$ 로는 $(\mu-\mu\wedge\nu)$ 와 $(\nu-\mu\wedge\nu)$ 를 각각 정규화해 독립으로 뽑는다. 두 측도는 겹치지 않는 자리에 실려 있어서 이 경우에는 두 값이 늘 다르므로 불일치 확률이 $d_{\mathrm{TV}}$ 다.

## 연쇄의 수렴 추정

[Markov 연쇄](markov-chains.md)의 두 복사본 $X_t,Y_t$ 를 같은 전이핵 $P$ 로 움직이되 서로 붙여 간다. $X_0$ 은 $\mu$, $Y_0$ 은 $\nu$ 를 따르게 시작하면, 시각 $t$ 의 분포는 각각 $\mu P^t$ 와 $\nu P^t$ 다. 만나는 시각을 $\tau=\min\lbrace t:X_t=Y_t\rbrace$ 라 하고 만난 뒤에는 함께 움직이게 하면 $t\ge\tau$ 에서 두 값이 같다. 그래서 $X_t\ne Y_t$ 이면 아직 만나지 않은 것이고, 결합 부등식에서 다음이 나온다.

$$
\begin{aligned}
d_{\mathrm{TV}}(\mu P^t,\nu P^t)
&\le P(X_t\ne Y_t)\cr
&\le P(\tau\gt t)
\end{aligned}
$$

연쇄의 수렴 속도의 상한이 만남 시각의 꼬리 확률로 주어진다.

## 확률적 지배

[실수](real-numbers.md) 위의 분포 $\mu,\nu$ 에서 모든 $t$ 에 대해 $\mu(\lbrack t,\infty))\le\nu(\lbrack t,\infty))$ 이면, $\nu$ 가 $\mu$ 를 확률적으로 지배한다(stochastic dominance)고 한다. 어느 문턱 $t$ 를 잡아도 $\nu$ 쪽이 그 위로 갈 확률이 크다는 뜻이다.

Strassen 정리(Strassen's theorem)는 이 조건과, $X\le Y$ 를 항상 만족하는 결합이 존재하는 것이 동치라는 정리다.

결합이 있으면 조건이 나오는 쪽은 $X\le Y$ 에서 바로 나온다. $X\ge t$ 이면 $Y\ge t$ 이기 때문이다. 조건에서 결합을 만드는 쪽은 [분위수](quantiles.md) 결합(quantile coupling)으로 보인다. 분포함수 $F$ 의 분위수 함수를 $F^{-1}(u)=\inf\lbrace t:F(t)\ge u\rbrace$ 로 둔다. 꼬리 조건은 $F_\mu\ge F_\nu$ 를 주고, 그러면 $F_\mu(t)\ge u$ 인 $t$ 의 집합이 $F_\nu(t)\ge u$ 인 집합을 포함하므로 $F_\mu^{-1}(u)\le F_\nu^{-1}(u)$ 다. $U$ 를 균등분포라 하고 $X=F_\mu^{-1}(U)$, $Y=F_\nu^{-1}(U)$ 로 두면 $X$ 와 $Y$ 의 분포가 각각 $\mu$, $\nu$ 이고 $X\le Y$ 다.

# 활용

- 결합 부등식으로 [Markov 연쇄의 혼합시간](mixing-time.md)의 상한을 얻는다. [경로 결합](path-coupling.md)은 인접한 두 상태에서 출발한 연쇄만 다뤄 전체 상한을 얻는다.
- 단조성 증명. 확률적 지배의 결합 표현으로 매개변수를 키우면 분포가 커진다는 진술을 표본 수준의 부등식으로 바꾼다.
- 최적 수송. 결합은 수송 계획이고 전변동거리는 비용이 불일치 지시함수인 경우다. 비용을 거리로 바꾸면 Wasserstein 거리가 된다.
- 난수 생성. 같은 난수원으로 두 분포를 동시에 뽑으면 두 모형의 차이를 한 번의 시행에서 비교한다.

# 연관 문서

## 선수지식

- [전변동거리](total-variation-distance.md)

## 더 알아보기

- [Skorokhod 표현정리](skorokhod-representation.md)
- [Markov 연쇄의 혼합시간](mixing-time.md)
- [확률 지배](stochastic-dominance.md)

#probability #measure_theory #statistics
