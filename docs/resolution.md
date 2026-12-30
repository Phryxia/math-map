# 결의법

# 개요

**결의법(resolution)** 은 명제들이 동시에 참일 수 없음을, 두 문장에서 서로 반대인 부분을 지워 새 문장을 만드는 규칙 하나만으로 보이는 증명 방법이다. " $p$ 또는 $q$", " $p$ 가 아니다", " $q$ 가 아니다" 세 문장이 동시에 참인지 묻는다고 하자. 첫째와 둘째에서 $p$ 를 지우면 " $q$" 가 나오고, 이것과 셋째에서 $q$ 를 지우면 아무것도 남지 않은 문장, 곧 모순이 나온다. 결의법은 이 규칙만으로 모든 모순을 찾을 수 있어 컴퓨터의 자동 증명에 쓴다. 1차 논리의 결의법은 Robinson 이 세웠다[^2].

# 직관

[1차 논리](first-order-logic.md)의 증명을 기계가 찾게 하려 한다. 공리꼴(axiom schema)과 추론 규칙(inference rule)이 여러 개인 체계에서는 매 단계에 어느 규칙을 어느 식에 적용할지 고르는 폭이 넓다. 규칙을 하나로 줄이면 그 폭이 좁아진다.

명제 수준에서 규칙을 하나 세워 본다. $p\lor q$ 와 $\lnot p\lor r$ 이 둘 다 참이라 하자. $p$ 가 참이면 둘째 식에서 $r$ 이 참이고, $p$ 가 거짓이면 첫째 식에서 $q$ 가 참이다. 어느 쪽이든 $q\lor r$ 이 참이므로 두 식에서 $q\lor r$ 을 얻는다. 두 식에 있던 $p$ 와 $\lnot p$ 가 결과에서 빠졌다.

같은 규칙을 되풀이해 식의 부분을 계속 지워 나가면 아무것도 남지 않은 식에 닿을 수 있다. 빈 논리합은 거짓이므로 그때 원래 식들은 어떤 해석으로도 모두 참이 될 수 없다. 이것을 만족 불가능(unsatisfiable)이라 한다. 가정의 집합 $\Gamma$ 에서 $\varphi$ 가 따라 나온다는 것은 $\Gamma$ 에 $\lnot\varphi$ 를 더한 집합이 만족 불가능하다는 것과 같다. 그래서 $\varphi$ 를 직접 유도하는 대신 $\lnot\varphi$ 를 넣고 빈 식을 찾는다.

1차 논리에서는 리터럴이 글자 그대로 반대인 경우가 드물다. $P(x)$ 와 $\lnot P(f(a))$ 는 $x$ 에 $f(a)$ 를 넣으면 반대가 된다. 그 대입을 찾는 절차가 규칙에 함께 들어간다.

# 정의

## 절

**리터럴(literal)** 은 원자식(atomic formula)이나 그 부정이고, **절(clause)** 은 리터럴의 논리합이다. 절들의 논리곱을 **논리곱 표준형(conjunctive normal form)** 이라 하고, 리터럴이 없는 절을 **빈 절(empty clause)** 이라 하며 $\square$ 로 적고 거짓으로 해석한다. 절 집합은 그 절들의 논리곱으로 읽고, 1차 논리의 절에 나오는 변수는 모두 전칭 한정된 것으로 읽는다. 개요의 세 문장은 절 $p\lor q$, $\lnot p$, $\lnot q$ 이고, 셋의 논리곱 $(p\lor q)\land\lnot p\land\lnot q$ 는 논리곱 표준형이다.

## 결의 규칙

절 $C$, $D$ 는 빈 절일 수도 있고 $\ell$ 은 리터럴이다. 명제 수준에서는 절 $C\lor\ell$ 과 $D\lor\lnot\ell$ 에서 $C\lor D$ 를 유도하고, $C\lor D$ 를 두 절의 **결의식(resolvent)** 이라 한다. 직관 절의 $p\lor q$ 와 $\lnot p\lor r$ 은 $\ell=p$ 로 결의식 $q\lor r$ 을 준다. 개요의 $q$ 와 $\lnot q$ 는 $C$, $D$ 가 모두 비어 있어 결의식이 $\square$ 다.

1차 논리에서는 대입을 끼운다. 대입(substitution) $\theta$ 는 변수마다 항을 정해 주는 사상이고, $L\theta$ 는 $L$ 의 변수를 $\theta$ 가 정한 항으로 바꾼 식이다. 같게 만드는 대입을 찾는 일은 아래 단일화 절에서 정의한다. 절 $C$ 에서 리터럴 $L_1,\dots,L_m$ 을, 절 $D$ 에서 리터럴 $\lnot L'\_1,\dots,\lnot L'\_n$ 을 고른다. 원자식 $L_1,\dots,L_m,L'\_1,\dots,L'\_n$ 을 모두 같게 만드는 가장 일반적인 단일화자 $\theta$ 가 있으면, $C$ 와 $D$ 에서 고른 리터럴을 뺀 나머지의 논리합에 $\theta$ 를 적용한 절을 유도한다[^2]. 두 절의 변수 이름은 미리 서로 다르게 바꾼다. 여기서 $f$ 는 1항 함수 기호, $a$ 는 상수 기호라 하면, 절 $P(x)\lor Q(x)$ 와 $\lnot P(f(a))$ 는 $\theta=\lbrace x\mapsto f(a)\rbrace$ 로 결의식 $Q(f(a))$ 를 준다.

양쪽에서 리터럴을 하나씩만 지우는 규칙을 이항 결의(binary resolution)라 한다. 이항 결의만으로는 완전성이 깨진다. 절 $P(x)\lor P(y)$ 와 $\lnot P(u)\lor\lnot P(v)$ 는 함께 만족 불가능이지만, 이항 결의식은 늘 리터럴 둘을 가져 빈 절에 닿지 않는다[^3]. 그래서 이항 결의를 쓸 때는 한 절 안의 리터럴 여럿을 단일화해 하나로 합치는 인자화(factoring)를 함께 쓴다.

## 단일화

**항(term)** 의 쌍 여럿을 같게 만드는 대입을 **단일화자(unifier)** 라 하고, 단일화자를 찾는 일을 **단일화(unification)** 라 한다. 단일화자가 있으면 가장 일반적인 단일화자(most general unifier)가 있고, 다른 모든 단일화자는 그것에 대입을 더 합성한 것이다. 항의 구조를 따라 내려가며 변수와 항을 짝짓는 절차가 그것을 계산하거나 없음을 알린다. 이 절차가 Robinson 의 단일화 알고리즘(unification algorithm)이다[^2].

$P(x,f(y))$ 와 $P(g(z),f(a))$ 의 가장 일반적인 단일화자는 $\lbrace x\mapsto g(z),\thinspace y\mapsto a\rbrace$ 다. $\lbrace x\mapsto g(a),\thinspace y\mapsto a,\thinspace z\mapsto a\rbrace$ 도 단일화자이고, 앞의 것에 $\lbrace z\mapsto a\rbrace$ 를 합성한 것이다. $P(x)$ 와 $P(f(x))$ 는 $x$ 가 $f(x)$ 안에 나타나므로 단일화자가 없다. 변수를 그 변수가 든 항과 짝짓지 못하게 하는 이 확인을 출현 검사(occurs check)라 한다.

# 성질

## 건전성

결의식은 두 절의 논리적 귀결이다. 두 절을 만족하는 해석(interpretation)에서 $\ell$ 이 참이면 $D\lor\lnot\ell$ 에서 $D$ 가 참이고, $\ell$ 이 거짓이면 $C\lor\ell$ 에서 $C$ 가 참이다. 어느 쪽이든 $C\lor D$ 가 참이다. 1차 논리에서는 전칭 한정된 절에 대입을 넣은 것도 귀결이므로 같은 논법이 통한다.

## 반박 완전성

절 집합이 만족 불가능이면 위의 결의 규칙(또는 이항 결의와 인자화)으로 빈 절이 유도된다.

증명은 다음과 같다. 명제 수준에서는 나타나는 명제 변수(propositional variable)의 개수에 대한 귀납이다. 명제 변수 $p$ 를 하나 고른다. $p$ 를 가진 절과 $\lnot p$ 를 가진 절의 짝마다 결의식을 만들고, $p$ 도 $\lnot p$ 도 없는 원래 절을 더해 집합 $S'$ 를 만든다. $S'$ 를 만족하는 진리값 배정 $v$ 가 있다고 하자. $v$ 에서 $p$ 를 가진 절 $C\lor p$ 가운데 $C$ 가 거짓인 것이 있으면 $p$ 를 참으로 둔다. 이때 $\lnot p$ 를 가진 절 $D\lor\lnot p$ 마다 결의식 $C\lor D$ 가 참이므로 $D$ 가 참이다. 그런 절이 없으면 $p$ 를 거짓으로 둔다. 어느 쪽이든 원래 집합이 만족되므로, 원래 집합이 만족 불가능이면 $S'$ 도 만족 불가능이다. $S'$ 에는 명제 변수가 하나 적으므로 귀납 가정으로 빈 절이 유도된다.

1차 논리에서는 절에 변수가 없는 항만 넣은 것, 곧 기본 사례(ground instance)를 쓴다. [Herbrand 정리](herbrand-theorem.md)로 만족 불가능한 절 집합에서 만족 불가능한 기본 사례의 유한 집합을 얻는다. 그 명제 수준 유도의 각 단계를 들어 올림 보조정리(lifting lemma)로 변수가 있는 절의 결의 단계로 바꾼다. 이 보조정리는 가장 일반적인 단일화자와 여러 리터럴을 한 번에 지우는 규칙을 쓴다.

이 정리는 반박에만 쓰인다. 결의법은 귀결을 직접 유도하는 데는 완전하지 않다. 절 $p$ 하나에서 $p\lor q$ 는 귀결이지만, 결의할 짝이 없어 결의법으로는 유도되지 않는다. 그래서 증명하려는 식의 부정을 넣고 빈 절을 찾는다.

## 전처리

1차 논리식을 절 집합으로 옮기는 절차는 네 단계다.

1. [한정사 표준형](prenex-normal-form.md)으로 옮긴다.
2. 존재 한정사를 함수 기호로 바꿔 Skolem 표준형(Skolem normal form)으로 만든다.
3. 한정사를 뺀 부분인 모체(matrix)를 논리곱 표준형으로 바꾼다.
4. 전칭 한정사를 떼고 절만 남긴다.

예를 들어 $\forall x\thinspace\exists y\thinspace(P(x)\to Q(x,y))$ 는 2 단계에서 $\forall x\thinspace(P(x)\to Q(x,f(x)))$ 가 되고, 3, 4 단계를 거치면 절 $\lnot P(x)\lor Q(x,f(x))$ 하나가 남는다.

Skolem 표준형은 원래 식과 동치가 아니지만, 원래 식이 만족 가능할 때 그리고 그때만 만족 가능하다. 반박은 만족 불가능성만 보므로 2 단계가 반박을 바꾸지 않는다.

## 증명 길이의 하한

결의법의 반박은 짧다고 보장되지 않는다. 비둘기 $n+1$ 마리를 구멍 $n$ 개에 한 구멍에 많아야 한 마리씩 넣을 수 있다는 진술을 절 집합으로 적는다. 명제 변수 $p_{ij}$ 는 비둘기 $i$ 가 구멍 $j$ 에 있다는 뜻이다. 비둘기마다 들어갈 구멍이 있다는 절과, 두 비둘기가 같은 구멍에 있지 않다는 절을 모은다. [비둘기집 원리](pigeonhole-principle.md)에 따라 이 집합은 만족 불가능하고, 그 결의 반박에는 절이 $n$ 에 대해 지수적으로 많이 든다[^1]. 그래서 반박 완전성은 반박이 있다는 보장이고, 짧은 반박이 있다는 보장은 아니다.

# 활용

- 만족 가능성 문제(satisfiability problem, SAT)의 해결기 가운데 충돌 주도 절 학습(conflict-driven clause learning, CDCL)을 쓰는 것은 탐색 중에 모순이 나올 때마다 결의법으로 새 절을 만들어 집합에 더한다. [NP-완전성과 Cook–Levin 정리](np-completeness.md)는 SAT 가 NP(nondeterministic polynomial time)-완전임을 보인다.
- 논리 프로그래밍(logic programming)은 절을 프로그램으로 쓰고, 질의의 부정에서 시작하는 결의 유도를 계산으로 쓴다. 부정 기호가 없는 리터럴을 긍정 리터럴(positive literal)이라 한다. 절마다 긍정 리터럴이 많아야 하나인 Horn 절(Horn clause)로 제한하면, 직전 결의식과 프로그램의 절 하나를 결의하는 SLD 결의(SLD resolution)만으로 반박이 완전하다[^4].
- 자동 정리 증명기가 공리와 목표의 부정을 절 집합으로 옮기고 빈 절을 찾는다. 1차 논리의 타당성은 Church 정리(Church's theorem)에 따라 결정 불가능하므로 탐색이 끝나지 않을 수 있다.

[^1]: A. Haken, "The intractability of resolution", *Theoretical Computer Science* **39** (1985), 297–308, DOI 10.1016/0304-3975(85)90144-6. 비둘기집 원리의 결의 반박에 지수 하한을 준다.
[^2]: J. A. Robinson, "A machine-oriented logic based on the resolution principle", *J. ACM* **12** (1965), 23–41, DOI 10.1145/321250.321253.
[^3]: https://www.cs.miami.edu/~geoff/Courses/TPTPSYS/FirstOrder/Saturation.shtml
[^4]: https://en.wikipedia.org/wiki/SLD_resolution

# 연관 문서

## 선수지식

- [한정사 표준형](prenex-normal-form.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #computation #foundations
