# Cantor 집합

# 개요

**Cantor 집합(Cantor set)** 은 $\lbrack 0,1\rbrack$ 에서 가운데 세 번째 구간을 되풀이해 덜어내고 남은 집합이다. 유리수처럼 셀 수 있는 집합은 길이가 $0$ 인데, 셀 수 없이 많은 점을 가지면서 길이가 $0$ 인 집합이 있는지가 문제다. 가운데를 $n$ 번 덜어내면 남은 길이가 $(2/3)^n$ 으로 $0$ 에 가지만, 남은 점은 3진법 전개를 $0$ 과 $2$ 로만 쓸 수 있는 수 전체여서 [실수](real-numbers.md)만큼 많다.

# 직관

유리수 집합은 셀 수 있어서 [측도](measure.md)가 $0$ 이었다. 점을 줄 세워 $n$ 번째 점에 길이 $\varepsilon/2^n$ 인 구간을 주면 전체가 덮이고 길이의 합이 $\varepsilon$ 이다. 셀 수 없이 많은 점을 가지면서 측도가 $0$ 인 집합이 있는지 묻는다.

$\lbrack 0,1\rbrack$ 에서 길이를 덜어내 본다. 가운데 열린구간 $(1/3,2/3)$ 을 빼면 길이 $1/3$ 짜리 구간 둘이 남아 남은 길이가 $2/3$ 이다. 남은 두 구간에서 각각 가운데 세 번째를 빼면 길이 $1/9$ 짜리 구간 넷이 남아 $4/9$ 다. $n$ 번 되풀이하면 길이 $3^{-n}$ 짜리 구간 $2^n$ 개가 남고 남은 길이는 $(2/3)^n$ 이다.

$$
\lim\_{n\to\infty}\left(\frac23\right)^n=0
$$

끝까지 남은 집합은 모든 단계의 구간에 들어 있으니 측도가 $0$ 이다. 남은 점이 몇 개인지 센다. 각 단계에서 구간이 둘로 갈라지므로, 한 점을 정하려면 단계마다 왼쪽과 오른쪽 가운데 하나를 고르면 된다.

선택의 무한 열 하나마다 점이 하나 남고 서로 다른 열은 서로 다른 점을 준다. 열의 개수가 $0$ 과 $1$ 의 무한 열의 개수이므로 남은 점의 개수는 실수의 개수와 같다. 측도가 $0$ 인데 셀 수 없이 많다.

# 정의

$C\_0=\lbrack 0,1\rbrack$ 에서 시작해 $C\_n$ 의 각 구간에서 가운데 열린 세 번째를 빼고 남은 것을 $C\_{n+1}$ 이라 한다. **Cantor 집합** 은 그 교집합이다.

$$
C=\bigcap\_{n=0}^\infty C\_n
$$

$C\_n$ 은 길이 $3^{-n}$ 인 닫힌구간 $2^n$ 개의 합집합이다. 처음 두 단계는 다음과 같다.

$$
\begin{aligned}C\_1&=\lbrack 0,\tfrac13\rbrack\cup\lbrack\tfrac23,1\rbrack\cr C\_2&=\lbrack 0,\tfrac19\rbrack\cup\lbrack\tfrac29,\tfrac13\rbrack\cup\lbrack\tfrac23,\tfrac79\rbrack\cup\lbrack\tfrac89,1\rbrack\end{aligned}
$$

## 삼진 전개

$C$ 는 삼진 전개에 $1$ 이 나오지 않는 수들의 집합과 같다.

$$
C=\Big\lbrace \sum\_{n=1}^\infty \frac{a\_n}{3^n} : a\_n\in\lbrace 0,2\rbrace\Big\rbrace
$$

$k$ 번째 단계에서 빠지는 구간은 삼진 전개의 $k$ 번째 자리가 $1$ 인 수들이다. 전개가 두 가지인 수는 $1$ 없는 전개를 택한다. $1/3=0.1000\dots\_3=0.0222\dots\_3$ 이므로 $1/3\in C$ 이고, $1=0.222\dots\_3$ 이므로 $1\in C$ 다. $\tfrac14=0.0202\dots\_3$ 이므로 $\tfrac14\in C$ 이고, $\tfrac14$ 은 어느 $C\_n$ 의 구간의 끝점도 아니다.

## Cantor 함수

**Cantor 함수(Cantor function)** $F:\lbrack 0,1\rbrack\to\lbrack 0,1\rbrack$ 은 $C$ 의 점에서 삼진 자리를 이진 자리로 옮긴다. $x=\sum a\_n 3^{-n}$ 이고 $a\_n\in\lbrace 0,2\rbrace$ 일 때 다음으로 정의한다.

$$
F(x)=\sum\_{n=1}^\infty \frac{a\_n/2}{2^n}
$$

$C$ 밖의 점에서는 그 점이 든 빠진 구간의 양 끝에서 $F$ 가 같은 값을 가지므로 그 값으로 상수 연장한다. $F(\tfrac14)=0.0101\dots\_2=\tfrac13$ 이고, $\tfrac13=0.0222\dots\_3$ 과 $\tfrac23=0.2\_3$ 에서 $F$ 가 모두 $\tfrac12$ 이므로 빠진 구간 $(\tfrac13,\tfrac23)$ 에서 $F=\tfrac12$ 다.

# 성질

## 측도와 기수

$\lambda(C)=0$ 이고 $\lvert C\rvert=2^{\aleph\_0}$ 이다.

증명의 요지. 빠진 구간들은 서로소이고 $n$ 번째 단계에서 길이 $3^{-n}$ 인 것이 $2^{n-1}$ 개 빠지므로 빠진 길이의 합이 $\sum\_{n\ge 1}2^{n-1}3^{-n}=1$ 이다. 따라서 $\lambda(C)=1-1=0$ 이다. 기수는 삼진 전개의 대응으로 얻는다. $a\_n\in\lbrace 0,2\rbrace$ 인 열 전체가 $\lbrace 0,1\rbrace^{\mathbb N}$ 과 일대일 대응하므로 [기수](cardinality.md)가 $2^{\aleph\_0}$ 다.

## 위상적 성질

$C$ 는 콤팩트이다. 닫힌집합 $C\_n$ 의 교집합이므로 닫혀 있고 $\lbrack 0,1\rbrack$ 에 들어 유계다.

$C$ 는 완전불연결이다. $x\lt y$ 가 모두 $C$ 에 들면 $3^{-n}\lt y-x$ 인 $n$ 을 잡는다. 두 점은 $C\_n$ 의 서로 다른 구간에 들고 그 사이에 빠진 구간이 있으므로 $C$ 의 [연결](connectedness.md) 부분집합은 한 점뿐이다.

$C$ 는 완전집합이다. 곧 고립점이 없다. $x\in C$ 가 든 $C\_n$ 의 구간에서 $x$ 가 아닌 끝점을 택하면 그 점은 $C$ 에 들고 $x$ 와의 거리가 $3^{-n}$ 이하다.

Brouwer 정리(Brouwer's theorem)에 따르면 공집합이 아닌 콤팩트 거리화가능 완전불연결 완전공간은 $C$ 와 위상동형이다.[^1]

$\lbrace 0,1\rbrace^{\mathbb N}$ 에 곱위상을 준 공간이 같은 네 조건을 만족하므로 $C$ 와 위상동형이다.

## 덧셈과 차원

$C+C=\lbrack 0,2\rbrack$ 이다. $x/2$ 의 삼진 자리 $0,1,2$ 를 각각 $(0,0),(0,2),(2,2)$ 로 가르면 $u,v\in C$ 와 $u+v=x$ 를 얻는다. 측도 $0$ 인 집합을 자신과 더해 구간이 나오는 예이고, 이 계산에 [Galvin–Mycielski–Solovay 정리](galvin-mycielski-solovay.md)를 쓰면 $C$ 가 [강 측도 영집합](strong-measure-zero.md)이 아님이 나온다.

$C$ 의 [Hausdorff 차원](hausdorff-dimension.md)은 $\log 2/\log 3$ 이다. $C$ 가 비율 $1/3$ 의 축소 사본 두 개로 이루어지므로 $2\cdot(1/3)^s=1$ 을 푼 값이고, 그 차원의 Hausdorff 측도가 유한이고 $0$ 이 아니다. 차원을 재는 측도는 Hausdorff 차원에서 정의된다.

## Cantor 함수의 성질

$F$ 는 연속이고 증가하는 전사이며, 거의 모든 점에서 $F'=0$ 인데 $F(1)-F(0)=1$ 이다.

증명의 요지. $C$ 밖에서 $F$ 는 구간마다 상수이고 그 구간들의 길이 합이 $1$ 이므로 거의 모든 점에서 $F'=0$ 이다. 연속성은 $x,y$ 가 $3^{-n}$ 보다 가까우면 삼진 자리가 $n$ 번째까지 거의 같아 $\lvert F(x)-F(y)\rvert\le 2^{-n}$ 에서 나온다. 전사성은 임의의 이진 전개가 $\lbrace 0,2\rbrace$ 삼진 전개의 상이라는 데서 나온다.

따라서 $F$ 는 연속이고 증가하므로 [유계변동](bounded-variation.md)이지만 절대연속이 아니다. 절대연속이면 $F(1)-F(0)=\int\_0^1 F'=0$ 이어야 한다.

# 활용

## 미적분의 기본정리의 가정

$F'=f$ 가 거의 어디서나 성립해도 $F(x)-F(a)=\int\_a^x F'$ 는 따라오지 않는다. Cantor 함수가 그 반례이고, 그래서 [미적분의 기본정리](fundamental-calculus.md)의 Lebesgue 판본과 [Lebesgue 미분정리](lebesgue-differentiation.md)의 적분 복원에는 절대연속성이 가정으로 들어간다.

## 특이연속분포

$F$ 를 누적분포함수로 삼은 분포가 Cantor 분포다. $F$ 가 연속이므로 어느 한 점에도 질량이 없지만 모든 질량이 측도 $0$ 인 $C$ 에 실려 있어 Lebesgue 측도에 대한 밀도가 없다. [확률밀도](probability-density.md)가 없는 연속분포의 표준 예이고, [Radon–Nikodym 정리](radon-nikodym.md)의 Lebesgue 분해에서 특이 성분에 해당한다.

## 영집합의 크기

측도가 $0$ 인 집합이 가산일 필요는 없고, $C$ 가 그 예다. $C$ 는 [Baire 범주](baire-category.md)에서도 성긴 집합이므로 측도로도 범주로도 작다. 실수 전체를 측도 $0$ 인 집합과 첫째 범주 집합의 합으로 나누는 것이 [측도-범주 분해](measure-category-decomposition.md)다.

## 서술집합론의 완전집합 성질

비가산 집합이 $C$ 와 동상인 부분집합을 포함하는지가 정규성 조건의 하나다. Borel 집합과 해석적 집합은 이 성질을 갖고, [사영 계층](projective-hierarchy.md)의 더 높은 단계에서 이 성질이 성립하는지는 추가 공리에 따라 달라진다.

## 동역학계에서 나오는 Cantor 집합

$\lvert c\rvert$ 가 큰 $z^2+c$ 의 [Julia 집합](julia-set.md)은 $C$ 와 위상동형이다. [Brown 운동](brownian-motion.md)의 영점 집합도 측도 $0$ 인 비가산 닫힌집합이고 고립점이 없다. 유계 구간에 제한한 이 집합들은 콤팩트 완전불연결 완전 거리공간이므로 Brouwer 정리에 따라 $C$ 와 위상동형이다.

[^1]: Stephen Willard, *General Topology*, 30장 (Cantor 집합의 구성, 완전불연결 완전 콤팩트 거리공간의 특징짓기).

# 연관 문서

## 선수지식

- [측도](measure.md)
- [연결성](connectedness.md)

## 더 알아보기

- [Hausdorff 차원](hausdorff-dimension.md)
- [Polish 공간](polish-spaces.md)
- [Salem 특이 함수](salem-singular-function.md)
- [Volterra 함수](volterra-function.md)
- [Smale 말굽](smale-horseshoe.md)

#measure_theory #topology #set_theory #analysis
