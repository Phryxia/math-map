# Nucleolus

# 개요

**Nucleolus(nucleolus of a cooperative game)** 는 협력 게임에서 몫에 가장 불만이 큰 무리의 불만을 가능한 한 작게 하는 배분이다. 세 사람이 함께 일해 $3$ 을 벌었고, 사람 $1$ 은 둘 가운데 누구와 일해도 둘이서 $2$ 를 벌 수 있다. 어떤 무리도 따로 나가서 더 벌 수 없는 배분이 여럿이어서, 그 가운데 하나를 골라야 한다.

Nucleolus 는 무리마다 따로 나가면 벌 돈에서 지금 받는 몫을 뺀 값을 불만으로 두고, 가장 큰 불만부터 차례로 줄인다.

# 직관

세 사람의 무리가 따로 벌 수 있는 돈은 다음과 같다. 혼자서는 $0$, 사람 $1$ 과 $2$ 가 함께 $2$, 사람 $1$ 과 $3$ 이 함께 $2$, 사람 $2$ 와 $3$ 이 함께 $0$, 셋이 함께 $3$ 이다. 사람 $2$ 와 $3$ 은 처지가 같으므로 둘 다 $t$ 를 받고 사람 $1$ 이 $3-2t$ 를 받는 배분을 본다.

무리 $\lbrace 1,2\rbrace$ 는 따로 나가면 $2$ 를 버는데 지금 $3-t$ 를 받으므로 불만이 $2-(3-t)=t-1$ 이다. 무리 $\lbrace 1,3\rbrace$ 도 $t-1$ 이다. 사람 $2$ 는 혼자 $0$ 을 버는데 $t$ 를 받으므로 불만이 $-t$ 이고, 사람 $3$ 도 같다. 나머지 무리의 불만은 $-2t$ 와 $2t-3$ 이다.

$t$ 가 $0$ 에서 $1$ 사이일 때 가장 큰 불만은 $t-1$ 과 $-t$ 가운데 큰 쪽이다. $t-1$ 은 $t$ 와 함께 늘고 $-t$ 는 줄므로, 둘이 같아지는 $t=1/2$ 에서 가장 큰 불만이 $-1/2$ 로 가장 작다. 배분은 $(2,1/2,1/2)$ 이다.

# 정의

[Shapley 값](shapley-value.md) 문서의 협력 게임 $(N,v)$ 을 본다. $x\in\mathbb R^n$ 이 $\sum_ix_i=v(N)$ 과 모든 $i$ 에서 $x_i\ge v(\lbrace i\rbrace)$ 를 만족하면 $x$ 를 전가(imputation)라 하고, 전가 전체의 집합을 $I(v)$ 라 한다. 연합 $S$ 에 대해 $x(S)=\sum_{i\in S}x_i$ 로 쓴다.

## 불만

연합 $S$ 의 배분 $x$ 에 대한 **불만(excess)** 은 다음과 같다.

$$
e(S,x)=v(S)-x(S)
$$

$e(S,x)\gt 0$ 이면 $S$ 가 따로 나가 더 많이 받을 수 있다. 그래서 $x$ 가 핵에 속하는 것은 모든 $S$ 에서 $e(S,x)\le 0$ 인 것과 같다.

## Nucleolus

공집합과 $N$ 이 아닌 연합 $2^n-2$ 개의 불만을 큰 것부터 늘어놓은 벡터를 $\theta(x)$ 라 한다. 벡터 $a,b$ 에서 처음으로 다른 성분이 $a$ 쪽에서 더 작으면 $a$ 가 사전식으로 작다고 한다. $I(v)$ 에서 $\theta(x)$ 를 사전식으로 가장 작게 하는 $x$ 를 **nucleolus** 라 한다.

직관 절의 게임에서 $x=(2,1/2,1/2)$ 의 불만은 $\lbrace 1,2\rbrace$, $\lbrace 1,3\rbrace$, $\lbrace 2\rbrace$, $\lbrace 3\rbrace$ 이 $-1/2$, $\lbrace 2,3\rbrace$ 이 $-1$, $\lbrace 1\rbrace$ 이 $-2$ 다. 그래서 다음이 나온다.

$$
\theta(x)=(-1/2,-1/2,-1/2,-1/2,-1,-2)
$$

# 성질

## 존재와 유일성

정리(Schmeidler)[^1]. $I(v)$ 가 비어 있지 않으면 nucleolus 는 존재하고 하나뿐이다.

$I(v)$ 는 콤팩트하고 불만들은 $x$ 의 연속함수이므로 큰 불만부터 차례로 최소화하는 단계마다 최솟값이 존재한다. 두 점 $x\ne y$ 가 모두 nucleolus 이면 $\theta(x)=\theta(y)$ 이고, 중점 $(x+y)/2$ 의 불만은 각 연합에서 두 불만의 평균이다. $x$ 와 $y$ 의 불만이 다른 연합이 있으므로 $\theta((x+y)/2)$ 가 사전식으로 더 작아져 모순이다.

## 핵과의 관계

핵이 비어 있지 않으면 nucleolus 는 핵에 속한다. 핵의 점은 가장 큰 불만이 $0$ 이하이므로, 가장 큰 불만을 먼저 최소화하는 nucleolus 의 가장 큰 불만도 $0$ 이하다. 직관 절에서 핵은 $x_2,x_3\in\lbrack 0,1\rbrack$ 인 배분 전체이고, nucleolus $(2,1/2,1/2)$ 는 그 사각형의 중심이다. 같은 게임의 Shapley 값은 $(5/3,2/3,2/3)$ 이어서 두 배분이 다르다.

대칭인 두 참가자는 nucleolus 에서 같은 몫을 받고, 각 좌표에 양수배와 상수를 더하는 변환을 하면 nucleolus 도 같은 변환을 따른다. Shapley 값과 달리 nucleolus 는 가법적이지 않다.

핵이 비어 있을 때도 nucleolus 는 쌍마다 따로 나갈 힘을 맞춘 kernel 에 속하고, 따라서 [협상 집합](bargaining-set.md)에 속한다.

## 선형계획의 열

Nucleolus 는 [선형계획법](linear-programming.md) 문제를 차례로 풀어 구한다[^2]. 첫 문제는 다음과 같다.

$$
\begin{aligned}
\min\ &\varepsilon\cr
\text{s.t.}\ &x(S)+\varepsilon\ge v(S)\quad(\varnothing\ne S\ne N),\cr
&x(N)=v(N),\quad x\in I(v)
\end{aligned}
$$

최솟값 $\varepsilon_1$ 에서 모든 최적해의 불만이 $\varepsilon_1$ 인 연합들을 등식 $x(S)+\varepsilon_1=v(S)$ 로 고정하고, 남은 연합으로 같은 문제를 다시 푼다. 고정할 때마다 해 집합의 차원이 줄므로 많아야 $n-1$ 번 풀면 해가 한 점으로 줄고, 그 점이 nucleolus 다. 연합이 $2^n-2$ 개여서 제약의 수는 $n$ 에 대해 지수적이다.

# 활용

## 파산 문제

재산 $E$ 를 청구액이 $c_1\le c_2\le\dots\le c_n$ 이고 $\sum_ic_i\ge E$ 인 채권자들에게 나누는 문제를 파산 문제라 한다. 연합 $S$ 의 가치를 다른 채권자들의 청구를 다 갚고 남는 돈 $\max(0,E-\sum_{i\notin S}c_i)$ 으로 두면 협력 게임이 된다.

정리(Aumann–Maschler)[^3]. 이 게임의 nucleolus 는 Talmud 의 분배 규칙과 같다.

Talmud 는 청구액이 $100$, $200$, $300$ 인 세 사람에게 재산 $100$ 이면 $33\tfrac13$ 씩, $200$ 이면 $50$, $75$, $75$, $300$ 이면 $50$, $100$, $150$ 을 준다. 재산 $300$ 일 때는 청구액에 비례하고 $100$ 일 때는 똑같이 나누는 이 규칙을 Aumann 과 Maschler 가 nucleolus 로 설명했다.

## 비용 분담

공동 시설의 비용을 나눌 때 비용 게임의 nucleolus 를 쓰면 어느 이용자 무리도 따로 시설을 지을 때보다 손해 보는 정도가 가장 작아진다.

[^1]: D. Schmeidler, "The nucleolus of a characteristic function game", SIAM Journal on Applied Mathematics 17 (1969), 1163–1170, https://doi.org/10.1137/0117107
[^2]: M. Maschler, B. Peleg, L. S. Shapley, "Geometric properties of the kernel, nucleolus, and related solution concepts", Mathematics of Operations Research 4 (1979), 303–338, https://doi.org/10.1287/moor.4.4.303
[^3]: R. J. Aumann, M. Maschler, "Game theoretic analysis of a bankruptcy problem from the Talmud", Journal of Economic Theory 36 (1985), 195–213, https://doi.org/10.1016/0022-0531(85)90102-4

# 연관 문서

## 선수지식

- [Shapley 값](shapley-value.md)

## 더 알아보기

- [협상 집합](bargaining-set.md)

#optimization #combinatorics
