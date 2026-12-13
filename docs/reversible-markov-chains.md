# 가역 Markov 연쇄

# 개요

**가역 Markov 연쇄(reversible Markov chain)** 는 정상 상태에서 움직임을 거꾸로 돌려 보아도 확률 법칙이 같은 [Markov 연쇄](markov-chains.md)다. 세 방 A, B, C 가 원으로 이어져 있고, 사람이 매 걸음 확률 $2/3$ 로 시계 방향, $1/3$ 로 반시계 방향의 옆방으로 간다. 오래 지켜본 기록을 거꾸로 재생하면 사람은 주로 반시계 방향으로 돈다. 이 연쇄는 정상분포가 균등한데도 거꾸로 본 움직임이 원래와 다르다.

가역성은 이웃한 두 상태 사이의 흐름이 양방향으로 같은지를 묻는 식 하나로 이 차이를 판정하고, 상태들을 잇는 고리마다 확률의 곱을 비교하는 것으로 정상분포를 몰라도 판정한다.

# 직관

세 방의 연쇄에서 정상분포는 $(1/3,1/3,1/3)$ 이다. 각 방으로 들어오는 확률의 합이 $2/3+1/3=1$ 이므로 균등분포가 바뀌지 않는다.

정상 상태에서 한 걸음 동안 A 에서 B 로 가는 확률은 $\tfrac13\cdot\tfrac23=\tfrac29$ 이고, B 에서 A 로 가는 확률은 $\tfrac13\cdot\tfrac13=\tfrac19$ 이다. 두 방 사이의 흐름이 한쪽으로 치우쳐 있으므로, 기록을 거꾸로 돌리면 B 에서 A 로 가는 걸음이 더 많이 보인다.

정상분포를 모르는 채로도 이 치우침이 보인다. A, B, C 를 시계 방향으로 한 바퀴 도는 확률의 곱은 $(2/3)^3=8/27$ 이고, 반대 방향으로 도는 곱은 $(1/3)^3=1/27$ 이다. 두 곱이 다르면 어느 정상분포를 놓아도 고리를 도는 흐름이 생긴다.

# 정의

## 상세균형과 가역성

전이행렬 $P$ 와 확률분포 $\pi$ 가 모든 $i,j$ 에서 다음을 만족하면 $\pi$ 에 대해 **상세균형(detailed balance)** 이 성립한다고 하고, 이때 연쇄를 **가역(reversible)** 이라 한다.

$$
\pi_ip_{ij}=\pi_jp_{ji}
$$

왼쪽은 정상 상태에서 한 걸음 동안 $i$ 에서 $j$ 로 가는 확률이고 오른쪽은 반대 방향이다. 이 $\pi$ 는 정상분포다. 상세균형을 $i$ 에 대해 더하면 다음이 되기 때문이다.

$$
\begin{aligned}
\sum_i\pi_ip_{ij}
&=\sum_i\pi_jp_{ji}\cr
&=\pi_j\sum_ip_{ji}=\pi_j
\end{aligned}
$$

세 방의 연쇄는 $\pi_Ap_{AB}=2/9$, $\pi_Bp_{BA}=1/9$ 이므로 가역이 아니다. 시계 방향과 반시계 방향 확률이 모두 $1/2$ 이면 가역이다.

## 시간 역전 연쇄

기약 연쇄의 정상분포가 $\pi$ 일 때 다음 행렬 $\hat P$ 를 **시간 역전 연쇄(time-reversed chain)** 의 전이행렬이라 한다.

$$
\hat p_{ij}=\frac{\pi_jp_{ji}}{\pi_i}
$$

정상 상태에서 출발한 $X_0,\dots,X_n$ 을 거꾸로 읽은 $X_n,\dots,X_0$ 은 $\hat P$ 를 전이행렬로 하는 Markov 연쇄다. 거꾸로 읽어 $i$ 다음에 $j$ 가 오는 것은 원래 시간으로 $X_k=j$, $X_{k+1}=i$ 인 것이다. 정상 상태에서 $X_k=j$ 일 확률이 $\pi_j$ 이므로 조건부 확률은 다음과 같다.

$$
\begin{aligned}
P(X_k=j\mid X_{k+1}=i)
&=\frac{P(X_k=j,\thinspace X_{k+1}=i)}{P(X_{k+1}=i)}\cr
&=\frac{\pi_jp_{ji}}{\pi_i}
\end{aligned}
$$

세 방의 연쇄에서 A 에서 B 로 가는 역전 확률은 $\hat p_{AB}=\pi_Bp_{BA}/\pi_A=1/3$ 이므로 $\hat P$ 는 시계 방향 $1/3$, 반시계 방향 $2/3$ 이다. $\hat p_{ij}=p_{ij}$ 를 $\pi_i$ 를 곱해 적으면 상세균형이므로, 연쇄가 가역인 것은 $\hat P=P$ 인 것과 동치다.

# 성질

## Kolmogorov 기준

정리. 기약 연쇄가 가역일 필요충분조건은 모든 상태열 $i_0,i_1,\dots,i_m=i_0$ 에서 다음이 성립하는 것이다. 이것을 **Kolmogorov 기준(Kolmogorov's criterion)** 이라 한다[^1].

$$
p_{i_0i_1}p_{i_1i_2}\cdots p_{i_{m-1}i_0}=p_{i_0i_{m-1}}\cdots p_{i_2i_1}p_{i_1i_0}
$$

증명의 요지. 가역이면 고리의 각 변에서 다음 상세균형을 모두 곱한다.

$$
\pi_{i_k}p_{i_ki_{k+1}}=\pi_{i_{k+1}}p_{i_{k+1}i_k}
$$

양변에 같은 $\pi_{i_0}\cdots\pi_{i_{m-1}}$ 이 곱해지므로 약분되어 기준이 나온다.

거꾸로 기준이 성립한다고 하자. 먼저 $p_{ij}\gt 0$ 이면 $p_{ji}\gt 0$ 이다. 기약이므로 $j$ 에서 $i$ 로 가는 양의 확률의 경로가 있고, 그 경로와 변 $i\to j$ 로 고리를 만들면 왼쪽 곱이 양수이므로 오른쪽 곱도 양수여야 하는데 오른쪽에는 $p_{ji}$ 가 들어 있다. 이제 상태 $o$ 를 고정하고 $o$ 에서 $i$ 로 가는 경로를 따라 $p_{kl}/p_{lk}$ 를 곱한 값을 $\pi_i$ 로 둔다. 두 경로로 얻은 값이 다르면 한 경로로 가서 다른 경로로 돌아오는 고리에서 기준이 깨지므로, 이 값은 경로에 의존하지 않는다. $i$ 에서 $j$ 로 한 걸음 더 가면 $\pi_j=\pi_ip_{ij}/p_{ji}$ 이므로 상세균형이 성립하고, 정규화하면 정상분포다.

예로 A, B, C 가 한 줄로 이어지고 $p_{AB}=1$, $p_{BA}=p_{BC}=1/2$, $p_{CB}=1$ 인 연쇄를 본다. A 에서 시작해 $\pi_B/\pi_A=p_{AB}/p_{BA}=2$, $\pi_C/\pi_B=p_{BC}/p_{CB}=1/2$ 이므로 $\pi\propto(1,2,1)$, 곧 $\pi=(1/4,1/2,1/4)$ 다. B 로 들어오는 확률이 $\tfrac14\cdot 1+\tfrac14\cdot 1=\tfrac12$ 로 맞는다.

## 가중 그래프 위의 걷기

정리. 가역 연쇄는 가중 [그래프](graphs.md) 위의 무작위 걷기와 같다[^2]. 변 $\lbrace i,j\rbrace$ 의 가중치를 $c_{ij}=\pi_ip_{ij}$ 로 두면 상세균형에 의해 $c_{ij}=c_{ji}$ 이다. $\sum_kc_{ik}=\pi_i\sum_kp_{ik}=\pi_i$ 이므로 $p_{ij}=c_{ij}/\sum_kc_{ik}$ 이고, 이것이 가중치에 비례해 이웃을 고르는 걷기다.

이 대응으로 [무작위 걷기](random-walks.md)의 재귀성과 도달 확률을 전기 회로의 저항으로 계산한다.

## 스펙트럼

$\pi$ 로 가중한 내적 $\langle f,g\rangle_\pi=\sum_i\pi_if(i)g(i)$ 에서 $P$ 는 자기수반 작용소다. $Pf(i)=\sum_jp_{ij}f(j)$ 로 두고 계산하면 다음과 같다.

$$
\begin{aligned}
\langle Pf,g\rangle_\pi
&=\sum_{i,j}\pi_ip_{ij}\thinspace f(j)\thinspace g(i)\cr
&=\sum_{i,j}\pi_jp_{ji}\thinspace f(j)\thinspace g(i)=\langle f,Pg\rangle_\pi
\end{aligned}
$$

둘째 줄에서 상세균형을 썼다. 그래서 유한 상태의 가역 연쇄는 고윳값이 모두 실수이고, 이 내적에 대한 정규직교 고유기저를 갖는다[^2].

세 방의 연쇄는 실수가 아닌 고윳값을 가져 가역이 아니라는 것이 여기서도 드러난다. 이 행렬은 순환행렬이라 $\omega=e^{2\pi i/3}$ 의 거듭제곱으로 만든 벡터가 고유벡터이고, 고윳값은 다음과 같다.

$$
\begin{aligned}
\tfrac23\omega+\tfrac13\omega^2
&=\tfrac23\Bigl(-\tfrac12+\tfrac{\sqrt3}{2}i\Bigr)+\tfrac13\Bigl(-\tfrac12-\tfrac{\sqrt3}{2}i\Bigr)\cr
&=-\tfrac12+\tfrac{\sqrt3}{6}i
\end{aligned}
$$

그 켤레 $-\tfrac12-\tfrac{\sqrt3}{6}i$ 와 정상분포에 대응하는 $1$ 이 나머지 고윳값이다. [Markov 연쇄의 혼합시간](mixing-time.md)의 스펙트럼 간격 상한은 이 실수 고윳값으로 적힌다.

## 연속시간 연쇄

[연속시간 Markov 연쇄](continuous-time-markov-chains.md)에서는 전이율로 같은 조건 $\pi_iq_{ij}=\pi_jq_{ji}$ 를 쓴다. Kolmogorov 기준도 전이율의 곱으로 같은 꼴이다. [출생사망 과정](birth-death-process.md)은 상태가 한 줄로 이어져 고리가 없으므로 항상 가역이다. 한 줄 위의 고리는 지나간 변을 같은 횟수만큼 반대로 되짚어 와야 하므로, 정방향 곱과 역방향 곱에 같은 인수들이 들어가 Kolmogorov 기준이 저절로 성립한다.

# 활용

- [Markov 연쇄 Monte Carlo](markov-chain-monte-carlo.md). Metropolis–Hastings 핵은 목표분포에 대해 상세균형을 만족하도록 수락확률을 정한다.
- 계통 추정의 치환 모형. [Jukes–Cantor 모형](jukes-cantor-model.md)처럼 가역인 치환 연쇄에서는 [Felsenstein 가지치기 알고리즘](felsenstein-pruning-algorithm.md)의 가능도가 뿌리 위치에 의존하지 않는다.
- 통계역학. 평형 상태의 물리계를 모형으로 하는 연쇄는 상세균형을 만족하도록 세우고, 고리를 도는 흐름이 있는 연쇄는 비평형 정상 상태의 모형이다.

[^1]: F. P. Kelly, *Reversibility and Stochastic Networks*, Wiley (1979), Chapter 1, Theorem 1.7.
[^2]: D. A. Levin, Y. Peres, *Markov Chains and Mixing Times*, 2nd ed., American Mathematical Society (2017), Chapter 9(가중 그래프와 전기 회로)와 Chapter 12(가역 연쇄의 스펙트럼 표현).

# 연관 문서

## 선수지식

- [Markov 연쇄](markov-chains.md)

## 더 알아보기

- [일반 시간 가역 모형](general-time-reversible-model.md)
- [Ehrenfest 모형](ehrenfest-model.md)
- [Kipnis–Varadhan 정리](kipnis-varadhan-theorem.md)

#probability #linear_algebra
