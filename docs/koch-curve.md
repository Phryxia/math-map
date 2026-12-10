# Koch 곡선

# 개요

**Koch 곡선(Koch curve)** 은 선분의 가운데 셋째 토막을 바깥으로 솟은 정삼각형의 두 변으로 바꾸는 일을 끝없이 되풀이해 얻는 곡선이다. 길이 $1$ 인 선분에서 한 번 바꾸면 길이가 $4/3$, 두 번 바꾸면 $16/9$ 가 되고, 곡선은 높이 $\sqrt3/6$ 인 띠를 벗어나지 않는데 길이는 끝없이 커진다. 해안선을 더 작은 자로 잴수록 길이가 늘어나는 것과 같은 꼴이다.

이런 곡선은 길이 대신 [Hausdorff 차원](hausdorff-dimension.md) $\log 4/\log 3\approx 1.262$ 로 잰다. 곡선 자체는 [반복함수계](iterated-function-systems.md)의 끌개로 정의되고, 그 정의에서 차원과 매개화가 나온다.

# 직관

평면의 선분 $\lbrack 0,1\rbrack$ 을 $K\_0$ 이라 한다. 셋으로 나눠 가운데 토막을 빼고, 그 자리에 뺀 토막을 밑변으로 하는 정삼각형의 나머지 두 변을 붙인다. 길이 $1/3$ 인 선분 네 개로 된 꺾은선이 $K\_1$ 이다. $K\_1$ 의 네 선분마다 같은 일을 하면 선분 $16$ 개로 된 $K\_2$ 가 나온다.

아래 그림은 $K\_0,K\_1,K\_2,K\_3$ 이다. 단계마다 선분의 수가 네 배가 되고 각 선분의 길이는 셋째가 된다.

![선분 하나에서 시작해 가운데 셋째를 삼각형의 두 변으로 바꾼 네 단계. 선분이 차례로 1 개, 4 개, 16 개, 64 개다](figures/koch-curve-stages.svg)

$K\_n$ 은 길이 $3^{-n}$ 인 선분 $4^n$ 개이고 전체 길이는 $(4/3)^n$ 이다. 한 단계에서 생긴 꺾인 점은 다음 단계에서도 움직이지 않으므로, 꺾은선들은 한 곡선에 다가간다.

크기 $3^{-n}$ 의 조각으로 이 곡선을 덮는 데 드는 개수를 본다. 조각의 크기를 셋째로 줄이면 선분은 $3=3^1$ 배, 정사각형은 $9=3^2$ 배의 조각이 들고, 이 곡선은 $4$ 배가 든다. $4=3^s$ 인 지수 $s=\log 4/\log 3$ 이 이 곡선의 차원이다.

# 정의

평면을 복소평면으로 보고 $\omega=e^{i\pi/3}$ 이라 한다. 비율 $1/3$ 인 네 닮음사상을 다음과 같이 둔다.

$$
\begin{aligned}
f_1(z)&=\frac{z}{3}, & f_2(z)&=\frac13+\frac{\omega z}{3},\cr
f_3(z)&=\frac12+\frac{\sqrt3}{6}i+\frac{\bar\omega z}{3}, & f_4(z)&=\frac23+\frac{z}{3}
\end{aligned}
$$

$f\_i$ 는 $K\_0$ 을 $K\_1$ 의 $i$ 번째 선분으로 보낸다. $f\_2$ 는 $0$ 과 $1$ 을 $1/3$ 과 정삼각형의 꼭짓점 $1/2+(\sqrt3/6)i$ 로 보낸다. $\lbrace f\_1,f\_2,f\_3,f\_4\rbrace$ 은 축약 계수 $1/3$ 인 반복함수계이고, 그 끌개 $K$ 를 **Koch 곡선** 이라 한다. $K$ 는 다음을 만족하는 공집합이 아닌 콤팩트 집합 가운데 하나뿐인 것이다.

$$
K=f_1(K)\cup f_2(K)\cup f_3(K)\cup f_4(K)
$$

직관 절의 꺾은선은 $K\_{n+1}=f\_1(K\_n)\cup\cdots\cup f\_4(K\_n)$ 이고, 반복함수계 문서의 Hutchinson 정리로 $K\_n$ 이 Hausdorff 거리에서 $K$ 에 다가간다.

정삼각형의 세 변에 Koch 곡선을 하나씩 바깥으로 붙인 닫힌 곡선을 **Koch 눈송이(Koch snowflake)** 라 한다.

# 성질

## 매개화

$t\in\lbrack 0,1\rbrack$ 을 $4$ 진법으로 $t=0.d\_1d\_2d\_3\cdots$ 로 적고 다음과 같이 둔다.

$$
\gamma(t)=\lim_{n\to\infty}f_{d_1+1}\circ f_{d_2+1}\circ\cdots\circ f_{d_n+1}(0)
$$

$t$ 가 $4$ 진 전개를 두 개 가지면 두 전개가 같은 점을 주므로 $\gamma$ 가 잘 정의된다. $\gamma$ 는 $\lbrack 0,1\rbrack$ 에서 $K$ 로 가는 연속 전단사이고, $K$ 는 자기 자신과 만나지 않는 곡선이다. $\gamma$ 는 $K\_n$ 의 꺾은선을 일정한 빠르기로 도는 매개화의 고른 극한이다.

$\gamma$ 는 지수 $\log 3/\log 4$ 의 Hölder 조건(Hölder condition)을 만족한다. $\vert t-u\vert\le 4^{-n}$ 이면 두 점이 $K\_n$ 의 이웃한 두 선분 위의 사본 안에 있으므로 $\vert\gamma(t)-\gamma(u)\vert\le C\cdot 3^{-n}$ 이다.

## 무한한 길이

$K$ 의 어느 부분 호도 길이가 무한대다. $K\_n$ 의 꺾인 점은 모두 $K$ 위에 있고 $\gamma$ 의 순서대로 놓이므로, $K$ 의 길이는 $K\_n$ 의 길이 $(4/3)^n$ 이상이다. 부분 호는 $K$ 를 $3^{-m}$ 배로 줄인 사본을 하나 포함하므로 길이가 무한대다.

H. von Koch 는 1904 년에 이 곡선을 어느 점에서도 접선이 없는 연속 곡선의 예로 내놓았다.[^1]

## 차원

$V$ 를 꼭짓점이 $0$, $1$, $1/2+(\sqrt3/6)i$ 인 열린 삼각형으로 두면 $f\_i(V)$ 넷이 $V$ 안에 있고 서로 겹치지 않는다. 반복함수계가 열린집합 조건(open set condition)을 만족하므로, 차원은 Moran 방정식 $4\cdot 3^{-s}=1$ 의 해 $s=\log 4/\log 3$ 이다. $1\lt s\lt 2$ 이므로 $K$ 의 넓이는 $0$ 이고 길이는 무한대다.

## 눈송이의 넓이

한 변이 $1$ 인 정삼각형의 넓이를 $A$ 라 한다. 첫 단계는 한 변이 $1/3$ 인 삼각형 $3$ 개를 붙여 넓이 $3\cdot A/9$ 를 더하고, $n$ 번째 단계는 한 변이 $3^{-n}$ 인 삼각형 $3\cdot 4^{n-1}$ 개를 붙인다. 눈송이가 둘러싼 넓이는 다음과 같다.

$$
A\left(1+\sum_{n=1}^{\infty}\frac{3\cdot 4^{n-1}}{9^n}\right)=A\left(1+\frac13\cdot\frac{1}{1-4/9}\right)=\frac85 A
$$

둘레는 $n$ 번째 단계에서 $3(4/3)^n$ 이라 무한대로 간다. 유한한 넓이를 둘러싼 둘레가 무한대인 닫힌 곡선이다.

# 활용

- [Jordan 곡선 정리](jordan-curve-theorem.md)의 예. Koch 눈송이는 어느 부분에서도 길이가 무한인 Jordan 곡선이어서, 반직선과 무한히 많은 점에서 만날 수 있고 교점의 홀짝으로 안팎을 가르는 꺾은선의 증명이 통하지 않는다.
- [Makarov 정리](makarov-theorem.md)의 예. Koch 눈송이 안에서 출발한 Brown 입자가 처음 닿는 경계 점의 분포는 차원 $1$ 인 집합에 몰려 있고, 곡선의 차원 $\log 4/\log 3$ 보다 작다.
- [Hausdorff 차원](hausdorff-dimension.md)의 자기유사 집합 절에서 [Cantor 집합](cantor-set.md), [Sierpiński 삼각형](sierpinski-triangle.md)과 함께 정수가 아닌 차원의 예로 쓰인다.
- 해안선의 길이. 재는 자의 길이를 $3^{-n}$ 으로 하면 잰 길이가 $(4/3)^n$ 이 되는 것처럼, 실제 해안선도 자를 줄일수록 잰 길이가 자 길이의 거듭제곱으로 늘어난다. 그 지수에서 해안선의 차원을 얻는다.

[^1]: H. von Koch, "Sur une courbe continue sans tangente, obtenue par une construction géométrique élémentaire", *Arkiv för Matematik, Astronomi och Fysik* 1 (1904), 681–702.

# 연관 문서

## 선수지식

- [반복함수계](iterated-function-systems.md)

## 더 알아보기

아직 연결한 문서가 없다.

#measure_theory #analysis #topology
