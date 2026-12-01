# 양상 μ 계산

# 개요

**양상 μ 계산(modal μ-calculus)** 은 상태 그래프의 성질을 "다음 상태 가운데 하나에서" 라는 연산과 자기 자신을 가리키는 정의로 적는 논리다. 자판기가 음료를 내준 뒤 고장 날 수 있을 때 "음료를 끝없이 되풀이해 내주는 실행이 있는가" 를 묻는 요구는, 어느 상태에서 무엇에 닿을 수 있는지만 묻는 논리로는 적히지 않는다. 양상 μ 계산은 이런 요구를 상태 집합에 대한 방정식의 가장 작은 해와 가장 큰 해로 적고, 그 해를 상태 집합을 되풀이해 고치는 계산으로 구한다.

# 직관

자판기를 상태 셋의 그래프로 적는다. 대기 상태 $s_0$ 에서는 계속 기다리거나 음료를 내주는 $s_1$ 로 가고, $s_1$ 에서는 고장 상태 $s_2$ 로 가며, $s_2$ 에서는 그대로 머문다. 명제 $\mathit{serve}$ 는 $s_1$ 에서만 참이다. 물음은 음료를 무한히 자주 내주는 실행이 있느냐다.

아래 그림에서 화살표가 전이이고, 파란 원이 $\mathit{serve}$ 가 참인 상태다. $s_1$ 을 지난 실행은 $s_2$ 에 갇혀 다시 $s_1$ 에 오지 못한다.

![대기, serve, 고장 세 상태와 대기와 고장의 자기 고리로 된 자판기 상태 그래프](figures/modal-mu-calculus-vending.svg)

[계산 나무 논리](computation-tree-logic.md)로 적으면 $\mathbf{EG}\thinspace\mathbf{EF}\thinspace\mathit{serve}$, 곧 모든 시점에서 $\mathit{serve}$ 에 닿을 수 있는 실행이 있다는 식이 된다. $s_0$ 에서 기다리기만 하는 실행 $s_0s_0s_0\cdots$ 은 모든 시점에서 $s_1$ 에 닿을 수 있으므로 이 식은 $s_0$ 에서 참이다. 그러나 이 실행은 음료를 한 번도 내주지 않는다. 닿을 수 있다는 것과 실제로 지나간다는 것이 다르다.

원하는 것은 상태 집합 $X$ 로서, $X$ 의 상태마다 $\mathit{serve}$ 상태를 지나 다시 $X$ 로 들어가는 길이 있는 것이다. 그런 $X$ 에서 출발하면 $\mathit{serve}$ 를 지나 $X$ 로 돌아오는 일을 끝없이 되풀이할 수 있다. $X$ 를 정하는 조건에 $X$ 자신이 나오므로, 모든 상태의 집합에서 시작해 조건을 만족하지 못하는 상태를 지워 간다.

$X=\lbrace s_0,s_1,s_2\rbrace$ 이면 $s_1$ 은 $\mathit{serve}$ 이고 다음 상태 $s_2$ 가 $X$ 에 있으며, $s_0$ 은 $s_1$ 로 갈 수 있다. 그래서 $X=\lbrace s_0,s_1\rbrace$ 로 줄어든다. 이번에는 $s_1$ 의 다음 상태 $s_2$ 가 $X$ 밖이어서 $s_1$ 이 조건을 잃고, $s_1$ 로만 길이 있던 $s_0$ 도 잃는다. $X$ 는 공집합이 되고, 음료를 무한히 자주 내주는 실행은 어느 상태에서도 없다.

이 계산은 두 겹이다. 바깥에서는 조건을 만족하는 가장 큰 집합을 찾았고, 안에서는 매번 $\mathit{serve}$ 를 지나 $X$ 로 들어가는 상태에 닿을 수 있는 가장 작은 집합을 찾았다. 가장 큰 해를 $\nu$, 가장 작은 해를 $\mu$, "다음 상태 가운데 하나에서" 를 $\Diamond$ 로 적으면 물음은 다음 식이다.

$$
\nu X.\thinspace\mu Y.\thinspace(\mathit{serve}\wedge\Diamond X)\vee\Diamond Y
$$

# 정의

## 문법

원자 명제의 집합 $\mathit{AP}$ 와 변수의 집합 $\mathit{Var}$ 를 정한다. **양상 μ 계산의 식** 은 $p\in\mathit{AP}$ 와 $X\in\mathit{Var}$ 에서 시작해 $\neg\varphi$, $\varphi\wedge\psi$, $\Diamond\varphi$, $\mu X.\thinspace\varphi$ 로 만든다. 단, $\mu X.\thinspace\varphi$ 에서 $\varphi$ 안의 $X$ 는 언제나 짝수 개의 $\neg$ 아래에 있어야 한다.

줄임으로 $\varphi\vee\psi=\neg(\neg\varphi\wedge\neg\psi)$, $\Box\varphi=\neg\Diamond\neg\varphi$ 를 쓰고, $\nu X.\thinspace\varphi$ 는 $\varphi$ 의 $X$ 를 모두 $\neg X$ 로 바꾼 식을 $\varphi'$ 이라 할 때 $\neg\mu X.\thinspace\neg\varphi'$ 이다. $\mu$ 를 **최소 고정점 연산자(least fixed point operator)**, $\nu$ 를 **최대 고정점 연산자(greatest fixed point operator)** 라 한다.

계산 나무 논리의 $\mathbf{EF}\thinspace\mathit{serve}$ 는 $\mu X.\thinspace\mathit{serve}\vee\Diamond X$ 다. $X$ 는 $\neg$ 아래에 있지 않으므로 문법을 만족한다.

## 의미

Kripke 구조(Kripke structure) $M=(S,R,L)$ 은 계산 나무 논리의 것과 같다. **값매김(valuation)** $V:\mathit{Var}\to\mathcal P(S)$ 는 변수마다 상태 집합을 준다. 식 $\varphi$ 가 참인 상태의 집합 $\lbrack\varphi\rbrack_V$ 는 다음과 같다.

- $\lbrack p\rbrack_V$ 는 $p\in L(s)$ 인 $s$ 전체이고, $\lbrack X\rbrack_V=V(X)$ 다.
- $\lbrack\neg\varphi\rbrack_V=S\setminus\lbrack\varphi\rbrack_V$ 이고, $\lbrack\varphi\wedge\psi\rbrack_V$ 는 두 집합의 교집합이다.
- $\lbrack\Diamond\varphi\rbrack_V$ 는 $(s,t)\in R$ 이고 $t\in\lbrack\varphi\rbrack_V$ 인 $t$ 가 있는 $s$ 전체다.
- $\mu X.\thinspace\varphi$ 와 $\nu X.\thinspace\varphi$ 는 다음과 같다.

$$
\begin{aligned}
\lbrack\mu X.\thinspace\varphi\rbrack_V&=\bigcap\thinspace\lbrace T\subseteq S : \lbrack\varphi\rbrack_{V\lbrack X\mapsto T\rbrack}\subseteq T\rbrace,\cr
\lbrack\nu X.\thinspace\varphi\rbrack_V&=\bigcup\thinspace\lbrace T\subseteq S : T\subseteq\lbrack\varphi\rbrack_{V\lbrack X\mapsto T\rbrack}\rbrace
\end{aligned}
$$

$V\lbrack X\mapsto T\rbrack$ 는 $X$ 에만 $T$ 를 주고 나머지는 $V$ 와 같은 값매김이다. $X$ 가 짝수 개의 $\neg$ 아래에만 있으므로 $T\mapsto\lbrack\varphi\rbrack_{V\lbrack X\mapsto T\rbrack}$ 은 포함관계를 보존하는 사상이고, [Galois 연결](galois-connections.md)의 Knaster–Tarski 정리에 따라 위 교집합이 이 사상의 가장 작은 고정점, 위 합집합이 가장 큰 고정점이다.

자판기에서 $\mu X.\thinspace\mathit{serve}\vee\Diamond X$ 를 공집합부터 되풀이하면 $\emptyset$, $\lbrace s_1\rbrace$, $\lbrace s_0,s_1\rbrace$, $\lbrace s_0,s_1\rbrace$ 이 나온다. 그래서 $\mathbf{EF}\thinspace\mathit{serve}$ 는 $s_0$ 과 $s_1$ 에서 참이고 $s_2$ 에서 거짓이다.

## 교대 깊이

식 $\varphi$ 의 **교대 깊이(alternation depth)** 는 다음 조건을 만족하는 부분식의 사슬 $\sigma_1X_1.\thinspace\psi_1,\dots,\sigma_kX_k.\thinspace\psi_k$ 의 가장 긴 길이 $k$ 다. 각 $i$ 에서 $i+1$ 번째 식은 $\psi_i$ 의 부분식이고, $\sigma_i$ 와 $\sigma_{i+1}$ 은 $\mu$ 와 $\nu$ 가운데 서로 다른 것이며, $X_i$ 가 $\psi_{i+1}$ 에 묶이지 않은 채 나온다.

직관 절의 식에서 안쪽 $\mu Y$ 식은 바깥 변수 $X$ 를 포함하므로 교대 깊이가 $2$ 다. $\mathbf{EF}\thinspace\mathit{serve}$ 의 식은 고정점 연산자가 하나이므로 교대 깊이가 $1$ 이다.

# 성질

## 고정점의 계산

$S$ 가 유한하면 $\lbrack\mu X.\thinspace\varphi\rbrack_V$ 는 공집합에서 시작해 $T\mapsto\lbrack\varphi\rbrack_{V\lbrack X\mapsto T\rbrack}$ 을 되풀이 적용한 열의 극한이고, 집합이 커지기만 하므로 $\vert S\vert$ 번 안에 멈춘다. $\nu$ 는 $S$ 에서 시작해 줄어드는 열로 같은 횟수 안에 얻어진다.

고정점 연산자가 $k$ 겹으로 겹친 식은 바깥 되풀이마다 안쪽을 처음부터 다시 계산하므로, 가장 안쪽 식을 $(\vert S\vert+1)^k$ 번 이하로 계산한다. 한 번의 계산은 $O(\vert\varphi\vert\cdot(\vert S\vert+\vert R\vert))$ 시간이다. Emerson 과 Lei 는 같은 종류의 고정점이 겹친 자리에서는 안쪽을 앞선 값에서 이어 계산해도 된다는 것을 보여, 지수 $k$ 를 교대 깊이로 줄였다.[^1]

## 시제 논리의 번역

계산 나무 논리의 연산자는 교대 깊이 $1$ 의 식으로 적힌다.

$$
\begin{aligned}
\mathbf{EX}\varphi&=\Diamond\varphi,\cr
\mathbf E\lbrack\varphi\thinspace\mathbf U\thinspace\psi\rbrack&=\mu X.\thinspace\psi\vee(\varphi\wedge\Diamond X),\cr
\mathbf A\lbrack\varphi\thinspace\mathbf U\thinspace\psi\rbrack&=\mu X.\thinspace\psi\vee(\varphi\wedge\Box X),\cr
\mathbf{EG}\varphi&=\nu X.\thinspace\varphi\wedge\Diamond X
\end{aligned}
$$

$\mathbf A$ 의 번역은 모든 상태에 다음 상태가 있다는 Kripke 구조의 조건을 쓴다. 계산 나무 논리의 모델 검사 알고리즘은 이 식들의 고정점 계산과 같다.

[선형 시제 논리](linear-temporal-logic.md)의 식 앞에 "어떤 실행에서" 를 붙인 것과, 경로 한정사와 시제 연산자를 자유롭게 섞은 논리 CTL*(computation tree logic star)는 교대 깊이 $2$ 의 식으로 번역된다.[^2] 직관 절의 식이 "어떤 실행에서 $\mathit{serve}$ 가 무한히 자주 참이다" 의 번역이다.

## 교대 위계

교대 깊이는 표현력의 순서가 된다. 모든 $d$ 에 대해, 교대 깊이 $d+1$ 의 식으로 적히지만 교대 깊이 $d$ 이하의 어떤 식과도 같은 상태 집합을 주지 않는 성질이 있다.[^3]

## 패리티 게임

[패리티 게임](parity-games.md)은 두 사람이 그래프 위에서 말 하나를 옮기는 게임이다. 위치마다 그 위치에서 말을 옮길 사람과 자연수 우선순위가 정해져 있고, 말은 끝없이 움직인다. 무한히 자주 나온 우선순위 가운데 가장 큰 것이 짝수이면 0번 사람이 이긴다.

$M$ 과 $\varphi$ 에서 위치가 (상태, 부분식) 의 쌍인 패리티 게임을 만들 수 있다. $\vee$ 와 $\Diamond$ 에서는 0번 사람이, $\wedge$ 와 $\Box$ 에서는 1번 사람이 고르고, $\nu$ 변수에는 짝수, $\mu$ 변수에는 홀수 우선순위를 바깥 것일수록 크게 준다. 그러면 $M,s\models\varphi$ 는 0번 사람이 위치 $(s,\varphi)$ 에서 이기는 전략을 가진다는 것과 동치다.[^4]

게임의 크기는 $\vert S\vert\cdot\vert\varphi\vert$ 이고, 우선순위의 개수는 교대 깊이로 정해진다. 거꾸로 패리티 게임의 승자 판정도 양상 μ 계산의 모델 검사로 적히므로 두 문제는 서로 환원된다. 승자 판정은 NP(nondeterministic polynomial time)와 그 여집합 문제의 모임 coNP 에 함께 속하고[^4], 준다항 시간에 풀린다.[^5] 다항 시간 알고리즘이 있는지는 열린 문제다.[^5]

# 활용

- [Büchi 오토마타](buchi-automata.md)의 공허성 판정. 오토마타와 Kripke 구조의 곱 그래프에서 수용 상태를 무한히 자주 지나는 실행이 있는지는 직관 절과 같은 꼴의 식 $\nu X.\thinspace\mu Y.\thinspace(\mathit{acc}\wedge\Diamond X)\vee\Diamond Y$ 로 정해지고, 이것이 선형 시제 논리 모델 검사의 마지막 단계다.
- 공정성 조건(fairness condition). "요청을 무한히 자주 받는 실행에서만 따진다" 는 조건이 같은 교대 깊이 $2$ 의 식으로 적혀, 계산 나무 논리 모델 검사에 공정성을 더할 때 쓰인다.
- 모델 검사 도구의 명세 언어. mCRL2 와 CADP(Construction and Analysis of Distributed Processes)는 전이에 행동 이름이 붙은 그래프 위의 양상 μ 계산을 성질을 적는 언어로 쓴다. 이때 $\Diamond$ 는 행동 $a$ 마다 "행동 $a$ 로 가는 다음 상태 가운데 하나에서" 로 나뉜다.

[^1]: E. A. Emerson, C.-L. Lei, "Efficient model checking in fragments of the propositional mu-calculus", Proceedings of the 1st IEEE Symposium on Logic in Computer Science (1986), 267–278.

[^2]: M. Dam, "CTL\* and ECTL\* as fragments of the modal μ-calculus", Theoretical Computer Science 126 (1994), 77–96.

[^3]: J. C. Bradfield, "The modal mu-calculus alternation hierarchy is strict", Theoretical Computer Science 195 (1998), 133–153.

[^4]: E. A. Emerson, C. S. Jutla, A. P. Sistla, "On model checking for the μ-calculus and its fragments", Theoretical Computer Science 258 (2001), 491–522.

[^5]: C. S. Calude, S. Jain, B. Khoussainov, W. Li, F. Stephan, "Deciding parity games in quasipolynomial time", Proceedings of the 49th ACM Symposium on Theory of Computing (2017), 252–263.

# 연관 문서

## 선수지식

- [계산 나무 논리](computation-tree-logic.md)
- [Galois 연결](galois-connections.md)

## 더 알아보기

- [패리티 게임](parity-games.md)
- [Bisimulation](bisimulation.md)

#computation #logic #order_theory
