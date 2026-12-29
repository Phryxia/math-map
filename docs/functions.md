# 함수

# 개요

**함수(function)** 는 정해진 입력마다 출력을 정확히 하나 대응시키는 대상이다. 학생마다 출석 번호를 하나씩 주는 대응은 함수이지만, 학생마다 좋아하는 과목을 주는 대응은 좋아하는 과목이 둘인 학생이 있으면 함수가 아니다. 함수를 다룰 때는 입력의 범위와 출력의 범위를 함께 정해야, 서로 다른 입력이 서로 다른 출력을 받는지, 출력 범위의 모든 원소가 나오는지, 출력에서 입력을 되찾는 함수가 있는지를 판정할 수 있다.

# 직관

함수는 계산식이 아니다. 계산 방법을 몰라도 각 입력에 출력이 유일하게 정해지면 함수다. 입력의 범위인 정의역과 출력이 들어갈 범위인 공역은 함수의 일부다. 같은 식이라도 정의역이나 공역을 바꾸면, 서로 다른 입력이 서로 다른 출력을 받는지(단사), 공역의 모든 원소가 출력으로 나오는지(전사), 출력에서 입력을 되찾는 함수(역함수)가 있는지가 달라진다. 정확한 정의는 정의 절에 있다.

## 대응

집합론에서 함수는 계산 절차가 아니라 입력과 출력의 짝을 모아 놓은 것이다. 각 입력에 값을 임의로 지정해도 지정이 일관되면 함수다. 이 정의에서 계산할 수 없는 함수도 함수이고, 함수를 원소로 갖는 집합을 만들 수 있다.

## 공역의 역할

$x \mapsto x^2$ 를 [실수](real-numbers.md)에서 실수로 보면 단사도 전사도 아니다. 정의역과 공역을 모두 음이 아닌 실수로 줄이면 단사이면서 전사가 되고 역함수가 제곱근이다. 식이 같아도 성질이 달라지므로 함수는 $f : A \to B$ 형태로 정의역과 공역을 함께 적는다.

# 정의

## 집합론적 정의

함수 $f : A \to B$ 는 두 [집합](sets.md) $A$, $B$ 와 곱집합의 부분집합 $f \subseteq A \times B$ 를 함께 묶은 것으로, 각 $a \in A$ 에 대해 $(a, b) \in f$ 인 $b$ 가 정확히 하나 존재해야 한다. 같은 순서쌍 집합이라도 $B$ 를 바꾸면 다른 함수로 본다. 그 유일한 $b$ 를 $f(a)$ 로 쓴다. $A$ 를 정의역(domain), $B$ 를 공역(codomain)이라 하고, 실제로 나오는 값들의 집합을 치역(range)이라 한다.

$$
f(A)=\lbrace f(x):x\in A\rbrace\subseteq B
$$

$A=\lbrace 1,2,3\rbrace$, $B=\lbrace a,b\rbrace$ 에서 $\lbrace (1,a),(2,a),(3,b)\rbrace$ 는 함수이고 치역은 $B$ 전체다. $\lbrace (1,a),(1,b),(2,a),(3,b)\rbrace$ 는 $1$ 에 두 값을 주므로 함수가 아니고, $\lbrace (1,a),(2,a)\rbrace$ 는 $3$ 에 값을 주지 않으므로 $A$ 에서 가는 함수가 아니다.

$A$ 의 일부에만 값이 하나씩 정해지고 나머지에는 값이 없는 대응은 **부분함수(partial function)** 이고 함수와 구별한다. 0 에서 값을 정하지 않은 역수 계산은 실수 전체를 정의역으로 하는 함수가 아니다. [계산 가능성](computability.md)에서 어떤 입력에서 정지하지 않을 수 있는 프로그램이 계산하는 것이 부분함수다.

## 상과 역상

부분집합 $S \subseteq A$ 와 $T \subseteq B$ 에 대해 상(image) $f(S)$ 와 역상(preimage) $f^{-1}(T)$ 를 다음으로 정의한다.

$$
f(S)=\lbrace f(x):x\in S\rbrace,\qquad f^{-1}(T)=\lbrace x\in A:f(x)\in T\rbrace
$$

위 함수 $\lbrace (1,a),(2,a),(3,b)\rbrace$ 에서 $f(\lbrace 1,2\rbrace)=\lbrace a\rbrace$ 이고 $f^{-1}(\lbrace a\rbrace)=\lbrace 1,2\rbrace$ 다. 이 함수는 역함수가 없지만 역상은 정의된다. 표기가 $f^{-1}$ 이어도 역함수가 존재할 필요는 없다.

## 단사, 전사, 전단사

$$
f(x)=f(y)\Rightarrow x=y\quad(\text{단사}),\qquad f(A)=B\quad(\text{전사})
$$

왼쪽 조건을 만족하는 함수가 **단사(injection)**, 오른쪽 조건을 만족하는 함수가 **전사(surjection)** 이고, 둘 다이면 **전단사(bijection)** 다.[^1]

위 함수 $\lbrace (1,a),(2,a),(3,b)\rbrace$ 는 $f(1)=f(2)$ 이므로 단사가 아니고 치역이 $B$ 이므로 전사다. $n\mapsto 2n$ 은 $\mathbb N$ 에서 $\mathbb N$ 으로 단사이지만 $1$ 이 값으로 나오지 않아 전사가 아니다. 직관 절의 $x\mapsto x^2$ 은 음이 아닌 실수 사이에서 전단사다.

## 합성

$$
(g\circ f)(x)=g(f(x))
$$

$f:A\to B$ 와 $g:B\to C$ 의 합성(composition) $g\circ f:A\to C$ 를 이렇게 정의한다. 실수에서 $f(x)=x+1$, $g(x)=x^2$ 이면 $(g\circ f)(2)=9$ 이고 $(f\circ g)(2)=5$ 다.

# 성질

## 전단사와 역함수

$A$ 의 각 원소를 자기 자신으로 보내는 함수를 항등함수라 하고 $\mathrm{id}\_A$ 로 쓴다. $g\circ f=\mathrm{id}\_A$ 이고 $f\circ g=\mathrm{id}\_B$ 인 $g:B\to A$ 를 $f$ 의 역함수라 하고 $f^{-1}$ 로 쓴다.

$f$ 가 전단사이면 역함수가 존재한다. $b\in B$ 마다 전사성으로 $f(a)=b$ 인 $a$ 가 있고 단사성으로 그런 $a$ 가 하나뿐이므로, $g(b)=a$ 로 두면 된다. 역으로 역함수가 있으면 $f(x)=f(y)$ 에서 $x=g(f(x))=g(f(y))=y$ 이고 $b=f(g(b))$ 이므로 $f$ 는 전단사다.

## 합성의 성질

합성은 결합적이고, $f\circ\mathrm{id}\_A=f=\mathrm{id}\_B\circ f$ 이므로 항등함수가 항등원이며, 교환적이지 않다. 위의 $f(x)=x+1$, $g(x)=x^2$ 이 교환되지 않는 예다. 순서를 바꾸면 정의역과 공역이 맞지 않는 경우도 많다. 결합성과 항등원 두 성질만 뽑아낸 것이 [범주](category.md)의 공리다.

## 상과 역상의 연산 보존

역상은 합집합, 교집합, 여집합을 모두 보존한다.

$$
\begin{aligned}
f^{-1}(S\cup T)&=f^{-1}(S)\cup f^{-1}(T)\cr
f^{-1}(S\cap T)&=f^{-1}(S)\cap f^{-1}(T)\cr
f^{-1}(B\setminus T)&=A\setminus f^{-1}(T)
\end{aligned}
$$

상은 합집합만 보존한다. 일반적으로 $f(S \cap T) \subseteq f(S) \cap f(T)$ 이고 등호는 $f$ 가 단사일 때 성립한다. 위 함수 $\lbrace (1,a),(2,a),(3,b)\rbrace$ 에서 $S=\lbrace 1\rbrace$, $T=\lbrace 2\rbrace$ 이면 $f(S\cap T)$ 는 공집합이고 $f(S)\cap f(T)=\lbrace a\rbrace$ 다.

$x\in f^{-1}(S\cap T)$ 인지는 $f(x)$ 하나로 정해지지만, $y\in f(S)$ 인지는 원상 가운데 하나라도 $S$ 에 있는지로 정해지기 때문에 이 차이가 생긴다. 연속함수와 가측함수의 정의가 열린집합과 가측집합의 조건을 상이 아니라 역상으로 거는 것도 이 때문이다.

## 왼쪽 역과 오른쪽 역

$A$ 가 비어 있지 않을 때 $f$ 가 단사인 것은 $g \circ f = \mathrm{id}\_A$ 인 $g$ 의 존재와, 전사인 것은 $f \circ h = \mathrm{id}\_B$ 인 $h$ 의 존재와 동치다. $h$ 를 만들려면 각 $b$ 마다 원상 하나를 골라야 한다. $A=\mathbb N$ 이면 가장 작은 원상을 고르면 되지만, 모든 전사에 오른쪽 역이 있다는 명제는 [선택공리](axiom-of-choice.md)와 동치다. 왼쪽 역은 선택공리 없이 만들 수 있다.

## 함수의 개수

유한집합 사이의 함수는 $|B|^{|A|}$ 개다. 각 입력에 대해 출력을 독립으로 고르므로 [셈의 기본 원리](counting-principles.md)의 곱 법칙이 적용된다. $A$ 에서 $\lbrace 0,1\rbrace$ 로 가는 함수 전체를 $2^A$ 로 쓴다. 부분집합 $S\subseteq A$ 마다 $S$ 의 원소에는 $1$, 나머지에는 $0$ 을 주는 함수를 $S$ 의 특성함수(characteristic function)라 하고, $S$ 를 그 특성함수로 보내는 대응이 $\mathcal P(A)$ 와 $2^A$ 사이의 전단사다. $A=\lbrace 1,2,3\rbrace$ 이면 $\lbrace 1,3\rbrace$ 의 특성함수는 $1\mapsto 1$, $2\mapsto 0$, $3\mapsto 1$ 이다.

전단사의 존재를 크기가 같다는 것의 정의로 삼으면 유한집합의 직관이 무한집합으로 확장되고, [기수](cardinality.md) 이론이 이 정의를 쓴다.

# 활용

- 각 분야는 보존하려는 구조를 정하고 그것을 보존하는 함수만 다룬다. 군 준동형, [연속함수](continuity.md), [선형사상](linear-maps.md), [가측함수](measurable-functions.md)가 함수에 조건을 하나씩 더한 것이고, 어떤 함수를 허용하느냐가 그 분야의 같음을 정의한다.
- 프로그램의 입출력 명세는 함수이고 그 함수를 계산하는 절차가 프로그램이다. 같은 함수를 계산하는 절차가 여러 가지이므로 무엇을 계산하는가와 어떻게 계산하는가가 분리된다. [Lambda calculus](lambda-calculus.md)가 후자를 형식화한다.
- 전단사의 존재로 크기를 정의하면 무한집합의 크기를 비교할 수 있다. 정수와 유리수는 자연수와 같은 크기이고 실수는 더 크다.

[^1]: MIT, *Mathematics for Computer Science*, Chapter 4.3–4.5. 집합과 함수의 언어, 단사, 전사, 전단사와 크기 비교. https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_session7/

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

### 집합론과 계산

- [기수](cardinality.md)
- [셈의 기본 원리](counting-principles.md)
- [Lambda calculus](lambda-calculus.md)

### 대수 구조

- [군](groups.md)
- [벡터 공간](vector-spaces.md)

### 해석과 확률

- [수열의 극한](limits.md)
- [거리 공간](metric-spaces.md)
- [유한 확률 공간](probability.md)

#set_theory #computation #logic
