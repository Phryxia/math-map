# 직관주의 논리의 Kripke 의미론

# 개요

**Kripke 의미론(Kripke semantics)** 은 [직관주의 논리](intuitionism.md)의 식을 정보가 늘어나는 상태들의 그림으로 해석하는 방법이다. 직관주의 논리는 배중률 $p\lor\neg p$ 를 받아들이지 않는데, 이 식이 증명되지 않는다는 것을 증명 체계 안에서 보이기는 어렵다. Kripke 의미론은 $p$ 가 아직 확립되지 않았지만 나중에 확립될 수 있는 상태를 그림 하나로 그려, $p$ 도 $\neg p$ 도 성립하지 않는 반례를 준다.

# 직관

상태들은 [부분순서](partial-orders.md)로 배열되고, 순서가 커질수록 정보가 늘어난다. 상태 $w \le v$ 는 $v$ 가 $w$ 가 아는 것을 모두 알고 그 이상을 알 수도 있는 미래다. 한 번 확립된 사실은 취소되지 않고, 아직 참인지 모르는 명제는 지금 성립하지 않을 뿐 나중에 성립할 수 있다.

고전 논리에서 $A \to B$ 는 현재의 진리값만 보지만, 여기서는 지금 이후의 모든 상태에서 $A$ 가 성립할 때마다 $B$ 도 성립해야 한다. 부정 $A \to \bot$ 은 어떤 미래에도 $A$ 가 확립되지 않는다는 뜻이고, 지금 $A$ 를 모른다는 것보다 강한 주장이다.

상태가 둘인 모형이 배중률의 반례다. $w_0$ 는 아무것도 확립하지 않고 $w_1$ 은 $p$ 를 확립하며 $w_0 \le w_1$ 이다. $w_0$ 에서 $p$ 가 성립하지 않고, 미래 $w_1$ 이 $p$ 를 확립하므로 $\neg p$ 도 성립하지 않는다. 따라서 $p \vee \neg p$ 가 $w_0$ 에서 성립하지 않는다.

# 정의

## Kripke 틀과 모형

**Kripke 틀(Kripke frame)** 은 상태들의 부분순서집합 $W$ 다. $w \le v$ 는 $v$ 가 $w$ 의 정보를 모두 가진 상태(같은 상태일 수도 있다)라는 뜻이다. Kripke 틀 $W$ 에 원자명제 $p$ 마다 그것이 성립하는 상태들의 집합 $V(p)\subseteq W$ 를 정한 것을 **Kripke 모형(Kripke model)** 이라 하고, $V$ 를 부치(valuation)라 한다. 각 $V(p)$ 는 위로 닫혀야 한다.

$$
w\in V(p)\quad \text{이고}\quad w\le v\quad\Longrightarrow\quad v\in V(p)
$$

## 강제 관계

상태 $w$ 에서 식 $A$ 가 성립한다는 강제 관계(forcing relation) $w\Vdash A$ 를 다음 재귀로 정의한다.

$$
\begin{aligned}
w\Vdash p&\iff w\in V(p)\quad(p\text{ 는 원자명제})\cr
w\Vdash A\wedge B&\iff w\Vdash A\quad \text{이고}\quad w\Vdash B\cr
w\Vdash A\vee B&\iff w\Vdash A\quad \text{또는}\quad w\Vdash B\cr
w\Vdash A\to B&\iff \forall v\ge w\thinspace(v\Vdash A\Rightarrow v\Vdash B)\cr
w&\nVdash\bot
\end{aligned}
$$

부정은 $\neg A := A \to \bot$ 로 정의하므로 $w \Vdash \neg A$ 는 " $w$ 이후의 어떤 상태도 $A$ 를 성립시키지 않는다" 를 뜻한다.

직관 절의 두 상태 모형은 $W=\lbrace w_0,w_1\rbrace$, $V(p)=\lbrace w_1\rbrace$ 이고, $w_1$ 위의 상태는 $w_1$ 뿐이므로 $V(p)$ 는 위로 닫혀 있다. $w_0$ 이후의 상태는 $w_0$, $w_1$ 둘이다. $w_1\Vdash p$ 이므로 $w_0\nVdash\neg p$ 이고 $w_1\nVdash\neg p$ 다. 어느 상태도 $\neg p$ 를 강제하지 않으므로 $w_0\Vdash\neg\neg p$ 다. 그런데 $w_0\nVdash p$ 이므로 $w_0$ 에서 $\neg\neg p\to p$ 가 성립하지 않는다.

모든 Kripke 모형의 모든 상태에서 성립하는 식을 **타당(valid)** 하다고 한다. $p\to p$ 는 타당하고, 직관 절의 모형에서 $p\vee\neg p$ 가 깨지므로 $p\vee\neg p$ 는 타당하지 않다.

# 성질

## 지속성

모든 논리식이 위로 닫힘을 만족한다. $w \Vdash A$ 이고 $w \le v$ 이면 $v \Vdash A$ 다. 이 성질을 지속성(persistence, 단조성)이라 한다.[^1]

원자명제에서는 모형의 조건이고, 복합식에서는 식의 구성에 대한 귀납으로 증명한다. $\wedge$, $\vee$ 는 귀납 가정에서 바로 나오고 $\bot$ 은 어디서도 성립하지 않는다. $w\Vdash A\to B$ 이고 $w\le v$ 이면, $u\ge v$ 인 모든 $u$ 는 추이성으로 $u\ge w$ 이다. 그러므로 $u\Vdash A$ 일 때 $u\Vdash B$ 이고, 곧 $v\Vdash A\to B$ 다.

## 배중률의 반례

두 상태 $w_0 \le w_1$ 만 있고 원자명제 $p$ 가 $w_1$ 에서만 성립하는 모형을 잡는다.

- $w_0 \nVdash p$ 다. 모형의 정의로 그렇다.
- $w_0 \nVdash \neg p$ 다. $w_1 \ge w_0$ 이고 $w_1 \Vdash p$ 이므로 함의의 조건이 깨진다.
- 따라서 $w_0 \nVdash p \vee \neg p$ 다.

이것은 배중률의 부정이 아니라 배중률이 모든 직관주의 모형에서 타당하지는 않다는 반례다. 직관주의 논리는 $\neg(p \vee \neg p)$ 를 증명하지 않고 $\neg\neg(p \vee \neg p)$ 를 증명한다.

$w_0$ 에서 배중률과 이중부정 제거가 모두 실패하고 배중률의 이중부정은 성립한다. 명제논리에서는 고전적으로 증명되는 식 $A$ 마다 $\neg\neg A$ 가 직관주의적으로 증명되고, 이것이 Glivenko 정리(Glivenko's theorem)다.[^1]

## 건전성과 완전성

직관주의 명제논리의 정리와 모든 Kripke 모형에서 타당한 식이 일치한다. 건전성은 각 추론 규칙이 강제 관계를 보존함을 확인하는 귀납이다.[^1] 완전성은 연역에 닫혀 있고 무모순이며 $A\vee B$ 를 담으면 $A$ 나 $B$ 를 담는 이론, 곧 소 이론(prime theory)들을 포함관계로 순서 지은 정준 모형(canonical model)을 구성해 얻는다.

증명 불가능성은 반모형 하나로 보인다. 명제식은 유한 모형에서 판정되므로 반례를 유한한 그림에서 찾을 수 있고, 직관주의 명제논리의 정리 판정은 결정 가능하다.[^1] 이 판정 문제는 PSPACE(polynomial space)-완전이다.[^2] 고전 명제논리의 항진식 판정은 coNP(complement of nondeterministic polynomial time)-완전이므로, 두 문제의 어려움의 차이는 coNP 와 PSPACE 가 같은지에 달려 있다.

## 다른 의미론과의 관계

| 의미론 | 구조 | 대응 |
|---|---|---|
| Kripke | 부분순서 상태 | 정보의 증가 |
| [Heyting 대수](heyting-algebras.md) | 격자 | 대수적 진리값 |
| 위상 | 열린집합 | $\vee$ 는 합집합, 함의는 아래 식 |

위상 의미론에서 열린집합 $U$, $V$ 의 함의는 $(X\setminus U)\cup V$ 의 내부다. 세 의미론이 모두 직관주의 논리에 대해 완전하고 서로 번역된다. Kripke 틀의 위로 닫힌 집합들과 위상공간의 열린집합 격자가 각각 Heyting 대수를 이룬다. 격자에서 $A \to B$ 는 $A \wedge x \le B$ 를 만족하는 최대의 $x$ 이고, 이 원소를 상대 의사보수(relative pseudocomplement)라 한다. Kripke 의미론에서 함의가 모든 미래를 보는 것과 같은 일을 한다.

# 활용

## 증명 불가능성의 도구

어떤 식이 직관주의적으로 증명되지 않음을 보일 때 쓰인다. 배중률, 이중부정 제거, [Peirce 법칙](peirce-law.md), [De Morgan 법칙](de-morgan-laws.md)의 한쪽 방향이 작은 유한 모형으로 반박된다.

## 양상논리와 지식

같은 구조가 양상논리에서 필연성과 가능성을 해석한다. 양상논리에서는 상태 사이의 접근가능성 관계(accessibility relation)가 부분순서일 필요가 없고, 그 성질에 따라 다른 양상 체계가 나온다. 접근가능성 관계가 반사적이고 추이적인 모형에서 타당한 식들의 체계를 양상논리 S4 라 한다.

인식논리에서 상태는 가능한 세계이고, 접근가능성 관계는 행위자가 두 세계를 구별하지 못한다는 관계다. 시간 논리에서 상태는 시점이다.

## 계산과의 연결

상태를 계산 단계로 읽으면 지속성은 이미 계산된 값이 사라지지 않는다는 뜻이다. [Curry–Howard 대응](curry-howard.md)에서 직관주의 증명은 프로그램에 대응한다.

[^1]: Stanford Encyclopedia of Philosophy, *Intuitionistic Logic*, §5.1 과 §4.1. Kripke 의미론의 강제 절과 단조성, 건전성과 완전성, 유한 나무 모형으로 얻는 결정 가능성, Glivenko 정리. https://plato.stanford.edu/entries/logic-intuitionistic/

[^2]: R. Statman, "Intuitionistic propositional logic is polynomial-space complete", Theoretical Computer Science 9 (1979), 67–72, DOI 10.1016/0304-3975(79)90006-9.

# 연관 문서

## 선수지식

- [직관주의](intuitionism.md)
- [부분순서](partial-orders.md)

## 더 알아보기

- [Heyting 대수](heyting-algebras.md)
- [Peirce 법칙](peirce-law.md)

#logic #order_theory #computation
