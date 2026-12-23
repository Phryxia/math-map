# Immerman–Vardi 정리

# 개요

**Immerman–Vardi 정리(Immerman–Vardi theorem)** 는 선형순서가 주어진 유한 구조에서, 다항 시간에 판정되는 성질이 [1차 논리](first-order-logic.md)에 "같은 규칙을 더 바뀌지 않을 때까지 되풀이한다" 는 연산을 더한 논리로 적히는 성질과 정확히 같다는 정리다. 그래프에서 점 $s$ 에서 점 $t$ 로 가는 길이 있는지는 너비 우선 탐색으로 다항 시간에 판정되지만 1차 문장으로는 적히지 않는다. 너비 우선 탐색의 한 단계는 1차 논리식으로 적히고, 여기에 되풀이 연산을 붙이면 길 찾기가 적힌다. 이 정리는 다항 시간에 판정되는 성질이 모두 이렇게 적힌다는 것을 보여, 복잡도 부류 P 를 논리식의 꼴로 정한다.

# 직관

정점 $1\to 2\to 3\to 4$ 로 이어진 경로와 홀로 떨어진 정점 $5$ 로 된 유향 그래프에서, $x$ 에서 $y$ 로 가는 길이 있는 쌍 $(x,y)$ 를 모두 구하려 한다. [Ehrenfeucht–Fraïssé 게임](ehrenfeucht-fraisse-games.md)으로 증명되듯이 그래프의 연결성은 1차 문장으로 적히지 않으므로, 한정사를 몇 겹 쓰든 이 관계를 1차 논리식 하나로 적을 수는 없다.

너비 우선 탐색은 "길이 $i-1$ 이하인 길로 갈 수 있는 쌍" 의 관계 $R_i$ 를 한 단계씩 넓힌다. 한 단계는 다음 1차 논리식이다.

$$
R_{i+1}(x,y)\iff x=y\vee\exists z\thinspace\bigl(R_i(x,z)\wedge Ezy\bigr)
$$

$R_0=\varnothing$ 에서 시작하면 $R_1$ 은 $(x,x)$ 다섯 쌍, $R_2$ 는 여기에 변 세 개 $(1,2),(2,3),(3,4)$ 를 더한 것, $R_3$ 은 $(1,3),(2,4)$ 를 더한 것, $R_4$ 는 $(1,4)$ 를 더한 것이다. $R_5=R_4$ 이므로 더 바뀌지 않고, 이 $R_4$ 가 구하던 관계다. 규칙은 1차 논리식 하나이고, 되풀이 횟수는 정점 수를 넘지 않는다.

# 정의

## 최소 고정점

직관 절의 되풀이가 멈춘 것은 $R_i$ 가 커지기만 했기 때문이다. 규칙이 관계를 줄이기도 하면 값이 오락가락해 멈추지 않을 수 있으므로, 커지기만 하게 하는 문법 조건을 둔다. 관계 변수 $R$ 가 부정 기호 안에 나타나지 않는 1차 논리식 $\varphi(R,\bar x)$ 를 $R$ 에 대해 **양(positive)** 이라 한다. 유한 구조 $\mathcal A$ 에서 이런 $\varphi$ 로 관계 $S$ 를 다음 관계로 보내는 사상을 정의한다.

$$
F_\varphi(S)=\bigl\lbrace\bar a:\mathcal A\models\varphi(S,\bar a)\bigr\rbrace
$$

$R$ 이 부정 안에 없으므로 $S\subseteq S'$ 이면 $F_\varphi(S)\subseteq F_\varphi(S')$ 이다. 그래서 $\varnothing\subseteq F_\varphi(\varnothing)\subseteq F_\varphi^2(\varnothing)\subseteq\cdots$ 는 늘어나는 열이다. 원소가 $n$ 개이고 $\bar x$ 가 $k$ 개의 변수이면 관계는 $k$ 순서쌍 $n^k$ 개의 부분집합이라, 커지기만 하는 열은 $n^k$ 단계 안에 멈춘다. 멈춘 관계가 $F_\varphi$ 의 **최소 고정점(least fixed point)** 이다. 직관 절의 $R_i$ 는 $\varphi(R,x,y)=x=y\vee\exists z(R(x,z)\wedge Ezy)$ 에 대한 $F_\varphi^i(\varnothing)$ 이고 최소 고정점은 $R_4$ 다.

## 최소 고정점 논리

**최소 고정점 논리(least fixed point logic)** $\mathrm{FO}(\mathrm{LFP})$ 는 1차 논리에 다음 규칙을 더한 논리다. $\varphi(R,\bar x)$ 가 $R$ 에 대해 양인 논리식이면 $\lbrack\mathrm{lfp}\_{R,\bar x}\thinspace\varphi\rbrack(\bar t)$ 도 논리식이고, 그 뜻은 $\bar t$ 가 $F_\varphi$ 의 최소 고정점에 속한다는 것이다. 직관 절의 그래프에서 $\lbrack\mathrm{lfp}\_{R,x,y}\thinspace\varphi\rbrack(1,4)$ 는 참이고 $\lbrack\mathrm{lfp}\_{R,x,y}\thinspace\varphi\rbrack(1,5)$ 는 거짓이다.

## 순서 있는 구조

언어에 이항 관계 기호 $\lt$ 가 있고 모든 구조에서 $\lt$ 가 원소 전체의 선형순서로 해석되면 그 구조들을 **순서 있는 구조(ordered structure)** 라 한다. 구조를 Turing 기계에 입력으로 줄 때 원소를 적는 순서가 이 선형순서다. 아래 정리의 증명에서 기계의 계산을 시각 순으로 적으려면 "다음 시각" 을 논리식으로 정의해야 하고, 그 정의에 이 순서가 쓰인다.

# 성질

## Immerman–Vardi 정리

순서 있는 유한 구조의 성질에 대해 다음이 성립한다.[^1][^2]

$$
\mathrm{P}=\mathrm{FO}(\mathrm{LFP})
$$

$\mathrm{FO}(\mathrm{LFP})\subseteq\mathrm{P}$ 는 직관 절의 계산이다. 최소 고정점 하나는 $n^k$ 단계 안에 멈추고, 각 단계는 크기 $n^k$ 의 관계에 고정된 1차 논리식을 적용하는 다항 시간 계산이다.

$\mathrm{P}\subseteq\mathrm{FO}(\mathrm{LFP})$ 는 [Fagin 정리](fagin-theorem.md)와 같은 계산 표를 쓴다. 다항 시간 기계의 계산 과정을 시각과 칸이 원소의 $k$ 순서쌍인 표로 적으면, 시각 $t+1$ 의 행은 시각 $t$ 의 행에서 1차 논리식으로 정해진다. 결정적 기계이므로 표를 증거로 고를 필요가 없고, 시각 $0$ 에서 차례로 쌓는 귀납 정의 하나가 표 전체를 준다. 순서쌍 위의 "다음 시각" 은 주어진 선형순서 $\lt$ 에서 1차 논리식으로 정의된다.

## 선형순서가 없는 구조

선형순서가 없는 구조에서는 정리가 성립하지 않는다. 기호가 하나도 없는 언어에서 원소 개수가 짝수라는 성질은 다항 시간에 판정되지만 $\mathrm{FO}(\mathrm{LFP})$ 로 적히지 않는다.[^3] Fagin 정리는 선형순서를 존재 한정사로 고를 수 있어 순서 없이 성립하지만, $\mathrm{FO}(\mathrm{LFP})$ 에는 관계를 고르는 한정사가 없다.

순서 없는 유한 구조에서 P 를 정확히 적는 논리가 있는지는 Gurevich 가 제기한 물음이고 알려진 열린 문제다.[^4]

## P 와 NP

Fagin 정리는 NP 가 관계 존재 한정사를 앞에 둔 2차 논리, 곧 존재 2차 논리(existential second-order logic) $\exists\mathrm{SO}$ 로 적히는 성질과 같다는 정리다. 순서 있는 유한 구조에서 Fagin 정리와 이 정리를 합치면 다음이 나온다.

$$
\mathrm{P}=\mathrm{NP}\iff\mathrm{FO}(\mathrm{LFP})=\exists\mathrm{SO}
$$

그래서 [P 대 NP 문제](p-np.md)는 두 논리가 같은 성질을 적는지와 같은 물음이다.

# 활용

- 데이터베이스 질의 언어. 재귀 규칙을 허용하는 Datalog 의 질의는 최소 고정점으로 계산되고, 선형순서가 있는 데이터베이스에서 부정을 허용한 고정점 질의는 다항 시간 질의 전체와 같다.
- P-완전성의 논리적 증명. 순서 있는 구조에서 $\mathrm{FO}(\mathrm{LFP})$ 의 질의를 평가하는 문제는 다항 시간 기계의 계산 표를 쌓는 문제와 같으므로, Horn 식의 만족가능성 같은 귀납 정의 문제가 P 에서 가장 어려운 문제가 된다.
- 다른 복잡도 부류. 1차 논리에 추이적 닫힘 연산을 더하면 순서 있는 구조에서 NL(nondeterministic logarithmic space)이 되고, 부분 고정점 연산을 더하면 PSPACE(polynomial space)가 된다. [공간 복잡도](space-complexity.md)의 Immerman–Szelepcsényi 정리는 순서 있는 구조에서 추이적 닫힘 논리가 부정에 닫혀 있다는 진술과 같다.

[^1]: N. Immerman, *Relational queries computable in polynomial time*, Information and Control **68** (1986), 86–104.

[^2]: M. Y. Vardi, *The complexity of relational query languages*, Proceedings of the 14th ACM Symposium on Theory of Computing (1982), 137–146.

[^3]: L. Libkin, *Elements of Finite Model Theory*, Springer (2004), 10 장과 11 장.

[^4]: Y. Gurevich, *Logic and the challenge of computer science*, in E. Börger (ed.), *Current Trends in Theoretical Computer Science*, Computer Science Press (1988), 1–57. 열린 문제로서의 서술은 Libkin 의 책 10.7 절.

# 연관 문서

## 선수지식

- [Fagin 정리](fagin-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complexity #logic #computation
