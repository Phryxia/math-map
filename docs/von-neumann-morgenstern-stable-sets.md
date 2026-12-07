# von Neumann–Morgenstern 안정 집합

# 개요

**von Neumann–Morgenstern 안정 집합(von Neumann–Morgenstern stable set)** 은 협력 게임에서 받아들여질 수 있는 몫 나누기들의 목록으로, 목록 안의 어느 나누기도 다른 나누기에 뒤집히지 않고 목록 밖의 나누기는 목록 안의 어떤 나누기에 뒤집히는 것이다. 세 사람이 $1$ 을 다수결로 나누면, 어떻게 나누어도 손해 본 두 사람이 짜고 새 나누기를 내어 뒤집을 수 있어 아무도 뒤집지 못하는 나누기는 없다. 안정 집합은 하나의 나누기 대신 "두 사람이 반씩 갖는다" 같은 나누기들의 목록을 답으로 내어, 뒤집기가 끝없이 이어지는 게임에서도 결과를 말한다.

# 직관

세 사람이 $1$ 을 나누고, 두 사람 이상이 찬성한 나누기가 채택된다. 나누기 $(0.4, 0.3, 0.3)$ 이 제안되면 사람 $2$ 와 $3$ 이 $(0, 0.5, 0.5)$ 를 내어 둘 다 더 받는다. 이번에는 사람 $1$ 과 $2$ 가 $(0.3, 0.7, 0)$ 을 내어 둘 다 더 받는다. 어떤 나누기에서든 $1/2$ 보다 적게 받는 사람이 둘 있고, 그 둘이 반씩 갖는 나누기로 뒤집는다.

나누기 하나로는 답이 없으니 나누기 세 개의 목록을 본다.

$$
V=\lbrace(1/2,1/2,0),\thinspace(1/2,0,1/2),\thinspace(0,1/2,1/2)\rbrace
$$

$(1/2,1/2,0)$ 을 $(1/2,0,1/2)$ 로 바꾸면 사람 $3$ 만 더 받으므로 두 사람이 함께 찬성하지 않는다. 목록 안의 세 나누기는 서로 뒤집지 못한다.

목록 밖의 나누기는 $1/2$ 보다 적게 받는 사람이 둘 있다. $1/2$ 이상 받는 사람이 둘이면 둘의 합이 $1$ 이라 정확히 $1/2$ 씩이고, 그러면 그 나누기는 $V$ 안에 있기 때문이다. 그 두 사람은 목록에서 자기들이 반씩 갖는 나누기로 뒤집는다. 목록 $V$ 가 이 게임의 안정 집합이다.

# 정의

## 전가와 지배

[Shapley 값](shapley-value.md) 문서의 협력 게임 $(N,v)$ 을 본다. $\sum_i x_i=v(N)$ 이고 모든 $i$ 에서 $x_i\ge v(\lbrace i\rbrace)$ 인 $x\in\mathbb R^n$ 을 전가(imputation)라 하고, 전가 전체를 $I(v)$ 로 쓴다.

전가 $x$ 가 전가 $y$ 를 연합 $S\ne\varnothing$ 을 통해 **지배한다(dominates)** 는 것은 다음 두 조건이 성립한다는 것이다.

$$
x_i\gt y_i\quad(i\in S),\qquad \sum_{i\in S}x_i\le v(S)
$$

첫째 조건은 $S$ 의 모든 사람이 $y$ 보다 $x$ 에서 더 받는다는 것이고, 둘째 조건은 $S$ 가 혼자 힘으로 $x$ 의 몫을 만들 수 있다는 것이다. 어떤 $S$ 를 통해 지배하면 $x$ 가 $y$ 를 지배한다고 하고 $x\succ y$ 로 쓴다.

예. 직관 절의 다수결 게임은 $\lvert S\rvert\ge 2$ 이면 $v(S)=1$, 그 밖에는 $v(S)=0$ 이다. $(0,0.5,0.5)$ 는 $(0.4,0.3,0.3)$ 을 연합 $\lbrace 2,3\rbrace$ 을 통해 지배한다.

## 안정 집합

$V\subseteq I(v)$ 가 다음 두 조건을 만족하면 $V$ 를 **안정 집합(stable set)** 이라 한다[^1].

- 내부 안정성(internal stability). $V$ 의 어느 두 원소 $x, y$ 에서도 $x\succ y$ 가 아니다.
- 외부 안정성(external stability). $V$ 에 속하지 않는 모든 $y\in I(v)$ 에 대해 $x\succ y$ 인 $x\in V$ 가 존재한다.

von Neumann 과 Morgenstern 은 이것을 게임의 해(solution)라 불렀다.

예. 직관 절의 $V$ 는 다수결 게임의 안정 집합이다.

# 성질

## 핵과의 관계

정리. 핵은 모든 안정 집합에 포함된다. 핵이 안정 집합이면 그것이 유일한 안정 집합이다.

증명의 요지. $x$ 가 핵에 속하고 $y\succ x$ 가 $S$ 를 통해 성립하면 $\sum_{S}y_i\gt\sum_{S}x_i\ge v(S)$ 가 되어 지배의 둘째 조건과 어긋난다. 그러므로 핵의 원소는 지배되지 않고, 외부 안정성에 따라 모든 안정 집합에 들어간다.

핵 $C$ 가 안정 집합이고 $V$ 가 다른 안정 집합이면 $C\subseteq V$ 이므로 $V$ 에 $C$ 밖의 원소 $y$ 가 있다. $C$ 의 외부 안정성으로 $y$ 를 지배하는 $x\in C\subseteq V$ 가 있어 $V$ 의 내부 안정성과 어긋난다.

다수결 게임의 핵은 비어 있다. 핵의 원소 $x$ 는 모든 두 사람 연합에서 $x_i+x_j\ge 1$ 이어야 하고, 세 부등식을 더하면 $2\ge 3$ 이 되기 때문이다.

## 볼록 게임

정리. Shapley 값 문서의 볼록 게임에서는 핵이 안정 집합이고, 따라서 유일한 안정 집합이다[^2].

## 안정 집합의 개수

다수결 게임에는 직관 절의 $V$ 밖에도 안정 집합이 무한히 많다. $0\le c\lt 1/2$ 인 상수 $c$ 마다 다음 집합이 안정 집합이다[^1].

$$
V_c=\lbrace x\in I(v) : x_3=c\rbrace
$$

증명의 요지. $V_c$ 의 두 원소에서는 $x_1+x_2=y_1+y_2=1-c$ 이고 $x_3=y_3$ 이므로 어느 두 사람 연합을 통해서도 지배가 성립하지 않는다. $y_3\gt c$ 이면 $y_1+y_2\lt 1-c$ 라 $x_1\gt y_1$, $x_2\gt y_2$ 인 $x\in V_c$ 가 연합 $\lbrace 1,2\rbrace$ 를 통해 $y$ 를 지배한다. $y_3\lt c$ 이면 $c\lt 1/2$ 이라 $y_1$ 과 $y_2$ 가 모두 $1-c$ 이상일 수 없고, $y_i\lt 1-c$ 인 $i$ 와 사람 $3$ 의 연합이 $y$ 를 지배하는 $x\in V_c$ 를 준다.

$V_c$ 는 사람 $3$ 에게 고정된 몫 $c$ 를 주고 나머지를 두 사람이 자유롭게 나누는 목록이다. 이런 안정 집합을 차별적 안정 집합(discriminatory stable set)이라 한다.

## 안정 집합이 없는 게임

정리. 참가자가 $10$ 명이고 안정 집합이 하나도 없는 협력 게임이 존재한다[^3].

Lucas 가 1968 년에 이 게임을 만들기 전까지는 모든 게임에 안정 집합이 있는지가 von Neumann 과 Morgenstern 이 남긴 물음이었다. Lucas 의 게임은 핵이 비어 있지 않고, 핵이 안정 집합이 아니다.

# 활용

- 다수결과 위원회. 다수결 게임의 대칭 안정 집합 $V$ 는 두 사람이 연합을 짜 반씩 나누는 결과를, 차별적 안정 집합 $V_c$ 는 한 사람이 일정한 몫을 받고 나머지 두 사람이 협상하는 결과를 나타낸다. von Neumann 과 Morgenstern 은 안정 집합 하나를 사회가 받아들이는 행동의 기준(standard of behavior)으로 해석했다[^1].
- 다른 해 개념의 출발점. 안정 집합이 없거나 너무 많은 문제 때문에 [Nucleolus](nucleolus.md), Aumann–Maschler [협상 집합](bargaining-set.md), Davis–Maschler kernel 같은 해 개념이 나왔다. Nucleolus 는 핵이 비어 있지 않으면 핵에 속하므로, 볼록 게임에서는 유일한 안정 집합에 속한다.

[^1]: J. von Neumann, O. Morgenstern, *Theory of Games and Economic Behavior*, Princeton University Press (1944), 4장과 6장.
[^2]: L. S. Shapley, "Cores of convex games", International Journal of Game Theory 1 (1971), 11–26.
[^3]: W. F. Lucas, "A game with no solution", Bulletin of the American Mathematical Society 74 (1968), 237–239.

# 연관 문서

## 선수지식

- [Shapley 값](shapley-value.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #combinatorics
