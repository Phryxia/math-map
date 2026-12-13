# Whittle 지표

# 개요

**Whittle 지표(Whittle index)** 는 고르지 않은 팔의 상태도 계속 바뀌는 다중 슬롯머신 문제에서 팔마다 따로 계산하는 우선순위 값이다. 센서 세 개가 각자 측정값을 보내는데 서버가 한 단계에 하나만 받을 수 있으면, 받지 못한 센서의 정보는 그동안에도 낡아 간다. 이런 문제에서는 [Gittins 지표](gittins-index.md)의 최적성이 성립하지 않는다.

Whittle 지표는 "한 단계에 정확히 하나" 라는 제약을 "평균 하나" 로 풀고 받을 때마다 값을 치르게 해서, 센서 하나짜리 문제 셋으로 나눈다. 각 센서에서 받는 쪽과 미루는 쪽이 같아지는 값을 구해 가장 큰 센서를 고른다.

# 직관

센서 A, B, C 가 있다. 각 센서의 정보 나이 $h$ 는 마지막으로 받은 뒤 지난 단계 수이고, 한 단계마다 비용 $a\thinspace h$ 를 낸다. $a$ 는 센서의 중요도이고, A, B, C 의 $a$ 는 $1$, $4$, $2$ 다.

서버가 어떤 센서를 받으면 그 센서의 나이는 다음 단계에 $1$ 이 되고, 받지 않은 센서의 나이는 $1$ 씩 는다. 비용의 장기 평균을 가장 작게 하는 것이 목표다.

나이를 $10$ 까지만 세어도 센서 세 개의 결합 상태는 $10^3$ 개이고, 센서가 $30$ 개면 $10^{30}$ 개다. 결합 상태 전체에서 [동적 계획법](dynamic-programming.md)을 풀 수는 없다. Gittins 지표는 고르지 않은 팔이 멈춰 있다는 가정을 쓰므로 여기에 쓰지 못한다.

제약을 바꾼다. 서버가 매 단계 정확히 하나를 받는 대신, 센서를 받을 때마다 값 $\lambda$ 를 치르고 원하는 만큼 받게 한다. 그러면 센서끼리 얽히는 부분이 없어지고, 센서마다 "나이가 몇일 때 받을까" 만 정하면 된다.

센서 하나가 나이 $T$ 에서 받는 규칙을 쓰면 나이는 $1,2,\dots,T$ 를 되풀이한다. 한 주기 $T$ 단계에서 나이의 합 $T(T+1)/2$ 에 $a$ 를 곱한 비용과 값 $\lambda$ 한 번을 치르므로, 단계당 평균은 다음이다.

$$
g(T)=\frac{a(T+1)}{2}+\frac{\lambda}{T}
$$

나이 $h$ 에서 지금 받는 것은 $T=h$, 한 단계 미루는 것은 $T=h+1$ 이다. 두 평균의 차를 보면 다음과 같다.

$$
\begin{aligned}
g(h+1)-g(h)&=\frac a2+\frac{\lambda}{h+1}-\frac{\lambda}{h}\cr
&=\frac a2-\frac{\lambda}{h(h+1)}
\end{aligned}
$$

이 차가 $0$ 이 되는 값은 $\lambda=a\thinspace h(h+1)/2$ 이고, 여기서 두 쪽이 같아진다. $\lambda$ 가 이보다 작으면 차가 양수여서 지금 받는 쪽이 낫다.

이 값을 센서마다 계산한다. 지금 A 의 나이가 $5$, B 가 $2$, C 가 $3$ 이면 다음과 같다.

| 센서 | 중요도 $a$ | 나이 $h$ | 지금 비용 $a\thinspace h$ | 값 $a\thinspace h(h+1)/2$ |
| - | - | - | - | - |
| A | 1 | 5 | 5 | 15 |
| B | 4 | 2 | 8 | 12 |
| C | 2 | 3 | 6 | 12 |

값이 가장 큰 A 를 받는다. 지금 내는 비용만 비교하면 B 를 받게 된다.

# 정의

## 쉬지 않는 슬롯머신

팔 $N$ 개가 각자 [Markov 결정 과정](markov-decision-process.md)이고, 각 팔의 행동은 **능동(active)** 과 **수동(passive)** 둘이다. 팔 $i$ 는 상태 $s$ 에서 행동 $u$ 를 받으면 보상 $r_i(s,u)$ 를 얻고 전이확률 $P_i^u$ 로 움직인다. 매 단계 정확히 $M$ 개의 팔을 능동으로 두고, 보상 합의 장기 평균이나 할인합을 최대로 한다. 이 문제를 **쉬지 않는 슬롯머신(restless bandit)** 이라 한다.

직관 절에서 센서는 팔이고, 받는 것이 능동이다. 보상은 비용 $a\thinspace h$ 의 부호를 바꾼 것이고 $M=1$ 이다.

## 보조금 문제와 지표 가능성

팔 하나에 대해 수동 행동을 고를 때마다 보조금 $\lambda$ 를 더 주는 문제를 **보조금 문제** 라 한다. 보조금 문제에서 수동이 최적인 상태의 집합을 $D(\lambda)$ 라 한다. $\lambda$ 가 $-\infty$ 에서 $\infty$ 로 커질 때 $D(\lambda)$ 가 공집합에서 상태 전체까지 줄지 않고 커지면, 그 팔이 **지표 가능(indexable)** 하다고 한다.

직관 절에서 받을 때 치르는 값 $\lambda$ 는 수동 보조금 $\lambda$ 와 같은 정책을 준다. 매 단계 행동이 하나씩이라 두 문제의 평균 보상이 상수 $\lambda$ 만큼만 다르다. 나이 $T$ 에서 받는 규칙은 $g(T)\le g(T-1)$ 이고 $g(T)\le g(T+1)$ 일 때 최적이다. 직관 절의 차를 쓰면 그 범위는 다음이다.

$$
\frac{a(T-1)T}{2}\le\lambda\le\frac{aT(T+1)}{2}
$$

이때 수동이 최적인 나이는 $D(\lambda)=\lbrace h:h\lt T\rbrace$ 이고, $\lambda$ 가 커지면 $T$ 가 커지므로 $D(\lambda)$ 도 커진다. 그래서 센서는 지표 가능하다.

## Whittle 지표

지표 가능한 팔의 상태 $s$ 에서 **Whittle 지표** 는 다음 값이다.

$$
W(s)=\inf\lbrace\lambda: s\in D(\lambda)\rbrace
$$

능동과 수동이 같은 값을 주는 보조금이다. 직관 절의 센서에서 $W(h)=a\thinspace h(h+1)/2$ 다.

매 단계 지표가 큰 $M$ 개의 팔을 능동으로 두는 정책을 **Whittle 지표 정책** 이라 한다.

# 성질

## 완화와 분리

"매 단계 정확히 $M$ 개" 를 "능동인 팔 수의 장기 평균이 $M$" 으로 바꾼 문제를 **Whittle 완화(Whittle relaxation)** 라 한다. 완화 문제의 최적값은 원래 문제의 최적값 이상이다(보상 최대화). 제약을 승수 $\lambda$ 로 목적함수에 넣으면 팔마다 보조금 문제로 나뉘고, [Lagrange 쌍대성](lagrange-duality.md)에 따라 $\lambda$ 에 대한 최소화가 완화 문제의 최적값을 준다[^1].

## Gittins 지표와의 관계

수동인 팔이 움직이지 않고 보상도 없으며 $M=1$ 이면 쉬지 않는 슬롯머신은 할인 [다중 슬롯머신](multi-armed-bandits.md)이다. 이때 팔은 지표 가능하고 Whittle 지표는 Gittins 지표와 같다[^1].

## 점근 최적성

팔의 종류가 유한하고 $M/N$ 이 일정한 채 $N\to\infty$ 이면, 지표 가능성과 극한 미분방정식의 전역 안정성을 가정할 때 Whittle 지표 정책의 팔당 평균 보상이 완화 문제의 팔당 최적값으로 간다[^2]. 전역 안정성 가정이 없으면 점근 최적이 아닌 예가 있다[^2].

## 계산 복잡도

쉬지 않는 슬롯머신의 최적 정책을 구하는 문제는 PSPACE-어려움(PSPACE-hard)이다[^3]. PSPACE(polynomial space)는 입력 크기의 다항식만큼의 메모리로 풀리는 결정 문제의 모임이다. 그래서 결합 상태 전체를 다루지 않는 지표 정책 같은 근사가 쓰인다.

# 활용

- 정보 나이(age of information) 스케줄링. 직관 절의 센서 문제처럼 공유 채널 하나로 여러 원천의 갱신을 받을 때, 지표 $a\thinspace h(h+1)/2$ 가 큰 원천을 고른다. 전송이 확률 $p$ 로 성공하는 채널에서는 지표에 $p$ 가 들어간다.
- 채널 탐지. 상태가 좋음과 나쁨 사이를 [Markov 연쇄](markov-chains.md)로 오가는 채널 여러 개 가운데 몇 개만 탐지할 때, 팔의 상태는 채널이 좋을 사후확률이다. [부분관측 Markov 결정 과정](partially-observable-mdp.md)의 믿음 상태가 팔의 상태가 된다.
- 정비와 감시. 기계나 대상이 보지 않는 동안에도 낡거나 움직이고 정비 인력이나 감시 장비가 정해져 있으면 쉬지 않는 슬롯머신이다.

[^1]: P. Whittle, "Restless bandits: activity allocation in a changing world", *Journal of Applied Probability* 25A (1988), 287–298.
[^2]: R. R. Weber, G. Weiss, "On an index policy for restless bandits", *Journal of Applied Probability* 27 (1990), 637–648.
[^3]: C. H. Papadimitriou, J. N. Tsitsiklis, "The complexity of optimal queuing network control", *Mathematics of Operations Research* 24 (1999), 293–305.

# 연관 문서

## 선수지식

- [Gittins 지표](gittins-index.md)
- [Lagrange 쌍대성](lagrange-duality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #optimization #machine_learning
