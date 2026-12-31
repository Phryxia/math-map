# 호모토피 타입 이론

# 개요

**호모토피 타입 이론(homotopy type theory, HoTT)** 은 두 대상이 같다는 증명 하나하나를 한 점에서 다른 점으로 가는 경로로 보는 수학의 기초 체계다. 원 위의 한 점에서 출발해 제자리로 돌아오는 경로는 감은 횟수에 따라 서로 다르고, 이 체계에서는 그 점이 자기 자신과 같다는 증명이 감은 횟수인 정수만큼 서로 다른 것으로 나타난다. 호모토피 타입 이론은 이런 경로를 증명 보조기로 검사할 수 있는 규칙으로 적고, 동형인 구조를 같은 것으로 취급하는 수학의 관행을 공리 하나로 형식 체계에 넣는다.

# 직관

[Curry–Howard 대응](curry-howard.md)으로 명제를 타입으로, 증명을 그 타입의 항으로 본다. 등식도 [Martin-Löf 타입 이론](martin-lof-type-theory.md)의 등식 타입으로 적는다. $2+2=4$ 를 증명하는 항은 계산 하나다. 자연수는 두 수가 같은지를 계산으로 판정할 수 있고, 그런 타입에서는 등식의 항을 둘 만들어도 둘이 서로 같음을 다시 증명할 수 있다(Hedberg 정리). 등식의 증명이 하나뿐인 타입을 집합이라 한다.

모든 타입이 집합은 아니다. 타입 $A$ 와 $B$ 사이에 서로 역인 함수 $f\colon A\to B$ 와 $g\colon B\to A$ 가 있을 때 $A=B$ 를 증명하려고 한다. 등식도 타입이므로 그 항을 만들어야 한다. 타입 이론의 규칙은 $A$ 와 $B$ 가 같은 꼴로 지어진 경우에만 항을 주고, $f$ 와 $g$ 에서 $A=B$ 의 항을 짓는 규칙은 없다.

서로 역인 함수 쌍에서 나오는 "A 와 B 는 동치다" 의 증명을 모은 타입을 $A\simeq B$ 로 쓴다. 여기서 $A=B$ 는 타입들을 항으로 갖는 타입인 우주 안의 등식이다. $A\simeq B$ 의 항마다 $A=B$ 의 항을 하나 대응시키는 규칙을 공리로 넣은 것이 일가성 공리(univalence axiom)다. 정확한 정의는 정의 절에서 준다.

공리를 넣으면 등식 타입의 항이 여럿이 된다. 두 원소 타입 $\mathbf 2$ 에서 $\mathbf 2\simeq\mathbf 2$ 의 항은 항등사상과 두 원소를 맞바꾸는 사상 둘이므로, $\mathbf 2=\mathbf 2$ 의 항도 둘이다. 등식의 증명이 하나뿐이라는 성질은 더 이상 쓸 수 없다.

항이 여럿인 등식을 경로로 읽으면 위상공간의 셈과 같아진다. $a=\_A b$ 의 항이 경로이고, 두 경로 $p,q$ 사이의 등식 $p=q$ 의 항은 경로를 경로로 옮기는 호모토피(homotopy)다. 경로의 호모토피는 [기본군](fundamental-group.md)에서 정의한다. 이 탑은 끝나지 않고, 한 타입은 점과 경로와 고차 호모토피를 모두 갖춘 대상이 된다.

# 정의

## 등식 타입

타입 $A$ 와 그 항 $a,b$ 에 대해 **등식 타입(identity type)** $a=\_A b$ 를 둔다. 항을 짓는 규칙은 반사성(reflexivity) 하나다.

$$
\mathrm{refl}\_a\colon a=\_A a
$$

$2+2$ 와 $4$ 는 계산으로 같은 항이 되므로 $\mathrm{refl}\_4\colon 2+2=\_{\mathbb N}4$ 다.

아래 식에서 $\prod\_{x\colon A}B(x)$ 는 $x\colon A$ 마다 $B(x)$ 의 항을 주는 함수의 타입이고, $\sum\_{x\colon A}B(x)$ 는 $x\colon A$ 와 $B(x)$ 의 항의 쌍의 타입이다. 등식 타입을 쓰는 규칙은 **경로 유도(path induction)** 이고 J 규칙이라고도 한다. $a$ 를 고정하고 $x\colon A$ 와 $p\colon a=\_A x$ 에 의존하는 타입족 $C(x,p)$ 에 대해, $C(a,\mathrm{refl}\_a)$ 의 항 $c$ 하나를 주면 모든 $x,p$ 에서 $C(x,p)$ 의 항이 나오고, $x$ 가 $a$, $p$ 가 $\mathrm{refl}\_a$ 일 때 그 항은 $c$ 로 계산된다.

$$
\frac{c\colon C(a,\mathrm{refl}\_a)}{\mathrm{J}(c)\colon \prod\_{x\colon A}\prod\_{p\colon a=\_A x}C(x,p)}
$$

$C(x,p)$ 를 $x=\_A a$ 로 두고 $c=\mathrm{refl}\_a$ 를 주면, 경로 $p\colon a=x$ 마다 거꾸로 가는 경로 $x=a$ 가 나온다.

## 동치

함수 $f\colon A\to B$ 가 **동치(equivalence)** 라는 것은 모든 $b\colon B$ 에서 섬유 $\sum\_{a\colon A}(f(a)=\_B b)$ 가 수축 가능하다는 뜻이다. 타입이 **수축 가능(contractible)** 하다는 것은 항 하나와 모든 항이 그것과 같다는 증명을 함께 갖춘 것을 말한다.

$$
\mathrm{isContr}(X)\equiv\sum\_{x\colon X}\prod\_{y\colon X}x=\_X y
$$

두 원소 타입 $\mathbf 2$ 의 원소를 $0,1$ 이라 하고 맞바꾸는 사상을 $s$ 라 하자. $0$ 위의 섬유에는 $(1,\mathrm{refl}\_0)$ 가 있다. $s(a)=0$ 인 $a$ 는 $1$ 뿐이고, $\mathbf 2$ 는 집합이라 $s(1)=0$ 의 증명도 하나뿐이므로 이 섬유는 수축 가능하다. $1$ 위의 섬유도 같으므로 $s$ 는 동치다.

$$
\mathrm{isequiv}(f)\equiv\prod\_{b\colon B}\mathrm{isContr}\Bigl(\sum\_{a\colon A}f(a)=\_B b\Bigr),
\qquad
A\simeq B\equiv\sum\_{f\colon A\to B}\mathrm{isequiv}(f)
$$

## 일가성 공리

$\mathcal U$ 를 타입들을 항으로 갖는 우주(universe)라 하자. 타입족 $C(B,p)\equiv(A\simeq B)$ 에 경로 유도를 쓰고 $\mathrm{refl}\_A$ 자리에 항등 동치를 주면 사상 $\mathrm{idtoeqv}\colon (A=\_{\mathcal U}B)\to(A\simeq B)$ 를 얻는다. **일가성 공리** 는 이 사상이 동치라는 것이다.

$$
\mathrm{isequiv}(\mathrm{idtoeqv})
$$

따라서 $(A=\_{\mathcal U}B)\simeq(A\simeq B)$ 다. $\mathrm{idtoeqv}(\mathrm{refl}\_{\mathbf 2})$ 는 항등사상이고 맞바꿈은 $0$ 을 $1$ 로 보내 항등사상과 다르므로, 맞바꿈에서 온 $\mathbf 2=\_{\mathcal U}\mathbf 2$ 의 항은 $\mathrm{refl}\_{\mathbf 2}$ 와 다르다.

## 타입의 층위

등식 타입이 수축 가능한 타입을 **명제(proposition)** 라 하고, 모든 등식 타입이 명제인 타입을 **집합(set)** 이라 한다. 수축 가능한 타입을 $(-2)$ -타입, 모든 등식 타입이 $n$ -타입인 타입을 $(n+1)$ -타입($(n+1)$-type)이라 하면 명제는 $(-1)$ -타입, 집합은 $0$ -타입이다. 원소 하나인 타입 $\mathbf 1$ 의 두 항은 모두 유일한 원소와 같아 그 사이의 등식 타입이 수축 가능하므로 $\mathbf 1$ 은 명제이고, 자연수 타입은 직관 절의 Hedberg 정리로 집합이다.

$$
\mathrm{isProp}(A)\equiv\prod\_{a,b\colon A}\mathrm{isContr}(a=\_A b),
\qquad
\mathrm{isSet}(A)\equiv\prod\_{a,b\colon A}\mathrm{isProp}(a=\_A b)
$$

# 성질

## 함수 외연성

**정리.** 일가성 공리에서 함수 외연성이 따라온다. 즉 $f,g\colon A\to B$ 가 모든 점에서 같으면 $f=g$ 다.

증명의 요지. 일가성에서 "동치와 합성하는 사상은 동치다" 를 얻고, 이것으로 수축 가능한 타입들의 곱이 수축 가능하다는 약한 함수 외연성을 보인 뒤, 그것을 함수 외연성으로 올린다.

## UIP 의 배제

**정리.** 일가성 공리는 등식 증명의 유일성(uniqueness of identity proofs, UIP)과 양립하지 않는다.

$\mathbf 2=\_{\mathcal U}\mathbf 2$ 의 항이 둘이고 그 둘이 서로 다른 동치에서 왔으므로 등식 타입이 명제가 아니다. UIP 는 모든 타입을 집합으로 만들므로 두 진술이 함께 성립할 수 없다. $a=\_A a$ 의 모든 항이 $\mathrm{refl}\_a$ 와 같다는 공리 K(axiom K)는 UIP 와 동치이므로 같은 이유로 쓸 수 없다.

## 모형

**정리.** 일가성 공리를 만족하는 모형이 존재한다.

단순집합의 [Kan 복합체](kan-complexes.md)로 타입을 해석하면 등식 타입이 경로 공간이 되고 일가성이 성립한다[^2]. 타입을 집합으로 해석하는 표준 모형에서 등식 타입은 비었거나 한 점이므로 $\mathbf 2=\_{\mathcal U}\mathbf 2$ 는 한 점인데, $\mathbf 2\simeq\mathbf 2$ 는 두 점이라 일가성이 거짓이다. 두 모형이 함께 있으므로 일가성은 독립이다.

## 원의 기본군

**정리.** [고차 귀납 타입](higher-inductive-types.md)으로 정의한 원 $S^1$ 에 대해 $\pi_1(S^1)\cong\mathbb Z$ 다.

$S^1$ 은 점 $\mathrm{base}$ 와 경로 $\mathrm{loop}\colon \mathrm{base}=\mathrm{base}$ 로 생성한다. $\mathrm{base}$ 위의 섬유가 $\mathbb Z$ 이고 $\mathrm{loop}$ 를 따라 $n\mapsto n+1$ 로 도는 타입족을 일가성으로 짓는다. 이 타입족으로 $\mathrm{base}=\mathrm{base}$ 에서 $\mathbb Z$ 로 가는 부호화 함수와 그 역인 복호화 함수를 지어 서로 역임을 보이면 등식 타입이 $\mathbb Z$ 와 동치다[^3]. 위상공간의 기본군 계산에서 쓰는 [덮개공간](covering-spaces.md) 논증을 타입 이론 안에서 그대로 수행한 것이다.

# 활용

- **구조의 불변성.** 동형인 두 구조는 일가성으로 같아지므로 한쪽에서 증명한 성질이 다른 쪽으로 그대로 옮겨 간다. 집합론 안에서 동형 사상을 따라 성질을 옮기는 작업을 생략한다.
- **증명 보조기.** Agda 와 Coq 의 일가성 라이브러리가 이 체계로 수학을 형식화한다. 군, 환, 위상공간의 정의를 동형까지만 지정하고도 등식을 쓸 수 있다.
- **[합성 호모토피론](synthetic-homotopy-theory.md).** [호모토피군](homotopy-groups.md)의 계산을 공간 없이 타입 이론 안에서 한다. [Freudenthal 매달기 정리](freudenthal-suspension.md)와 $\pi\_{n}(S^n)\cong\mathbb Z$ 도 이 방식으로 증명된다.
- **계산 규칙으로서의 일가성.** [입방체 타입 이론](cubical-type-theory.md)은 구간 대상을 원시로 넣어 일가성을 공리가 아니라 계산되는 항으로 만든다. 공리로 둔 항은 계산 규칙이 없어, 자연수 타입의 닫힌 항이 수 하나로 계산된다는 표준성(canonicity)이 깨진다.

[^2]: C. Kapulkin, P. L. Lumsdaine, "The simplicial model of univalent foundations (after Voevodsky)", Journal of the European Mathematical Society 23 (2021) — 단순집합 Kan 복합체 모형에서 일가성의 성립. https://arxiv.org/abs/1211.2851
[^3]: D. R. Licata, M. Shulman, "Calculating the fundamental group of the circle in homotopy type theory", arXiv:1301.3443 (2013) — 부호화-복호화 논법으로 π₁(S¹) ≅ Z 를 증명한다. https://arxiv.org/abs/1301.3443

# 연관 문서

## 선수지식

- [Martin-Löf 타입 이론](martin-lof-type-theory.md)

## 더 알아보기

- [고차 귀납 타입](higher-inductive-types.md)
- [입방체 타입 이론](cubical-type-theory.md)

#foundations #logic #algebraic_topology #category_theory
