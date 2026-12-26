# 셈의 기본 원리

# 개요

**셈(counting)** 은 유한집합의 원소 개수를 직접 열거하지 않고 구조로부터 결정하는 기술이다. 다섯 명 가운데 대표 두 명을 뽑는 방법은 모두 적어 보면 열 가지이지만, 백 명 가운데 열 명을 뽑는 방법은 적어서 셀 수 없다. 셈은 선택을 단계와 경우로 나누어 가짓수를 곱하고 더하는 규칙으로 이런 개수를 계산한다.

# 직관

세 종류의 셔츠와 네 종류의 바지로 만드는 옷차림은 $3\times4=12$ 가지다. 선택을 단계로 나누고 각 단계의 가짓수를 곱한다. 반면 "셔츠 하나만 입거나 바지 하나만 입는" 방식은 $3+4=7$ 가지다. 두 경우가 겹치지 않으므로 더한다.

곱셈과 덧셈의 차이는 "그리고"와 "또는"의 차이다. 겹침이 있으면 단순히 더할 수 없고 [포함배제 원리](inclusion-exclusion.md)가 필요하다.

# 정의

유한집합 $A$ 의 원소 개수를 다음과 같이 쓴다.

$$
|A| = \char35{}A \in \mathbb{Z}\_{\ge 0}
$$

## 덧셈 원리와 곱셈 원리

**덧셈 원리(addition principle)** 는 서로소인 집합족의 합집합의 크기가 크기의 합이라는 규칙이고, **곱셈 원리(multiplication principle)** 는 곱집합의 크기가 크기의 곱이라는 규칙이다. 직관 절의 옷차림은 셔츠 집합과 바지 집합의 곱집합이라 $3\times 4=12$ 개다.

$$
A_i\cap A_j=\varnothing\ (i\ne j)\ \Longrightarrow\ \Bigl|\bigcup_{i=1}^{m}A_i\Bigr|=\sum_{i=1}^{m}|A_i|,
\qquad |A_1\times\cdots\times A_m|=\prod_{i=1}^{m}|A_i|
$$

**나눗셈 원리(division principle)** 는 전사함수 $f\colon A\to B$ 의 모든 섬유(fiber) $f^{-1}(b)$ 가 같은 크기 $d$ 를 가지면 다음이 성립한다는 규칙이다.

$$
|A| = d\thinspace|B|
$$

다섯 명에서 순서 있는 대표 쌍 $20$ 개를 순서 없는 쌍으로 보내면 섬유마다 $2$ 개씩이므로 순서 없는 쌍은 $10$ 개다.

## 순열, 조합, 이항계수

$0\le k\le n$ 인 정수 $n,k$ 에 대해, $n$ 개 원소에서 $k$ 개를 순서를 구분해 뽑는 방법의 수인 **순열(permutation)** 의 수와, 순서를 무시해 뽑는 방법의 수인 **조합(combination)** 의 수를 각각 다음과 같이 정의한다. 뒤의 수를 **이항계수(binomial coefficient)** 라 한다.

$$
P(n,k)=\frac{n!}{(n-k)!}=n(n-1)\cdots(n-k+1),
\qquad
\binom{n}{k}=\frac{P(n,k)}{k!}=\frac{n!}{k!\thinspace(n-k)!}
$$

$k$ 가 $0$ 보다 작거나 $n$ 보다 크면 이항계수는 $0$ 으로 정의한다. $P(5,2)=20$, $\binom52=10$ 이다. 이항계수는 $n$ 원소 집합의 $k$ 원소 부분집합의 개수이며, $0$ 과 $1$ 로 이루어진 길이 $n$ 의 열 가운데 $1$ 이 $k$ 개인 것의 개수이기도 하다.

## 다항계수

$n$ 개의 대상을 크기가 각각 $k_1,\dots,k_m$ 인 이름 붙은 상자에 나누어 담는 방법의 수를 **다항계수(multinomial coefficient)** 라 한다. 여기서 $k_1+\cdots+k_m=n$ 이다.

$$
\binom{n}{k_1,\dots,k_m}=\frac{n!}{k_1!\thinspace k_2!\cdots k_m!}
$$

같은 문자가 반복되는 문자열의 서로 다른 배열 수가 정확히 이 값이다. MISSISSIPPI(M 1개, I 4개, S 4개, P 2개)의 배열 수는 $11!/(1!\thinspace 4!\thinspace 4!\thinspace 2!)=34650$ 이다.

# 성질

## 이항정리

가환환의 두 원소 $x,y$ 와 음이 아닌 정수 $n$ 에 대해 다음이 성립한다[^1].

$$
(x+y)^n=\sum_{k=0}^{n}\binom{n}{k}x^{k}y^{\thinspace n-k}
$$

증명은 전개항을 세는 것이다. 곱 $(x+y)(x+y)\cdots(x+y)$ 를 분배법칙으로 펼치면 각 인자에서 $x$ 또는 $y$ 를 고르는 모든 방법이 한 항씩 나타난다. $x$ 를 고른 인자의 집합이 $k$ 원소일 때 항은 $x^ky^{n-k}$ 이고, 그런 집합의 개수가 이항계수다.

다항정리는 같은 논증의 일반형이다. 각 인자에서 $x_1,\dots,x_m$ 가운데 하나를 고르고, $x_i$ 를 고른 인자의 수를 $k_i$ 라 하면 그런 고르기의 수가 다항계수다. 합은 합이 $n$ 인 음이 아닌 정수 $k_1,\dots,k_m$ 전체에 걸친다.

$$
(x_1+\cdots+x_m)^n=\sum_{k_1+\cdots+k_m=n}\binom{n}{k_1,\dots,k_m}\thinspace x_1^{k_1}\cdots x_m^{k_m}
$$

## Pascal 점화식과 대칭성

$n\ge 1$ 과 정수 $k$ 에 대해 다음 두 식이 성립한다. 첫 식을 Pascal 점화식(Pascal's rule)이라 한다.

$$
\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k},
\qquad
\binom{n}{k}=\binom{n}{n-k}
$$

첫 식의 전단사 증명은 다음과 같다. $n$ 원소 집합의 $k$ 원소 부분집합을 특정 원소 $x$ 를 포함하는 것과 포함하지 않는 것으로 분할한다. 전자는 나머지 $n-1$ 개에서 $k-1$ 개를 고르는 것과, 후자는 $n-1$ 개에서 $k$ 개를 고르는 것과 각각 일대일 대응한다. 부분집합을 여집합으로 보내는 사상이 전단사이므로 두 번째 식이 나온다.

## 이중 계산으로 얻는 항등식

부분집합 전체를 크기별로 분류하면 다음을 얻는다. 이항정리에 $x=y=1$ 을 넣은 것과 같다.

$$
\sum_{k=0}^{n}\binom{n}{k}=2^{n}
$$

Vandermonde 항등식(Vandermonde's identity)은 $m+n$ 원소를 두 덩어리로 나눠 놓고 모두 $r$ 개를 뽑을 때, 첫 덩어리에서 몇 개를 뽑는지로 경우를 나눈 결과다.

$$
\binom{m+n}{r}=\sum_{k=0}^{r}\binom{m}{k}\binom{n}{r-k}
$$

## 중복조합과 막대-별 대응

$n$ 종류에서 중복을 허용해 $k$ 개를 뽑는 방법을 중복조합이라 하고, 그 개수를 기호 $\left(\negthinspace\binom{n}{k}\negthinspace\right)$ 로 쓴다(multiset coefficient). $i$ 번째 종류를 $x_i$ 개 뽑는다고 하면 이 개수는 $x_1+\cdots+x_n=k$ 의 음이 아닌 정수해의 개수이고, 값은 다음과 같다.

$$
\left(\negthinspace\negthinspace\binom{n}{k}\negthinspace\negthinspace\right)=\binom{n+k-1}{k}
$$

$k$ 개의 별과 $n-1$ 개의 막대를 일렬로 배열하는 것과의 전단사로 증명한다. 이 대응을 막대-별 대응(stars and bars)이라 한다. 막대가 별들을 $n$ 개의 구간으로 나누고, $i$ 번째 구간의 별 개수가 $x_i$ 다. 전체 $n+k-1$ 개의 자리에서 막대 자리를 고르는 방법의 수가 곧 개수다.

## 구분 여부와 열두 경우

"구분되는가"를 명시하지 않으면 답이 갈린다. 공을 상자에 넣는 문제는 공의 구분, 상자의 구분, 빈 상자 허용 여부에 따라 12가지 조합(twelvefold way)으로 나뉘고, 상자가 구분되지 않는 경우의 답은 분할수나 [Stirling 수](stirling-numbers.md)로 적힌다. 상자가 구분되지 않는 수 분할의 개수는 [생성함수](generating-functions.md)로 다룬다.

# 활용

## 확률 계산

[유한 확률 공간](probability.md)에 [균등분포](uniform-distribution.md)를 주면 사건의 확률은 경우의 수의 비다. 52장에서 5장을 뽑아 정확히 한 쌍(one pair)이 나올 확률은 다음과 같다.

$$
\frac{\binom{13}{1}\binom{4}{2}\binom{12}{3}4^{3}}{\binom{52}{5}}=\frac{1098240}{2598960}\approx 0.4226
$$

숫자 하나를 골라 그 숫자의 무늬 둘을 고르고, 남은 세 장은 서로 다른 세 숫자에서 무늬를 각각 하나씩 고른다.

## 대수와 정수론

유한 [군](groups.md) $G$ 의 부분군 $H$ 의 크기가 $|G|$ 를 나눈다는 Lagrange 정리(Lagrange's theorem)는 $G$ 의 원소를 자기가 속한 잉여류로 보내는 사상에 나눗셈 원리를 쓴 것이다. 섬유인 잉여류가 모두 $|H|$ 개이므로 $|G|$ 는 $|H|$ 와 잉여류 수의 곱이다. [군 작용](group-actions.md)에서 궤도-안정자 정리(orbit-stabilizer theorem)도 같은 형태이며, [Burnside 보조정리](burnside-lemma.md)는 대칭을 무시한 셈에 쓰인다. [정수의 합동](modular-arithmetic.md)에서 이항계수를 소수로 나눈 나머지에 관한 [Lucas 정리](lucas-theorem.md)와 소수 $p$ 가 $\binom{m+n}{m}$ 을 나누는 최대 지수가 $m$ 과 $n$ 을 $p$ 진법으로 더할 때 받아올림이 일어나는 횟수와 같다는 Kummer 정리(Kummer's theorem)가 나온다.

[^1]: MIT OpenCourseWare, Mathematics for Computer Science (6.042J), Chapter 15 "Cardinality Rules". https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/

# 연관 문서

## 선수지식

- [집합](sets.md)
- [함수](functions.md)
- [조합론 개관](combinatorics-overview.md)

## 더 알아보기

### 세는 방법

- [생성함수](generating-functions.md)
- [포함배제 원리](inclusion-exclusion.md)
- [Stirling 수](stirling-numbers.md)
- [Lucas 정리](lucas-theorem.md)
- [Stirling 공식](stirling-formula.md)

### 존재와 구조

- [비둘기집 원리](pigeonhole-principle.md)
- [마방진](magic-squares.md)
- [매칭](matchings.md)
- [조합적 설계](block-designs.md)

### 확률에서의 쓰임

- [이항분포](binomial-distribution.md)

#combinatorics #probability #group_theory
