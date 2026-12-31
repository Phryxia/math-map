# 구조적 집합론

# 개요

**구조적 집합론(structural set theory)** 은 원소가 자기가 속한 집합 밖에서는 정체를 갖지 않는 집합론이다. 원소는 한 집합 안에서만 다른 원소와 같은지 다른지를 묻고, 수학은 집합과 [함수](functions.md)와 합성으로 적는다. 자연수를 [집합](sets.md)으로 만드는 방식을 보면 이 설계가 왜 필요한지 보인다. von Neumann 방식은 $0=\varnothing$, $n+1=n\cup\lbrace n\rbrace$ 로 두어 $3=\lbrace 0,1,2\rbrace$ 이고 $1\in 3$ 이 참이다. Zermelo 방식은 $n+1=\lbrace n\rbrace$ 로 두어 $3=\lbrace 2\rbrace$ 이고 $1\in 3$ 이 거짓이다[^1]. 두 방식 모두 자연수의 정리를 똑같이 증명하므로 $1\in 3$ 은 자연수의 성질이 아니라 만드는 방식의 흔적이다. 구조적 집합론은 서로 다른 집합의 원소를 견주는 문장을 문법에서 빼서 이런 물음을 적을 수 없게 한다.

# 직관

[ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel 집합론에 [선택공리](axiom-of-choice.md)를 더한 것)에서는 모든 것이 집합이고 원소도 집합이다. 그래서 $1\in 3$ 같은 물음을 던질 수 있고, 자연수를 어떻게 만들었느냐에 따라 답이 달라진다. [수학적 구조주의](mathematical-structuralism.md)는 이런 물음이 수학의 내용이 아니라고 본다.

유리수에서도 같은 일이 생긴다. ZFC 에서 $\mathbb Q$ 를 정수 쌍의 [동치관계](equivalence-relations.md)에 대한 동치류로 만들면 정수 $2$ 와 유리수 $2/1$ 은 서로 다른 집합이고 $\mathbb Z\subseteq\mathbb Q$ 가 거짓이다. 정수 자리에 정수를 그대로 넣도록 다시 만들면 참이 된다. 수학에서 쓰는 명제는 어느 쪽에서나 같으므로 $\mathbb Z\subseteq\mathbb Q$ 의 참거짓은 만드는 방식에만 달려 있다.

구조적 관점에서는 $A$ 로 들어오는 함수와 $A$ 에서 나가는 함수로 $A$ 를 안다. 원소도 함수로 쓴다. 한 점 집합 $1$ 에서 $A$ 로 가는 함수 $1\to A$ 가 $A$ 의 원소다. [범주](category.md)의 말로 함수를 화살표(arrow)라 부른다. 원소는 한 집합에 딸린 화살표이므로 $A$ 의 원소가 $B$ 의 원소와 같은지 묻는 문장을 만들 수 없다. 대상끼리의 상등을 쓰지 않는 의존 타입 언어로 적은 문장은 동형인 두 대상 사이에서 참거짓이 같다[^2].

# 정의

## 질료적 집합론과 구조적 집합론

**질료적 집합론(material set theory)** 은 $\in$ 을 아무 두 대상 사이에 쓸 수 있는 원시 관계로 두는 체계다. ZFC 와, 원소이면서 집합이 아닌 원자(atom)를 허용하는 ZFA 가 여기에 든다[^3]. ZFC 에서 von Neumann 방식으로 $3$ 을 만들면 $1\in 3$ 이 참인 문장이다.

**구조적 집합론** 에서는 원소가 하나의 집합에 딸리고, 상등은 같은 집합의 두 원소 사이에서만 묻는다[^3]. 체계마다 원시 개념이 다르다. ETCS 는 집합, 함수, 합성을 원시 개념으로 두고 원소를 함수 $1\to A$ 로 정의한다. 원소를 원시 개념으로 두는 구조적 체계도 있다. ETCS 에서 $\mathbb N$ 의 원소 $2$ 는 함수 $1\to\mathbb N$ 이고 $1\in 3$ 은 문장으로 적을 수 없다.

## ETCS

**ETCS(elementary theory of the category of sets)** 는 Lawvere 가 1964 년에 제시한, 집합과 함수의 범주를 공리로 적은 체계다[^4]. 다음 공리를 둔다[^4].

1. 함수의 합성은 결합법칙을 따르고, 집합마다 항등 함수가 있다.
2. 한 점 집합 $1$ 이 있다. 곧 모든 집합 $A$ 에서 $1$ 로 가는 함수가 꼭 하나 있다.
3. 원소가 없는 집합 $0$ 이 있다.
4. 두 집합의 곱 $A\times B$ 가 있다.
5. 함수 집합 $B^A$ 가 있다. 곱과 함수 집합을 갖춘 범주를 [데카르트 닫힌 범주](cartesian-closed-categories.md)라 한다.
6. 부분집합의 역상이 있다. 부분집합(subset), 곧 부분대상(subobject)은 $A$ 로 들어가는 단사 함수로 적는다.
7. 부분집합 분류자(subset classifier) $\Omega=\lbrace\top,\bot\rbrace$ 가 있다. $A$ 의 부분집합과 함수 $A\to\Omega$ 가 일대일로 대응한다.
8. 자연수 집합(natural numbers object) $\mathbb N$ 이 있다. 원소 $0:1\to\mathbb N$ 과 함수 $s:\mathbb N\to\mathbb N$ 을 가지고, 어떤 집합 $X$ 의 원소 $x:1\to X$ 와 함수 $t:X\to X$ 가 주어지면 $f\circ 0=x$, $f\circ s=t\circ f$ 인 함수 $f:\mathbb N\to X$ 가 꼭 하나 있다.
9. 원소가 함수를 정한다. 곧 $f,g:A\to B$ 가 모든 원소 $a:1\to A$ 에서 $f\circ a=g\circ a$ 이면 $f=g$ 다.
10. 모든 전사 함수 $p:A\to B$ 에 $p\circ q=\mathrm{id}\_B$ 인 함수 $q:B\to A$ 가 있다. 이것이 선택공리에 해당한다.

공리 7 의 대응은 다음과 같다. $\lbrace 0,1,2\rbrace$ 의 부분집합 $\lbrace 0,2\rbrace$ 는 $0$ 과 $2$ 를 $\top$ 로, $1$ 을 $\bot$ 로 보내는 함수 $\lbrace 0,1,2\rbrace\to\Omega$ 에 대응한다. 거꾸로 함수 $\chi:A\to\Omega$ 가 주어지면 $\top$ 의 역상이 부분집합이다.

## 일가성 공리

[호모토피 타입 이론](homotopy-type-theory.md)에는 타입들의 타입인 우주(universe) $\mathcal U$ 가 있다. $A,B:\mathcal U$ 에 대해 $A=B$ 는 두 타입이 같다는 증명들의 타입, 곧 동일성 타입(identity type)이고, $\mathrm{refl}\_A:A=A$ 는 반사성이 주는 증명이다. $A\simeq B$ 는 $A$ 와 $B$ 사이의 동치(equivalence), 곧 역함수를 가진 함수들의 타입이다. $\mathrm{refl}\_A$ 를 항등 함수로 보내는 사상

$$
\mathrm{idtoeqv}:(A=B)\thinspace\longrightarrow\thinspace(A\simeq B)
$$

이 있다. **일가성 공리(univalence axiom)** 는 이 사상이 동치라는 공리다[^5].

원소 둘인 타입 $\mathbf 2$ 를 예로 든다. $\mathbf 2\simeq\mathbf 2$ 에는 항등 함수와, 두 원소를 맞바꾸는 함수가 있다. 일가성 공리는 이 둘을 $\mathbf 2=\mathbf 2$ 의 서로 다른 두 원소로 옮긴다. 하나는 $\mathrm{refl}$ 이고 다른 하나는 맞바꿈에서 온 것이다[^5]. 그래서 타입끼리의 상등은 참이냐 거짓이냐로 끝나지 않고, 어떻게 같은지를 담는다.

# 성질

## ETCS 와 토포스

[토포스](topos-theory.md)(elementary topos)는 유한 극한(finite limit)을 가지고, 데카르트 닫혀 있고, 부분대상 분류자를 가진 범주다. 자연수 대상은 토포스의 정의에 들지 않는다[^6]. ETCS 의 범주는 토포스이고, 여기에 자연수 대상, 공리 9 의 "원소가 함수를 정한다"(well-pointed), 공리 10 의 선택이 더해진다[^4][^6].

## 일가성과 동치

일가성 공리 아래에서 동치인 두 타입 $A\simeq B$ 는 $A=B$ 를 주므로, 타입에 대한 어떤 성질 $P$ 도 $P(A)$ 에서 $P(B)$ 로 옮겨진다. 구조적 성질이 동형사상으로 보존된다는 관찰이 메타 수준의 관찰이 아니라 체계 안의 정리가 된다. 옮겨지는 것은 동치인 타입 사이이고, 동치가 아닌 두 타입 사이에서는 아무것도 옮겨지지 않는다.

## ETCS 와 ZFC 의 힘

ETCS 는 ZFC 보다 약하다. ETCS 는 유계 분리(Δ₀ separation)와 선택을 가진 Zermelo 집합론 BZC 와 같은 세기다[^4]. BZC 에는 치환 공리꼴(axiom schema of replacement)이 없고, 분리 공리꼴도 모든 한정사가 유계인 식으로 제한된다[^2][^4].

ETCS 에 치환에 대응하는 공리를 더하면 ZFC 와 쌍방향으로 해석 가능(bi-interpretable)하다[^4]. 한쪽의 모형에서 다른 쪽의 모형을 만들고 다시 돌아오면 처음 모형과 같은 것을 얻는다는 뜻이다.

| | ZFC | ETCS |
|---|---|---|
| 원시 개념 | 집합, $\in$ | 집합, 함수, 합성 |
| 원소 | 집합 | $1 \to A$ |
| $1 \in 3$ | 적을 수 있고 만드는 방식에 따라 참거짓이 갈린다 | 적을 수 없다 |
| 세기 | ZFC | BZC 와 같고, 치환을 더하면 ZFC 와 쌍방향 해석 가능 |
| 편한 영역 | 큰 기수, 누적 위계(cumulative hierarchy) | 범주론적 서술 |

## 동형 불변성

대상끼리의 상등을 쓰지 않는 의존 타입 언어로 적은 구조적 문장은 동형인 대상 사이에서 참거짓이 같다[^2]. $1\in 3$ 처럼 서로 다른 집합의 원소를 견주는 문장은 이 언어에 없다.

ZFC 의 언어로는 동형사상이 보존하지 않는 문장도 쓸 수 있다. 그래서 ZFC 안에서는 어떤 문장이 구조적인지를 문장마다 따로 따져야 한다.

## 일가성과 배중률

모든 타입에 대한 배중률은 일가성 공리와 모순이다. 명제, 곧 원소가 많아야 하나인 타입에만 배중률을 두면 일가성 공리와 함께 무모순이다[^7].

[입방체 타입 이론](cubical-type-theory.md)(cubical type theory)은 일가성을 공리로 덧붙이지 않고 이론 안에서 증명되는 정리로 얻으며, 그 증명이 계산된다[^8]. 공리로 덧붙인 일가성은 계산 규칙이 없어, 일가성으로 옮긴 항을 계산하면 공리에서 멈춘다.

## 구현 사이의 이전

형식 증명에서는 같은 대상의 여러 구현을 오간다. 자연수를 단항 표현과 이진 표현으로 쓰고, [행렬](matrices.md)을 리스트의 리스트로도 함수로도 쓴다. 한 구현에서 증명한 성질을 다른 구현으로 옮기는 일을 증명 이전(proof transfer)이라 한다. Coq 의 Trocq 는 일가성을 가정하지 않는 체계에서 이 이전을 자동으로 하는 도구다[^9].

## 세 체계의 쓰임

집합론의 독립성 현상과 [큰 기수](large-cardinals.md)는 ZFC 의 누적 위계 위에서 연구한다. 구조적 집합론과 일가성은 동형인 대상을 가르지 않는 언어를 준다. ETCS 에 치환을 더한 체계와 ZFC 는 쌍방향으로 해석 가능하므로, 두 기초 가운데 어느 쪽을 골라도 증명되는 정리는 같다[^4].

# 활용

- 형식 체계를 고를 때 그 체계가 무엇을 적을 수 없는지 본다. $1\in 3$ 을 적을 수 없는 체계는 그 물음을 걸러 낸 것이다.
- 증명 보조 도구는 기초에 따라 구현 사이의 이전을 다르게 처리한다. 일가성을 갖춘 입방체 타입 이론에서는 이전이 상등의 대입이고, 그렇지 않은 체계에서는 Trocq 같은 도구가 이전을 만든다.
- ETCS 는 집합의 범주 하나를 공리로 적었다. 토포스 이론은 이 공리에서 선택과 well-pointed 조건을 빼고 같은 언어로 다른 범주들을 다룬다.

[^1]: Stanford Encyclopedia of Philosophy 의 수학적 구조주의 항목. von Neumann 과 Zermelo 의 두 자연수 구성과, 1 이 3 의 원소인지가 구성에 따라 갈리는 예를 든다.
[^2]: M. Shulman, arXiv:1808.05204, 3절 보조정리 3.4, 명제 5.1.
[^3]: nLab, "structural set theory", https://ncatlab.org/nlab/show/structural+set+theory
[^4]: T. Leinster, arXiv:1212.6543. 공리 목록과 BZC, ZFC 와의 비교. nLab, "ETCS", https://ncatlab.org/nlab/show/ETCS
[^5]: nLab, "univalence axiom", https://ncatlab.org/nlab/show/univalence+axiom
[^6]: nLab, "topos", https://ncatlab.org/nlab/show/topos
[^7]: F. Nordvall Forsberg, Ohrid HoTT 강의 3, https://personal.cis.strath.ac.uk/fredrik.nordvall-forsberg/ohrid-school-hott2018/ohrid_hott3.pdf
[^8]: arXiv:1611.02108.
[^9]: arXiv:2310.14022.

# 연관 문서

## 선수지식

- [수학적 구조주의](mathematical-structuralism.md)
- [ZFC 공리계](zfc-axioms.md)
- [범주](category.md)

## 더 알아보기

아직 연결한 문서가 없다.

#foundations #set_theory #philosophy_of_math #category_theory
