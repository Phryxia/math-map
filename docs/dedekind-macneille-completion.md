# Dedekind–MacNeille 완비화

# 개요

**Dedekind–MacNeille 완비화(Dedekind–MacNeille completion)** 는 [부분순서](partial-orders.md) 집합을 원래 순서를 그대로 지닌 채 담는 가장 작은 완비 격자(complete lattice)다. 유리수 집합에서 $q^2\lt 2$ 인 유리수 $q$ 전체는 위로 유계인데 가장 작은 상계가 없고, 서로 비교되지 않는 두 원소 $a,b$ 만으로 된 집합에서는 $a$ 와 $b$ 의 상한이 없다. 이 구성은 모자란 상한과 하한을 원래 원소 아래에 놓인 원소의 집합으로 만들어 채우고, 이미 있던 상한과 하한은 건드리지 않는다. 유리수에 이 구성을 하면 양 끝에 $\pm\infty$ 를 붙인 실수가 나온다.

# 직관

서로 비교되지 않는 두 원소 $a,b$ 의 집합 $P=\lbrace a,b\rbrace$ 를 본다. 상한과 하한이 모두 있게 하려면 원소를 더해야 하고, 될 수 있으면 적게 더하고 싶다.

더할 원소 $x$ 를 원래 원소로만 적는 방법이 있다. $x$ 아래에 오는 원래 원소의 집합을 $x$ 의 이름으로 쓰는 것이다. $a$ 와 $b$ 의 상한이 될 원소의 이름은 $\lbrace a,b\rbrace$ 이고, 하한이 될 원소의 이름은 $\varnothing$ 이다. 원래 원소 $a$ 의 이름은 $\lbrace a\rbrace$ 다.

모든 부분집합이 이름이 될 수 있지는 않다. 유리수 $\mathbb Q$ 에서 이름 $A$ 가 원소 $x$ 아래의 유리수 전체를 뜻하려면, $A$ 의 상계 전체가 정확히 $x$ 이상의 유리수이고, 그 상계들의 하계 전체가 다시 $A$ 로 돌아와야 한다. 예를 들어 다음과 같다.

- $A=\lbrace q: q\le 0\rbrace$ 의 상계는 $\lbrace q: q\ge 0\rbrace$ 이고, 그 하계는 다시 $A$ 다. 이 이름은 원래 원소 $0$ 이다.
- $A=\lbrace q: q\lt 0\rbrace$ 의 상계도 $\lbrace q: q\ge 0\rbrace$ 이고, 그 하계는 $\lbrace q: q\le 0\rbrace$ 이다. $A$ 로 돌아오지 않으므로 이 이름은 쓰지 않는다. 쓰면 $0$ 과 구별되지 않는 원소가 하나 더 생긴다.
- $A=\lbrace q: q\le 0\rbrace\cup\lbrace q: q^2\lt 2\rbrace$ 의 상계는 $q\gt 0$ 이고 $q^2\gt 2$ 인 유리수이고, 그 하계는 다시 $A$ 다. 이 $A$ 는 어떤 유리수 아래의 집합도 아니므로 새 원소가 되고, 그것이 $\sqrt 2$ 다.

상계를 취하고 다시 하계를 취해 제자리로 오는 집합만 이름으로 쓰면, 이름들은 포함으로 순서를 이루고 모든 상한과 하한이 생긴다.

# 정의

## 상계 집합과 하계 집합

부분순서 집합 $(P,\le)$ 의 부분집합 $A$ 에 대해 다음과 같이 둔다.

$$
A^u=\lbrace x\in P:\forall a\in A,\thinspace a\le x\rbrace,\qquad A^l=\lbrace x\in P:\forall a\in A,\thinspace x\le a\rbrace
$$

$A^u$ 를 $A$ 의 상계 집합, $A^l$ 을 하계 집합이라 한다. $A^u$ 에 가장 작은 원소가 있으면 그것이 $A$ 의 상한이고, 하한도 같은 식으로 $A^l$ 의 가장 큰 원소다. 모든 부분집합이 상한과 하한을 가지는 부분순서 집합이 완비 격자이고, [Galois 연결](galois-connections.md) 문서가 정의한다. $P=\lbrace a,b\rbrace$ 에서 $\lbrace a,b\rbrace^u=\varnothing$ 이고 $\varnothing^l=P$ 다. 공집합에는 모든 원소가 상계이자 하계이기 때문이다.

## 절단

$(A^u)^l=A$ 인 부분집합 $A\subseteq P$ 를 $P$ 의 **절단(cut)** 이라 한다. $B=A^u$ 로 두면 $A=B^l$ 이므로, 절단을 $B$ 가 $A$ 의 상계 전체이고 $A$ 가 $B$ 의 하계 전체인 쌍 $(A,B)$ 로 적기도 한다.

$P=\lbrace a,b\rbrace$ 의 네 부분집합을 모두 확인한다.

| $A$ | $A^u$ | $(A^u)^l$ | 절단인가 |
| --- | --- | --- | --- |
| $\varnothing$ | $\lbrace a,b\rbrace$ | $\varnothing$ | 그렇다 |
| $\lbrace a\rbrace$ | $\lbrace a\rbrace$ | $\lbrace a\rbrace$ | 그렇다 |
| $\lbrace b\rbrace$ | $\lbrace b\rbrace$ | $\lbrace b\rbrace$ | 그렇다 |
| $\lbrace a,b\rbrace$ | $\varnothing$ | $\lbrace a,b\rbrace$ | 그렇다 |

## 완비화

$P$ 의 절단 전체를 포함관계로 순서 지은 집합을 $\mathrm{DM}(P)$ 로 쓰고 $P$ 의 **Dedekind–MacNeille 완비화** 라 한다. 원소 $x\in P$ 는 다음 절단으로 보낸다.

$$
\varphi(x)={\downarrow}x=\lbrace y\in P: y\le x\rbrace
$$

$({\downarrow}x)^u$ 는 $x$ 이상인 원소 전체이고, 그 하계 전체가 다시 ${\downarrow}x$ 이므로 ${\downarrow}x$ 는 절단이다. $y\le x$ 와 ${\downarrow}y\subseteq{\downarrow}x$ 가 같으므로 $\varphi$ 는 순서를 지키고 되돌리는 매장(order embedding)이다.

$P=\lbrace a,b\rbrace$ 이면 위 표에서 $\mathrm{DM}(P)=\lbrace\varnothing,\lbrace a\rbrace,\lbrace b\rbrace,\lbrace a,b\rbrace\rbrace$ 이고, $\varphi(a)=\lbrace a\rbrace$, $\varphi(b)=\lbrace b\rbrace$ 다. 원래 두 원소에 최소 원소 $\varnothing$ 과 최대 원소 $\lbrace a,b\rbrace$ 가 더해졌다. 서로 비교되지 않는 원소를 둘 이상 모아도 같은 일이 일어나, 최소 원소와 최대 원소 하나씩만 더해진다.[^1]

이 구성은 MacNeille 가 1937년 처음 정의했고, 이름은 유리수에서 실수를 만든 Dedekind 의 절단에서 왔다.[^1]

# 성질

## 완비 격자

$\mathrm{DM}(P)$ 는 완비 격자다. 절단의 모임 $\lbrace A\_i\rbrace$ 의 하한과 상한은 다음과 같다.

$$
\bigwedge\_i A\_i=\bigcap\_i A\_i,\qquad \bigvee\_i A\_i=\Bigl(\bigl(\textstyle\bigcup\_i A\_i\bigr)^u\Bigr)^l
$$

$P$ 의 부분집합 전체를 포함으로 순서 지은 집합을 $\mathcal P(P)$ 라 하면, $A\mapsto A^u$ 와 $B\mapsto B^l$ 은 $\mathcal P(P)$ 에서 자기 자신으로 가는 반변 Galois 연결이다. $B\subseteq A^u$ 와 $A\subseteq B^l$ 은 둘 다 $A$ 의 모든 원소가 $B$ 의 모든 원소 이하라는 같은 말이기 때문이다. 그래서 $A\mapsto(A^u)^l$ 은 폐포 연산이고, 절단은 그 닫힌 원소다. Galois 연결 문서의 닫힌 원소의 격자 절에 따라 닫힌 원소는 완비 격자를 이루고, 하한은 교집합 그대로, 상한은 합집합을 닫은 것이다.

$\mathbb Q$ 에서 $\sqrt 2$ 보다 작은 유리수 $r$ 마다 절단 ${\downarrow}r$ 을 잡고 합집합을 닫으면 직관 절의 $\sqrt 2$ 가 나온다. 합집합 $\lbrace q: q\lt\sqrt 2\rbrace$ 가 이미 닫혀 있기 때문이다.

## 조밀성

$\mathrm{DM}(P)$ 의 모든 절단 $A$ 는 원래 원소의 상한이자 원래 원소의 하한이다.

$$
A=\bigvee\_{a\in A}{\downarrow}a=\bigwedge\_{b\in A^u}{\downarrow}b
$$

이 성질을 $\varphi(P)$ 가 $\mathrm{DM}(P)$ 에서 **상한 조밀(join-dense)** 하고 **하한 조밀(meet-dense)** 하다고 말한다.[^1]

앞의 등식은 이렇게 나온다. 절단은 아래로 닫혀 있어 $a\in A$ 이고 $y\le a$ 이면 $y\in A$ 이므로 $\bigcup\_{a\in A}{\downarrow}a=A$ 이고, $A$ 가 이미 닫혀 있으므로 닫아도 $A$ 다. 뒤의 등식은 $\bigcap\_{b\in A^u}{\downarrow}b$ 가 $A^u$ 의 하계 전체, 곧 $(A^u)^l=A$ 라는 데서 나온다.

## 있던 상한과 하한의 보존

$P$ 에서 부분집합 $S$ 의 상한 $s=\bigvee S$ 가 있으면 $\mathrm{DM}(P)$ 에서도 $\bigvee\_{x\in S}{\downarrow}x={\downarrow}s$ 다. 하한도 같다.

$\bigcup\_{x\in S}{\downarrow}x$ 의 상계는 $S$ 의 상계와 같고, $S$ 의 상계 전체는 $s$ 이상인 원소 전체다. 그 하계 전체가 ${\downarrow}s$ 이므로 합집합을 닫으면 ${\downarrow}s$ 다. 하한 $t=\bigwedge S$ 가 있으면 $\bigcap\_{x\in S}{\downarrow}x$ 는 $S$ 의 하계 전체이고 이것이 ${\downarrow}t$ 다.

그래서 $P$ 가 이미 격자이면 $\varphi$ 는 격자 준동형이다. 직관 절의 $\mathbb Q$ 에서 $\max(1,2)=2$ 같은 상한은 완비화 안에서도 그대로다.

## 가장 작은 완비화

완비 격자 $L$ 과 순서 매장 $e\colon P\to L$ 이 있으면, $\mathrm{DM}(P)$ 를 $L$ 에 순서 매장으로 넣으면서 $\varphi$ 를 $e$ 로 옮기는 사상이 있다. 이 뜻에서 $\mathrm{DM}(P)$ 는 $P$ 를 담는 가장 작은 완비 격자다.[^1]

절단 $A$ 를 $L$ 의 원소 $\bigvee\_L e(A)$ 로 보낸다. 이 사상이 순서를 되돌린다는 것만 보이면 된다. $\bigvee\_L e(A)\le\bigvee\_L e(A')$ 이라 하자. $a\in A$ 와 $b\in A'^u$ 를 잡으면 $e(a)\le\bigvee\_L e(A')\le e(b)$ 이고, $e$ 가 순서를 되돌리므로 $a\le b$ 다. 따라서 $a\in(A'^u)^l=A'$ 이고 $A\subseteq A'$ 다.

## 이미 완비인 격자

$P$ 가 완비 격자이면 $\varphi$ 는 동형이다. 절단 $A$ 의 상한 $s=\bigvee A$ 가 $P$ 에 있으므로 $A^u$ 는 $s$ 이상인 원소 전체이고 $A=(A^u)^l={\downarrow}s$ 다. 모든 절단이 원래 원소 하나의 아래 집합이므로 더해지는 원소가 없다.

$P$ 가 유한이면 절단이 부분집합이므로 $\mathrm{DM}(P)$ 도 유한이다.

## 보존되지 않는 것

완비화는 분배법칙을 지키지 않을 수 있다. 분배 격자의 완비화가 분배 격자가 아닌 경우가 있고, 모듈러 격자의 완비화가 모듈러가 아닌 경우도 있다.[^1] [순서론의 격자](order-lattices.md)의 분배격자와 모듈러 격자 절이 두 법칙을 정의한다.

# 활용

- [실수](real-numbers.md)의 구성. $\mathrm{DM}(\mathbb Q)$ 는 실수에 $-\infty$ 와 $+\infty$ 를 붙인 집합이다.[^1] 실수 문서의 Dedekind 절단은 공집합과 $\mathbb Q$ 전체를 빼고, 가장 큰 원소가 없는 아래 집합만 쓰는 판본이다. 그래서 $\lbrace q:q\le 0\rbrace$ 대신 $\lbrace q: q\lt 0\rbrace$ 가 $0$ 을 나타낸다.
- 형식 개념 분석(formal concept analysis). 객체와 속성이 모두 $P$ 의 원소이고 "객체 $a$ 가 속성 $m$ 을 가진다" 를 $a\le m$ 으로 둔 표에서, 개념은 공통 속성이 $A^u$ 이고 그 속성을 모두 가진 객체가 다시 $A$ 인 쌍이다. 이 쌍이 바로 절단이므로 이 표의 개념 격자가 $\mathrm{DM}(P)$ 다. 개념 격자는 Galois 연결 문서의 형식 개념 분석 절이 다룬다.

[^1]: Wikipedia, "Dedekind–MacNeille completion", https://en.wikipedia.org/wiki/Dedekind%E2%80%93MacNeille_completion. 절단과 완비화의 정의, 반사슬의 완비화, 상한 조밀성과 하한 조밀성, 가장 작은 완비 격자라는 성질, 유리수의 완비화, 분배성과 모듈러성이 보존되지 않는다는 사실, MacNeille 의 1937년 정의를 다룬다.

# 연관 문서

## 선수지식

- [Galois 연결](galois-connections.md)

## 더 알아보기

아직 연결한 문서가 없다.

#order_theory #analysis #algebra
