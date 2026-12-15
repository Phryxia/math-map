# 확률 게임

# 개요

**확률 게임(stochastic game)** 은 두 사람이 매 회 동시에 수를 두고, 그 수에 따라 이번 회의 이득과 다음 회의 상황이 확률적으로 정해지는 게임이다. 두 사람이 동전 앞뒤를 동시에 내고, 같으면 B 가 A 에게 $1$ 을 주고 다음 회로 넘어가며, 다르면 게임이 끝난다고 하자. 이번 회에 어떻게 섞어 낼지는 이번 회의 $1$ 만이 아니라 게임이 이어져서 다음 회부터 얻을 몫에도 달려 있다.

확률 게임은 상황마다 다음 회부터 얻을 몫을 행렬에 더한 행렬 게임을 만들고, 그 값들이 서로 맞아떨어지는 고정점으로 게임 전체의 값과 최적 전략을 구한다[^1].

# 직관

개요의 동전 게임에서 나중 회의 이득은 한 회 늦을 때마다 절반으로 친다. 행은 A 의 수, 열은 B 의 수이고, 한 회만 한다면 A 가 받는 행렬은 대각 성분이 $1$, 나머지가 $0$ 이다.

이 한 회짜리 게임에서 두 사람은 앞뒤를 반씩 내고, A 가 기대하는 값은 $1/2$ 이다. 대각 성분이 $a\gt 0$ 이고 나머지가 $0$ 인 $2\times 2$ 행렬 게임의 값은 $a/2$ 다.

두 회를 한다면, 첫 회에 수가 같으면 $1$ 을 받고 둘째 회로 넘어가 거기서 $1/2$ 를 기대한다. 둘째 회의 몫은 절반으로 치므로 첫 회의 대각 성분은 $1+(1/2)(1/2)=5/4$ 이고, 값은 $5/8$ 이다.

같은 계산을 되풀이한다. 다음 회부터 기대하는 값을 $v$ 라 하면 이번 회의 대각 성분은 $1+v/2$ 이고, 이번 회의 값은 다음과 같다.

$$
T(v)=\frac{1+v/2}{2}
$$

$0$ 에서 시작하면 $1/2$, $5/8$, $21/32$ 로 가고, $T(v)=v$ 를 풀면 $v=2/3$ 이다. 끝없이 이어지는 게임의 값은 $2/3$ 이고, 두 사람은 매 회 앞뒤를 반씩 낸다. $T$ 는 두 값의 차를 $1/4$ 로 줄이므로 이 되풀이는 어디서 시작해도 $2/3$ 으로 간다.

# 정의

## 확률 게임

**할인된 두 사람 영합 확률 게임(discounted two-player zero-sum stochastic game)** 은 다음으로 정해진다.

- 유한한 상태 집합 $S$
- 상태 $s$ 에서 참가자 1 과 2 가 고를 수 있는 유한한 행동 집합 $A_s$, $B_s$
- 이득 $r(s,a,b)\in\mathbb R$. 참가자 2 가 참가자 1 에게 낸다
- 전이 확률 $P(s'\mid s,a,b)$
- 할인율 $\gamma\in\lbrack 0,1)$

시각 $t$ 의 상태가 $s_t$ 이면 두 참가자가 $a_t\in A_{s_t}$, $b_t\in B_{s_t}$ 를 동시에 고르고, 참가자 1 이 $r(s_t,a_t,b_t)$ 를 받고, 다음 상태 $s_{t+1}$ 이 $P(\cdot\mid s_t,a_t,b_t)$ 에서 뽑힌다. 참가자 1 의 총이득은 다음 기댓값이다.

$$
\mathbb E\Bigl\lbrack\sum_{t=0}^{\infty}\gamma^tr(s_t,a_t,b_t)\Bigr\rbrack
$$

직관 절의 게임은 상태가 진행과 끝 둘이고 $\gamma=1/2$ 이다. 진행 상태에서 두 참가자의 행동은 앞과 뒤 둘이고, 수가 같으면 이득 $1$ 과 함께 진행 상태에 머물고, 다르면 이득 $0$ 과 함께 끝 상태로 간다. 끝 상태에서는 행동이 하나이고 이득 $0$ 으로 머문다.

## 정상 전략과 값

**정상 전략(stationary strategy)** 은 상태마다 혼합전략 하나를 정해 두고, 그 상태에 올 때마다 지난 역사와 상관없이 그것을 쓰는 전략이다. 직관 절에서 진행 상태마다 앞뒤를 반씩 내는 전략이 정상 전략이다.

함수 $v:S\to\mathbb R$ 가 게임의 **값(value)** 이라는 것은 모든 상태 $s$ 에서 출발할 때, 참가자 1 에게 어떤 전략에도 총이득 $v(s)$ 이상을 보장하는 전략이 있고, 참가자 2 에게 어떤 전략에도 총이득을 $v(s)$ 이하로 막는 전략이 있다는 뜻이다. 그 두 전략을 **최적 전략(optimal strategy)** 이라 한다.

## Shapley 연산자

함수 $v:S\to\mathbb R$ 와 상태 $s$ 마다 행렬 게임을 만든다. 행은 $a\in A_s$, 열은 $b\in B_s$ 이고, $(a,b)$ 성분은 다음과 같다. 이 행렬을 $G_s(v)$ 라 한다.

$$
r(s,a,b)+\gamma\sum_{s'\in S}P(s'\mid s,a,b)\thinspace v(s')
$$

행렬 게임 $M$ 의 [von Neumann 최소최대 정리](von-neumann-minimax-theorem.md)가 보장하는 값을 $\mathrm{val}(M)$ 이라 할 때, **Shapley 연산자(Shapley operator)** 는 $(Tv)(s)=\mathrm{val}(G_s(v))$ 다. 직관 절에서 끝 상태의 값을 $0$ 으로 두면 진행 상태의 행렬은 대각 성분 $1+v/2$, 나머지 $0$ 이고, $T$ 는 직관 절의 식과 같다.

# 성질

## Shapley 정리

정리(Shapley, 1953). $T$ 는 상한 노름에서 계수 $\gamma$ 의 축약사상이다. 그 유일한 고정점 $v^\ast$ 가 게임의 값이고, 상태마다 행렬 게임 $G_s(v^\ast)$ 의 최적 혼합전략을 쓰는 정상 전략이 최적 전략이다[^1].

축약성의 요지. 행렬 게임의 값은 성분이 커지면 줄지 않고, 모든 성분에 상수 $c$ 를 더하면 $c$ 만큼 커진다. 그래서 같은 크기의 두 행렬 $M,N$ 에 대해 다음이 성립한다.

$$
\lvert\mathrm{val}(M)-\mathrm{val}(N)\rvert\le\max_{a,b}\lvert M_{ab}-N_{ab}\rvert
$$

$G_s(v)$ 와 $G_s(w)$ 의 성분 차는 $\gamma\lVert v-w\rVert_{\infty}$ 이하이므로 다음이 나온다.

$$
\lVert Tv-Tw\rVert_{\infty}\le\gamma\lVert v-w\rVert_{\infty}
$$

[축약사상 고정점 정리](banach-fixed-point.md)가 유일한 고정점을 준다.

최적성의 요지. 참가자 1 이 상태마다 $G_s(v^\ast)$ 의 최적 혼합전략을 쓰면, 참가자 2 가 무엇을 하든 매 회 다음이 성립한다.

$$
\mathbb E\bigl\lbrack r(s_t,a_t,b_t)+\gamma v^\ast(s_{t+1})\bigm\vert s_t\bigr\rbrack\ge v^\ast(s_t)
$$

이 부등식에 $\gamma^t$ 를 곱해 $t=0,\dots,K-1$ 에 대해 더하면 앞 $K$ 회의 총이득이 $v^\ast(s_0)-\gamma^K\lVert v^\ast\rVert_{\infty}$ 이상이다. $K\to\infty$ 로 보내면 총이득이 $v^\ast(s_0)$ 이상이다. 참가자 2 쪽도 같다.

## 값 반복

$v_0$ 에서 $v_{k+1}=Tv_k$ 로 되풀이하면 다음이 성립한다.

$$
\lVert v_k-v^\ast\rVert_{\infty}\le\gamma^k\lVert v_0-v^\ast\rVert_{\infty}
$$

$v_0=0$ 이면 $v_k(s)$ 는 앞 $k$ 회만 하는 게임의 값이다. 직관 절의 $1/2$, $5/8$, $21/32$ 가 그것이고, 이 예에서는 차가 매번 $1/4$ 로 줄어 상한 $\gamma=1/2$ 보다 빠르다.

## 특수한 경우

- 참가자 2 의 행동이 모든 상태에서 하나뿐이면 행렬 게임의 값은 최댓값이고, $T$ 는 [Markov 결정 과정](markov-decision-process.md)의 Bellman 연산자다. Shapley 정리는 Markov 결정 과정의 값 반복과 결정적 정상 정책의 최적성을 포함한다.
- 상태가 하나뿐이고 전이가 자기 자신이면 같은 행렬 게임을 할인하며 되풀이하는 것이다. 이때 $v^\ast=\mathrm{val}(r)/(1-\gamma)$ 이고, 매 회 한 번짜리 게임의 최적 전략을 쓰는 것이 최적이다. 영합이 아닌 경우는 [반복 게임](repeated-games.md) 문서에서 다룬다.

## 할인하지 않는 게임

할인 없이 회당 평균 이득으로 재면 정상 전략으로는 부족할 수 있다. **Big Match** 에서는 매일 참가자 2 가 $0$ 이나 $1$ 을 고르고 참가자 1 이 그것을 맞히면 $1$ 을 받는다. 참가자 1 은 매일 계속하거나 멈출 수 있고, 멈추는 날의 결과가 그 뒤 매일 되풀이된다.

Blackwell 과 Ferguson 은 이 게임의 평균 이득의 값이 $1/2$ 이지만, 참가자 1 의 $\varepsilon$ 최적 전략은 참가자 2 가 지난날 고른 수의 횟수에 의존해야 함을 보였다[^2]. Mertens 와 Neyman 은 유한한 영합 확률 게임에서 평균 이득의 값이 언제나 존재함을 증명했다[^3].

## 영합이 아닌 게임

참가자가 여럿이고 이득의 합이 $0$ 이 아니어도 할인된 유한 확률 게임에는 정상 전략으로 된 [Nash 균형](nash-equilibrium.md)이 존재한다[^4]. 증명은 상태마다의 혼합전략 전체에 고정점 정리를 적용한다.

# 활용

- 다중 에이전트 강화학습. Littman 의 Minimax-Q 는 [Q 학습](q-learning.md)의 최댓값 대신 행렬 게임의 값을 넣어 Shapley 연산자의 고정점을 표본으로 추정한다[^5].
- 추격과 회피, 보안 게임처럼 상황이 바뀌며 이어지는 영합 대결의 모형이다.
- 경제학에서 회사들이 재고나 생산 능력 같은 상태를 바꿔 가며 경쟁하는 동적 과점의 모형이 영합이 아닌 확률 게임이다.

[^1]: L. S. Shapley, "Stochastic games", *Proceedings of the National Academy of Sciences* 39 (1953), 1095–1100.
[^2]: D. Blackwell, T. S. Ferguson, "The big match", *The Annals of Mathematical Statistics* 39 (1968), 159–163.
[^3]: J.-F. Mertens, A. Neyman, "Stochastic games", *International Journal of Game Theory* 10 (1981), 53–66.
[^4]: A. M. Fink, "Equilibrium in a stochastic n-person game", *Journal of Science of the Hiroshima University, Series A-I* 28 (1964), 89–93.
[^5]: M. L. Littman, "Markov games as a framework for multi-agent reinforcement learning", *Proceedings of the 11th International Conference on Machine Learning* (1994), 157–163.

# 연관 문서

## 선수지식

- [von Neumann 최소최대 정리](von-neumann-minimax-theorem.md)
- [Markov 결정 과정](markov-decision-process.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #probability #algorithms #machine_learning
