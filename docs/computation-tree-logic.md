# 계산 나무 논리

# 개요

**계산 나무 논리(computation tree logic, CTL)** 는 프로그램이 갈 수 있는 여러 미래를 함께 보며, 어떤 미래에서 또는 모든 미래에서 무엇이 일어나는지를 말하는 논리다. 자판기에는 어느 상태에서든 취소해서 처음 상태로 돌아갈 길이 있어야 한다는 요구가 있고, 이 요구는 실행 하나가 아니라 갈림길마다 있는 길을 묻는다. CTL 은 이런 요구를 식으로 적고, 상태 그래프의 상태마다 식이 참인지를 표시해 가는 계산으로 그래프 크기에 선형인 시간에 검사한다.

# 직관

자판기를 상태 셋의 그래프로 적는다. 대기 상태 $s_0$ 에서 동전을 넣으면 $s_1$ 로 가고, $s_1$ 에서는 음료를 내주는 $s_2$ 로 가거나 취소해서 $s_0$ 으로 돌아가며, $s_2$ 에서는 $s_0$ 으로 돌아간다. 명제 $\mathit{idle}$ 은 $s_0$ 에서만 참이다.

[선형 시제 논리](linear-temporal-logic.md)는 실행 하나를 받아 참 거짓을 정한다. 자판기의 요구는 실행마다의 성질이 아니다. $s_1$ 에서 취소하는 길이 있다는 것은 $s_1$ 에서 뻗는 실행 가운데 하나가 $s_0$ 에 닿는다는 것이고, 그 뒤로 어느 상태에 가든 같은 것이 성립해야 한다.

CTL 은 "실행 하나가 있어서" 를 $\mathbf E$, "모든 실행에서" 를 $\mathbf A$ 로 적어 시제 연산자 앞에 붙인다. 요구는 $\mathbf{AG}\thinspace\mathbf{EF}\thinspace\mathit{idle}$ 이다. 먼저 $\mathit{idle}$ 에 닿을 수 있는 상태를 표시하면 $s_0,s_1,s_2$ 가 모두 표시되고, 시작 상태에서 갈 수 있는 상태가 모두 표시되었으므로 요구가 성립한다.

# 정의

## Kripke 구조

원자 명제(atomic proposition)의 유한 집합 $\mathit{AP}$ 위의 **Kripke 구조(Kripke structure)** 는 $M=(S,R,L)$ 이다. $S$ 는 유한 상태 집합이고, $R\subseteq S\times S$ 는 모든 상태에 다음 상태가 하나 이상 있는 전이 관계이고, $L:S\to\mathcal P(\mathit{AP})$ 는 상태마다 참인 명제를 정한다. 상태 $s$ 에서 시작하는 **경로(path)** 는 $\pi_0=s$ 이고 모든 $i$ 에서 $(\pi_i,\pi_{i+1})\in R$ 인 무한열 $\pi_0\pi_1\pi_2\cdots$ 이다.

직관 절의 자판기는 $S=\lbrace s_0,s_1,s_2\rbrace$ 이고 전이는 $s_0\to s_1$, $s_1\to s_2$, $s_1\to s_0$, $s_2\to s_0$ 이며 $L(s_0)=\lbrace\mathit{idle}\rbrace$ 이다.

## 문법과 의미

CTL 식은 각 $p\in\mathit{AP}$ 에서 시작해 $\neg\varphi$, $\varphi\wedge\psi$, $\mathbf{EX}\varphi$, $\mathbf E\lbrack\varphi\thinspace\mathbf U\thinspace\psi\rbrack$, $\mathbf A\lbrack\varphi\thinspace\mathbf U\thinspace\psi\rbrack$ 로 만든다. 경로 한정사 $\mathbf E$, $\mathbf A$ 뒤에는 시제 연산자가 하나 바로 와야 한다. 상태 $s$ 에서 식이 참이라는 것 $M,s\models\varphi$ 는 다음과 같다.

- $M,s\models p$ 는 $p\in L(s)$ 라는 뜻이고, $\neg$ 와 $\wedge$ 는 명제 논리와 같다.
- $M,s\models\mathbf{EX}\varphi$ 는 $(s,t)\in R$ 이고 $M,t\models\varphi$ 인 $t$ 가 있다는 뜻이다.
- $M,s\models\mathbf E\lbrack\varphi\thinspace\mathbf U\thinspace\psi\rbrack$ 는 $s$ 에서 시작하는 경로 $\pi$ 와 $j\ge 0$ 이 있어 $\pi_j$ 에서 $\psi$ 가, $k\lt j$ 인 모든 $\pi_k$ 에서 $\varphi$ 가 참이라는 뜻이다. $\mathbf A\lbrack\varphi\thinspace\mathbf U\thinspace\psi\rbrack$ 는 "경로가 있다" 를 "모든 경로에서" 로 바꾼 것이다.

줄임으로 $\mathbf{EF}\varphi=\mathbf E\lbrack\mathit{true}\thinspace\mathbf U\thinspace\varphi\rbrack$(어떤 경로에서 언젠가), $\mathbf{AG}\varphi=\neg\mathbf{EF}\neg\varphi$(모든 경로의 모든 시점), $\mathbf{AF}\varphi=\mathbf A\lbrack\mathit{true}\thinspace\mathbf U\thinspace\varphi\rbrack$, $\mathbf{EG}\varphi=\neg\mathbf{AF}\neg\varphi$ 를 쓴다. 자판기에서 $s_1$ 의 다음 상태는 $s_0$ 과 $s_2$ 이고 $s_2$ 의 다음 상태는 $s_0$ 뿐이므로, $s_1$ 에서 시작하는 모든 경로가 두 걸음 안에 $s_0$ 에 닿고 $\mathbf{AF}\thinspace\mathit{idle}$ 이 $s_1$ 에서 참이다.

# 성질

## 모델 검사 알고리즘

Kripke 구조 $M$ 과 CTL 식 $\varphi$ 가 주어지면, $\varphi$ 가 참인 상태 전체를 $O(\vert\varphi\vert\cdot(\vert S\vert+\vert R\vert))$ 시간에 구한다.[^1] 부분식을 작은 것부터 처리하며 상태마다 참인 부분식을 표시한다.

- $\mathbf{EX}\varphi$. $\varphi$ 가 표시된 상태의 앞 상태를 모두 표시한다.
- $\mathbf E\lbrack\varphi\thinspace\mathbf U\thinspace\psi\rbrack$. $\psi$ 가 표시된 상태에서 시작해 전이를 거꾸로 따라가며, $\varphi$ 가 표시된 상태만 지나서 닿는 상태를 표시한다.
- $\mathbf{EG}\varphi$. $\varphi$ 가 표시된 상태만 남긴 부분 그래프에서 원소가 둘 이상이거나 자기 고리가 있는 [강연결성분](strongly-connected-components.md)을 찾고, 그 성분에 부분 그래프 안에서 닿는 상태를 표시한다.

나머지 연산자는 위 셋과 $\neg$ 로 적힌다. 직관 절의 계산이 $\mathbf{EF}\thinspace\mathit{idle}=\mathbf E\lbrack\mathit{true}\thinspace\mathbf U\thinspace\mathit{idle}\rbrack$ 의 거꾸로 따라가기다.

## 고정점 표현

$\mathbf{EF}$ 와 $\mathbf{EG}$ 가 참인 상태 집합은 상태 집합 위의 단조 함수의 고정점이다.

$$
\begin{aligned}
\lbrack\mathbf{EF}\psi\rbrack&=\mu Z.\thinspace\lbrack\psi\rbrack\cup\mathrm{pre}(Z),\cr
\lbrack\mathbf{EG}\varphi\rbrack&=\nu Z.\thinspace\lbrack\varphi\rbrack\cap\mathrm{pre}(Z)
\end{aligned}
$$

$\mathrm{pre}(Z)$ 는 $Z$ 로 가는 전이가 있는 상태 전체이고, $\mu$ 는 최소 고정점, $\nu$ 는 최대 고정점이다. 최소 고정점은 공집합에서, 최대 고정점은 $S$ 에서 시작해 함수를 되풀이 적용하면 $\vert S\vert$ 번 안에 얻어진다.

## LTL 과의 비교

CTL 과 LTL(linear temporal logic)은 서로 다른 성질을 적는다.[^2] 직관 절의 $\mathbf{AG}\thinspace\mathbf{EF}\thinspace\mathit{idle}$ 은 LTL 식으로 적히지 않는다. LTL 식 $\mathbf F\mathbf G\thinspace p$(모든 실행이 어느 시점 뒤로 $p$ 에 머문다)는 CTL 식으로 적히지 않는다. 경로 한정사와 시제 연산자를 자유롭게 섞은 논리 CTL* 는 둘을 모두 포함한다.

# 활용

- 하드웨어 검증. 회로의 상태 집합을 Boole 함수로 적고 고정점 표현의 되풀이를 그 함수 위의 연산으로 하는 기호적 모델 검사가, 상태 수가 $10^{20}$ 을 넘는 회로를 검사했다.[^3]
- 프로토콜 검증. 교착 상태에서 벗어날 길이 언제나 있다는 요구가 $\mathbf{AG}\thinspace\mathbf{EF}$ 꼴로 적히고, 상태 그래프에서 선형 시간에 확인된다.
- 반례 생성. $\mathbf{AG}\varphi$ 가 거짓이면 $\mathbf E\lbrack\mathit{true}\thinspace\mathbf U\thinspace\neg\varphi\rbrack$ 의 거꾸로 따라가기가 남긴 경로가 $\varphi$ 를 어기는 상태까지 가는 실행이다.

[^1]: E. M. Clarke, E. A. Emerson, A. P. Sistla, "Automatic verification of finite-state concurrent systems using temporal logic specifications", ACM Transactions on Programming Languages and Systems 8 (1986), 244–263.

[^2]: E. A. Emerson, J. Y. Halpern, "'Sometimes' and 'not never' revisited: on branching versus linear time temporal logic", Journal of the ACM 33 (1986), 151–178.

[^3]: J. R. Burch, E. M. Clarke, K. L. McMillan, D. L. Dill, L. J. Hwang, "Symbolic model checking: 10²⁰ states and beyond", Information and Computation 98 (1992), 142–170.

# 연관 문서

## 선수지식

- [선형 시제 논리](linear-temporal-logic.md)

## 더 알아보기

- [양상 μ 계산](modal-mu-calculus.md)

#computation #logic #graph_theory
