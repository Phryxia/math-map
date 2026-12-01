# Fagin 정리

# 개요

**Fagin 정리(Fagin's theorem)** 는 유한 구조의 성질이 NP(nondeterministic polynomial time)에 속할 필요충분조건이, 그 성질을 "어떤 관계가 존재하여 1차 조건을 만족한다" 꼴의 문장으로 적을 수 있는 것이라는 정리다. 그래프를 세 색으로 칠할 수 있는지는 칠하는 방법을 하나 받으면 변마다 확인할 수 있어 NP 에 속한다. 이 정리는 받는 증거를 "존재하는 관계" 로, 확인하는 절차를 [1차 논리](first-order-logic.md)의 문장으로 바꿔, 기계와 시간을 말하지 않고 NP 를 논리식의 꼴로 정한다.

# 직관

[그래프 색칠](graph-coloring.md)에서 그래프를 빨강, 초록, 파랑 세 색으로 칠해 변의 양 끝이 다른 색이 되게 할 수 있는지 묻는다. [NP-완전성과 Cook–Levin 정리](np-completeness.md)의 말로는, 칠하는 방법을 증거로 받으면 변마다 양 끝의 색을 비교해 다항 시간에 확인하므로 이 문제는 NP 에 속한다.

칠하는 방법은 정점 집합 셋 $R$, $G$, $B$ 다. 확인할 것은 모든 정점이 셋 중 하나에 들고, 변으로 이어진 두 정점이 같은 집합에 들지 않는다는 것이다. 집합의 존재를 앞에 붙이면 다음 문장이 된다.

$$
\begin{aligned}
\exists R\thinspace\exists G\thinspace\exists B\thinspace\Bigl(&\forall x\thinspace(Rx\vee Gx\vee Bx)\cr
\wedge\thinspace&\forall x\thinspace\forall y\thinspace\bigl(Exy\to\neg(Rx\wedge Ry)\wedge\neg(Gx\wedge Gy)\wedge\neg(Bx\wedge By)\bigr)\Bigr)
\end{aligned}
$$

괄호 안은 정점 위의 한정사만 쓴 1차 조건이고, 앞의 $\exists R\thinspace\exists G\thinspace\exists B$ 가 증거를 고른다. 거꾸로 NP 의 모든 문제도 이 꼴로 적힌다. 기계가 다항 시간 동안 지나는 계산 과정 전체를 구조의 원소들의 순서쌍 위의 관계로 고르고, 그 과정이 규칙대로 움직였는지를 1차 조건으로 확인하면 된다.

# 정의

## 존재 2차 문장

**존재 2차 문장(existential second-order sentence)** 은 다음 꼴의 문장이다.

$$
\exists R_1\cdots\exists R_m\thinspace\varphi
$$

여기서 $R_i$ 는 정해진 항수의 관계 변수이고, $\varphi$ 는 원래 언어의 기호와 $R_1,\dots,R_m$ 을 쓰는 1차 문장이다. 원소 위의 한정사는 $\varphi$ 안에 있고, 관계 위의 한정사는 앞의 존재 한정사뿐이다. 직관 절의 문장은 항수 $1$ 인 관계 변수 셋을 쓴 존재 2차 문장이다. 존재 2차 문장으로 적히는 성질 전체를 $\exists\mathrm{SO}$ 라 쓴다.

## 유한 구조의 성질과 NP

유한 구조의 **성질(property)** 은 동형에 대해 닫힌 유한 구조의 모임이다. 성질이 **NP 에 속한다** 는 것은 구조를 원소의 목록과 관계의 표로 적은 문자열을 입력으로 받아, 그 구조가 성질을 갖는지를 비결정적 다항 시간에 판정하는 Turing 기계가 있다는 뜻이다. 세 색으로 칠할 수 있는 그래프 전체는 NP 에 속하는 성질이다.

# 성질

## Fagin 정리

유한 구조의 성질에 대해 다음이 성립한다.[^1]

$$
\mathrm{NP}=\exists\mathrm{SO}
$$

$\exists\mathrm{SO}\subseteq\mathrm{NP}$ 는 직관 절의 방향이다. 원소가 $n$ 개인 구조에서 항수 $r$ 인 관계는 $n^r$ 비트이므로 비결정적으로 고를 수 있고, 고정된 1차 문장 $\varphi$ 는 한정사 $q$ 개마다 원소를 하나씩 돌아 $O(n^q)$ 시간에 확인된다.

$\mathrm{NP}\subseteq\exists\mathrm{SO}$ 는 Cook–Levin 정리의 증명과 같은 표를 쓴다. 기계가 $n^k$ 단계 안에 끝나면 계산 과정은 시각과 칸이 각각 $n^k$ 개인 표이고, 시각과 칸 하나를 원소의 $k$ 순서쌍으로 적는다. 증거로 고르는 관계는 원소 위의 선형순서 하나와, 표의 각 칸에 적힌 기호, 머리 위치, 상태를 나타내는 관계들이다. 1차 조건은 선형순서의 공리, 첫 행이 입력의 표기와 같다는 것, 이웃한 두 행이 기계의 규칙을 따른다는 것, 마지막 행이 받아들이는 상태라는 것이다.

## 선형순서의 선택

구조에는 원소의 순서가 주어지지 않지만 Turing 기계의 입력 문자열에는 순서가 있다. 증명은 선형순서를 존재 한정사로 고르고, 성질이 동형에 닫혀 있으므로 어떤 순서를 골라도 판정 결과가 같다. 그래서 Fagin 정리는 순서가 주어지지 않은 구조에서도 성립한다.

## NP 와 co-NP

성질의 여집합은 존재 2차 문장의 부정, 곧 $\forall R_1\cdots\forall R_m\thinspace\psi$ 꼴의 **보편 2차 문장(universal second-order sentence)** 으로 적힌다. 따라서 Fagin 정리에서 다음이 따라 나온다.

$$
\mathrm{NP}=\mathrm{coNP}\iff\exists\mathrm{SO}=\forall\mathrm{SO}
$$

복잡도 부류의 물음이 유한 구조 위의 논리식의 표현력에 대한 물음과 같아진다. 2차 한정사를 번갈아 쓰는 2차 문장 전체는 [다항 계층](polynomial-hierarchy.md)과 같다(Stockmeyer).[^2]

## 1차 논리와의 차이

원소 개수가 짝수라는 성질은 $\exists\mathrm{SO}$ 에 속한다. 원소를 둘씩 짝짓는 관계 $M$ 이 존재해 $M$ 이 대칭이고 모든 원소가 자기 아닌 원소 정확히 하나와 짝지어진다는 문장이 그것이다. 이 성질은 [Ehrenfeucht–Fraïssé 게임](ehrenfeucht-fraisse-games.md)으로 1차 문장으로는 적히지 않음이 증명되므로, 관계 위의 존재 한정사 하나가 표현력을 실제로 늘린다.

# 활용

- 기술 복잡도(descriptive complexity). 복잡도 부류를 그 부류의 문제를 적는 논리로 정하는 분야이고, Fagin 정리가 그 첫 결과다. 선형순서가 주어진 유한 구조에서 P 는 1차 논리에 최소 고정점 연산을 더한 논리와 같다([Immerman–Vardi 정리](immerman-vardi-theorem.md)).[^3]
- NP-완전성의 논리적 증명. 존재 2차 문장의 1차 부분을 명제 변수로 펼치면 구조마다 SAT(satisfiability) 식이 하나 나오고, 이 변환이 모든 NP 문제를 SAT 로 보내는 환원이 된다.
- 제약 만족 문제의 분류. [제약 만족 문제](constraint-satisfaction-problems.md)는 단항 관계 변수를 골라 금지된 패턴이 없음을 확인하는 존재 2차 문장의 특수한 꼴이다. Feder 와 Vardi 는 이 꼴의 문장으로 정의되는 부류가 제약 만족 문제와 계산적으로 같음을 보이고 이분법 추측을 세웠고, 이 추측은 Bulatov 와 Zhuk 가 증명했다.
- 단항 관계로의 제한. 고르는 관계를 단항으로 제한하고 구조를 문자열로 좁히면, 정의되는 언어는 NP 전체가 아니라 정규언어다([Büchi–Elgot–Trakhtenbrot 정리](buchi-elgot-trakhtenbrot-theorem.md)).

[^1]: R. Fagin, *Generalized first-order spectra and polynomial-time recognizable sets*, in R. Karp (ed.), *Complexity of Computation*, SIAM–AMS Proceedings **7** (1974), 43–73.

[^2]: L. J. Stockmeyer, *The polynomial-time hierarchy*, Theoret. Comput. Sci. **3** (1976), 1–22.

[^3]: N. Immerman, *Descriptive Complexity*, Springer (1999), 3 장과 7 장.

# 연관 문서

## 선수지식

- [1차 논리](first-order-logic.md)
- [NP-완전성과 Cook–Levin 정리](np-completeness.md)

## 더 알아보기

- [Immerman–Vardi 정리](immerman-vardi-theorem.md)

#complexity #logic #computation
