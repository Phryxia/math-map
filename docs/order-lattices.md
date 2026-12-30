# 순서론의 격자

# 개요

**격자(lattice)** 는 두 원소마다 상한과 하한이 있는 [부분순서](partial-orders.md)집합이다. 양의 정수를 나누어떨어짐으로 늘어놓으면 $4$ 와 $6$ 을 둘 다 나누는 수 가운데 가장 큰 것은 $2$ 이고, $4$ 와 $6$ 으로 둘 다 나누어떨어지는 수 가운데 가장 작은 것은 $12$ 다. 격자는 이렇게 두 원소의 가장 가까운 공통 아래와 공통 위를 고르는 두 연산을 계산 규칙으로 다룬다.

# 직관

양의 정수를 나누어떨어짐으로 늘어놓으면 $4$ 와 $6$ 은 어느 쪽도 다른 쪽을 나누지 않는다. 그래도 둘을 나누는 수 $1$, $2$ 가운데 가장 큰 $2$ 가 있고, 둘로 나누어떨어지는 수 $12, 24, 36,\dots$ 가운데 가장 작은 $12$ 가 있다. 이 두 수가 최대공약수와 최소공배수이고, 나누어떨어짐 순서에서는 하한과 상한이다.

최대공약수와 최소공배수는 계산 규칙을 따른다. 두 수의 순서를 바꿔도 같고, 세 수를 묶는 순서를 바꿔도 같으며, $\gcd(4,\mathrm{lcm}(4,6))=\gcd(4,12)=4$ 처럼 한 연산의 결과를 다른 연산으로 다시 묶으면 원래 수가 나온다. 순서 대신 이 규칙들로 같은 구조를 정의할 수 있다.

분배법칙의 성립 여부가 격자를 두 부류로 가른다. 집합의 합집합과 교집합은 서로 분배한다. [벡터 공간](vector-spaces.md)의 부분공간들을 포함관계로 순서지으면 만남은 교집합, 이음은 두 부분공간의 합이 되는데, 여기서는 분배법칙이 깨진다. 평면에서 원점을 지나는 서로 다른 세 직선 $A$ , $B$ , $C$ 를 1차원 부분공간으로 잡으면 $B\vee C$ 가 평면 전체이므로 $A \wedge (B \vee C) = A$ 이고 $(A \wedge B) \vee (A \wedge C) = 0$ 이다.

# 정의

## 순서 정의

부분순서집합 $L$ 의 임의의 두 원소 $x$ , $y$ 가 상한 $x \vee y$ 와 하한 $x \wedge y$ 를 가지면 $L$ 은 **격자** 다. $\vee$ 를 **이음(join)**, $\wedge$ 를 **만남(meet)** 이라 한다. 나누어떨어짐 순서에서 $4\vee 6=12$, $4\wedge 6=2$ 다.

최대 원소 $\top$ 과 최소 원소 $\bot$ 이 있는 격자를 **유계 격자(bounded lattice)** 라 한다. 양의 정수의 나누어떨어짐 격자는 최소 원소 $1$ 이 있지만 최대 원소가 없어 유계가 아니고, $6$ 의 약수 $\lbrace 1,2,3,6\rbrace$ 은 유계 격자다. 모든 부분집합이 상한과 하한을 가지는 격자를 **완비 격자(complete lattice)** 라 하고, [Galois 연결](galois-connections.md) 문서에서 다룬다.

## 대수 정의

집합 $L$ 과 두 이항연산 $\vee$ , $\wedge$ 가 다음을 만족하면 격자다.

$$
x \vee y = y \vee x, \qquad x \wedge y = y \wedge x
$$

$$
(x \vee y) \vee z = x \vee (y \vee z), \qquad (x \wedge y) \wedge z = x \wedge (y \wedge z)
$$

$$
x \vee (x \wedge y) = x, \qquad x \wedge (x \vee y) = x
$$

마지막 줄을 **흡수법칙(absorption law)** 이라 한다. 양의 정수에서 $\vee=\mathrm{lcm}$, $\wedge=\gcd$ 로 두면 세 줄이 성립하고, 직관 절의 $\gcd(4,\mathrm{lcm}(4,6))=4$ 가 흡수법칙의 한 경우다.

## 분배격자와 모듈러 격자

격자 $L$ 이 **분배격자(distributive lattice)** 라는 것은 모든 $x$ , $y$ , $z$ 에 대해 다음이 성립한다는 뜻이다.

$$
x \wedge (y \vee z) = (x \wedge y) \vee (x \wedge z)
$$

나누어떨어짐 격자는 분배격자다. $4\wedge(6\vee 10)=\gcd(4,30)=2$ 이고 $(4\wedge 6)\vee(4\wedge 10)=\mathrm{lcm}(2,2)=2$ 다. 유계 격자에서 $x\vee y=\top$, $x\wedge y=\bot$ 인 $y$ 를 $x$ 의 보수(complement)라 한다. 모든 원소가 보수를 가지는 분배격자가 [Boole 대수](boolean-algebras.md)다. 모든 $x$, $y$ 에 대해 $x\wedge z\le y$ 인 $z$ 가운데 최대인 것, 곧 상대 의사보수(relative pseudocomplement)가 있는 유계 격자가 [Heyting 대수](heyting-algebras.md)이고, Heyting 대수는 저절로 분배격자다.

$L$ 이 **모듈러 격자(modular lattice)** 라는 것은 $x \le z$ 일 때마다 다음이 성립한다는 뜻이다.

$$
x \vee (y \wedge z) = (x \vee y) \wedge z
$$

평면의 부분공간 격자는 분배격자가 아니지만 모듈러 격자다. 이 격자의 원소는 $0$, 원점을 지나는 직선들, 평면 전체뿐이라 $x\le z$ 인 쌍은 $x=0$, $x=z$, $z$ 가 평면 전체인 경우 가운데 하나다. $x=0$ 이면 양변이 $y\wedge z$, $x=z$ 이면 양변이 $z$, $z$ 가 평면 전체이면 양변이 $x\vee y$ 다.

## 격자 준동형

사상 $h : L \to M$ 이 $h(x \vee y) = h(x) \vee h(y)$ 와 $h(x \wedge y) = h(x) \wedge h(y)$ 를 만족하면 **격자 준동형(lattice homomorphism)** 이다. 양의 정수 $n$ 에 그 소인수의 집합을 대응시키면 최소공배수가 합집합으로, 최대공약수가 교집합으로 가므로 격자 준동형이다. $h(4)=\lbrace 2\rbrace$, $h(6)=\lbrace 2,3\rbrace$ 이고 $h(12)=\lbrace 2,3\rbrace$ 이다.

# 성질

## 두 정의의 동치

순서 정의와 대수 정의는 같은 대상을 준다.

*증명의 요지.* 순서에서 대수로는 상한과 하한의 정의에서 세 법칙을 확인하면 된다. 대수에서 순서로는

$$
x \le y \iff x \wedge y = x
$$

로 두면 흡수법칙에서 $x \wedge y = x$ 와 $x \vee y = y$ 가 동치이고, 이 관계가 반사적, 반대칭적, 추이적이며 $x \vee y$ 와 $x \wedge y$ 가 그 순서의 상한과 하한이 된다. ∎

## 정의에서 따르는 사실

- 흡수법칙에서 멱등성 $x \vee x = x$ 와 $x \wedge x = x$ 가 유도된다.
- 유한 격자에는 최대 원소와 최소 원소가 있으므로 유한 격자는 유계 격자다.
- 분배법칙의 등식과 $\vee$ , $\wedge$ 를 바꾼 등식은 서로 동치이므로 하나만 요구하면 된다.
- 분배격자는 모듈러 격자이고 역은 성립하지 않는다.
- 격자 준동형은 순서를 보존하지만, 순서를 보존하는 사상이 모두 격자 준동형인 것은 아니다.

## M3–N5 판정 정리

격자 $L$ 의 부분집합 가운데 $L$ 의 $\vee$, $\wedge$ 에 닫힌 것을 **부분격자(sublattice)** 라 한다. M3–N5 판정 정리(M3–N5 theorem)는 격자 $L$ 에 대해 다음이 성립한다는 정리다.

1. $L$ 이 모듈러일 필요충분조건은 $L$ 이 $N_5$ 와 동형인 부분격자를 가지지 않는 것이다.
2. $L$ 이 분배격자일 필요충분조건은 $L$ 이 $M_3$ 또는 $N_5$ 와 동형인 부분격자를 가지지 않는 것이다.

$N_5$ 는 다섯 원소 격자 $\lbrace \bot, a, b, c, \top\rbrace$ 에서 $b \lt a$ 이고 $c$ 가 $a$ , $b$ 와 비교되지 않는 것이다. $M_3$ 는 $\bot$ 과 $\top$ 사이에 서로 비교되지 않는 원소 셋이 놓인 격자다.

```mermaid
graph BT
  subgraph N5["N5 (모듈러가 아님)"]
    n0["⊥"] --> nb["b"]
    nb --> na["a"]
    n0 --> nc["c"]
    na --> n1["⊤"]
    nc --> n1
  end
  subgraph M3["M3 (모듈러이지만 분배가 아님)"]
    m0["⊥"] --> mx["x"]
    m0 --> my["y"]
    m0 --> mz["z"]
    mx --> m1["⊤"]
    my --> m1
    mz --> m1
  end
```

*증명의 요지.* 두 격자가 각각 모듈러 법칙과 분배법칙을 깨뜨리므로 필요성은 자명하다. 충분성은 법칙이 깨지는 원소 쌍에서 다섯 원소를 골라 부분격자를 직접 구성한다. 분배법칙이 깨질 때 $(x\wedge y)\vee(x\wedge z)$ 와 $x\wedge(y\vee z)$ 를 두 끝으로 잡으면 $M_3$ 나 $N_5$ 가 나온다. ∎

벡터 공간의 부분공간 격자는 모듈러다. 한 평면 안의 서로 다른 세 1차원 부분공간이 $0$ 및 그 평면과 함께 $M_3$ 를 이루므로 차원이 $2$ 이상이면 분배는 아니다. 군의 부분군 격자는 일반적으로 모듈러도 아니고, 정규부분군 격자는 모듈러다.

## Birkhoff 표현 정리

격자의 원소 $p \ne \bot$ 이 **이음기약(join-irreducible)** 이라는 것은 $p = x \vee y$ 이면 $p = x$ 또는 $p = y$ 라는 뜻이다. $6$ 의 약수 격자에서 이음기약 원소는 $2$ 와 $3$ 이다. 부분순서집합 $P$ 의 부분집합 $D$ 가 $x\in D$, $y\le x$ 일 때마다 $y\in D$ 이면 $D$ 를 **하향닫힌 집합(down-set)** 이라 하고, $P$ 의 하향닫힌 집합들은 합집합과 교집합으로 분배격자를 이룬다.

Birkhoff 표현 정리(Birkhoff's representation theorem). 유한 분배격자 $L$ 은 어떤 유한 부분순서집합 $P$ 의 하향닫힌 집합족과 동형이다. 이때 $P$ 는 $L$ 의 이음기약 원소들을 $L$ 의 순서로 제한한 것이다.[^1] $6$ 의 약수 격자에서 $P=\lbrace 2,3\rbrace$ 는 반사슬이고, 하향닫힌 집합 $\varnothing$, $\lbrace 2\rbrace$, $\lbrace 3\rbrace$, $\lbrace 2,3\rbrace$ 이 각각 $1,2,3,6$ 에 대응한다.

*증명의 요지.* $x \in L$ 에 $\phi(x)=\lbrace p \in P : p \le x\rbrace$ 를 대응시킨다. 만남은 $\phi(x\wedge y)=\phi(x)\cap\phi(y)$ 로 바로 보존된다. 이음은 $p\le x\vee y$ 이면 분배법칙으로 $p=(p\wedge x)\vee(p\wedge y)$ 이고, 이음기약성으로 $p=p\wedge x$ 나 $p=p\wedge y$, 곧 $p\le x$ 나 $p\le y$ 이므로 $\phi(x\vee y)=\phi(x)\cup\phi(y)$ 다. 유한성에서 모든 원소가 자기 아래의 이음기약 원소들의 이음이 되어 $\phi$ 는 단사다. 하향닫힌 집합 $D$ 에 대해 $x=\bigvee D$ 로 두면, $p\in\phi(x)$ 일 때 같은 논법으로 $p\le d$ 인 $d\in D$ 가 있어 $p\in D$ 이므로 $\phi(x)=D$ 이고, $\phi$ 는 전사다. ∎

역방향으로 유한 부분순서집합 $P$ 에서 하향닫힌 집합족을 만들면 유한 분배격자가 나오므로, 유한 분배격자와 유한 부분순서집합이 서로 번역된다. $P$ 가 반사슬이면 모든 부분집합이 하향닫혀 있어 $P$ 의 멱집합, 곧 유한 Boole 대수가 나온다. 무한 Boole 대수의 표현은 Stone 표현 정리가 다룬다.

## 쌍대성

격자의 순서를 뒤집으면 $\vee$ 와 $\wedge$ 가 바뀌고 격자 공리는 그대로 성립한다. 격자에 관한 정리는 두 연산을 맞바꾼 정리를 짝으로 가진다. 분배법칙의 두 형태가 동치인 것이 그 예다.

## 사슬 조건과 차수

길이가 유한한 모듈러 격자에서 $x\le y$ 인 두 원소를 잇는 극대사슬은 길이가 모두 같다. 이 성질을 Jordan–Dedekind 사슬 조건(Jordan–Dedekind chain condition)이라 한다. 그래서 $\bot$ 에서 $x$ 까지의 극대사슬의 길이로 차수 함수 $r$ 이 정해지고, 다음을 만족한다.

$$
r(x) + r(y) = r(x \vee y) + r(x \wedge y)
$$

유한 차원 벡터 공간의 부분공간에서 $r$ 은 차원이고 이 등식이 차원 공식이다. 군의 조성열 길이가 유일하다는 Jordan–Hölder 정리도 같은 꼴의 사슬 조건이다.

# 활용

## 대수 구조의 부분대상

군의 부분군, 환의 [아이디얼](ideals-quotient-rings.md), 벡터 공간의 부분공간은 각각 격자를 이룬다. 두 부분대상의 만남은 교집합이고 이음은 둘을 포함하는 최소 부분대상이다. 이 격자가 분배인지 모듈러인지가 구조의 성질을 가른다. [가군](modules.md)의 부분가군 격자는 모듈러이고, 이것이 Jordan–Hölder 정리의 배경이다.

## 논리의 대수

명제를 서로 증명 가능하게 동치인 것끼리 묶은 동치류들을 함의로 순서지으면 선언(disjunction)이 이음, 연언(conjunction)이 만남이다. 이렇게 얻은 대수를 Lindenbaum–Tarski 대수라 한다. 고전 명제논리의 Lindenbaum–Tarski 대수가 Boole 대수이고, [직관주의](intuitionism.md) 명제논리의 것이 Heyting 대수다. 두 구조 모두 분배격자이며, 차이는 보수를 요구하는지에 있다.

## 정적 분석의 추상 영역

[추상해석](abstract-interpretation.md)에서 추상 영역은 격자이고, 분기의 합류점에서 두 갈래의 정보를 이음으로 합친다. 구간 영역, 부호 영역, 다면체 영역이 흔히 격자로 설계된다.

## 형식 개념 분석

객체와 속성의 표에서 닫힌 쌍들이 이루는 개념 격자는 Galois 연결의 고정점으로 얻어지며 완비 격자다.

[^1]: G. Birkhoff, *Lattice Theory*, 3rd ed., American Mathematical Society, 1967, ISBN 978-0-8218-1025-5. 유한 분배격자의 표현 정리.

# 연관 문서

## 선수지식

- [부분순서](partial-orders.md)

## 더 알아보기

- [Boole 대수](boolean-algebras.md)
- [Heyting 대수](heyting-algebras.md)
- [Young 격자](youngs-lattice.md)
- [면 격자](face-lattice.md)
- [안정 매칭의 회전](stable-matching-rotations.md)

#order_theory #algebra #logic
