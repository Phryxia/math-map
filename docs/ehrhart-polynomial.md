# Ehrhart 다항식

# 개요

**Ehrhart 다항식(Ehrhart polynomial)** 은 격자 다면체를 정수배로 팽창했을 때 그 안의 격자점 개수를 팽창 인자의 다항식으로 적은 것이다. 단위정사각형을 $t$ 배 늘린 정사각형 안의 격자점은 $(t+1)^2$ 개이고, 펼치면 넓이 $t^2$ 와 경계에서 오는 $2t+1$ 의 합이다. 다른 격자 다면체에서도 격자점 개수가 $t$ 의 다항식이 되고, 그 다항식의 최고차 계수가 부피, 상수항이 $1$ 이다.

# 직관

단위정사각형 $P=\lbrack 0,1\rbrack^2$ 를 $t$ 배 팽창한 $tP=\lbrack 0,t\rbrack^2$ 안의 격자점을 센다. 각 좌표가 $0$ 부터 $t$ 까지이므로 개수는 $(t+1)^2$ 이다. 펼친 $t^2+2t+1$ 은 면적 $t^2$ 보다 $2t+1$ 만큼 많고, 이 차이는 경계에 놓인 점에서 온다.

꼭짓점이 $(0,0)$, $(1,0)$, $(0,1)$ 인 삼각형 $Q$ 로 같은 셈을 한다. $tQ$ 는 $x,y\ge 0$, $x+y\le t$ 인 점들이므로 격자점 개수는 다음과 같다.

$$
\binom{t+2}{2}=\frac12t^2+\frac32t+1
$$

최고차 계수 $1/2$ 가 $Q$ 의 면적이고 상수항은 다시 $1$ 이다.

두 경우 모두 격자점 개수가 $t$ 의 2차 다항식이고, 최고차 계수는 면적, 상수항은 $1$ 이다. 가운데 계수는 정사각형에서 $2$, 삼각형에서 $3/2$ 이고 각각 경계 위 격자점 개수 $4$ 와 $3$ 의 절반이다.

$t$ 를 키우면 격자점 개수를 $t^2$ 으로 나눈 값이 면적으로 간다. 격자점 하나마다 한 변이 $1/t$ 인 칸 하나를 대응시켜 넓이를 더하는 것이므로, [Riemann 적분](riemann-integral.md)에서 직사각형 넓이의 합이 넓이로 가는 것과 같은 극한이다.

# 정의

$P\subset\mathbb R^n$ 을 꼭짓점이 모두 $\mathbb Z^n$ 에 속하는 콤팩트 [볼록 다면체](convex-polytopes.md)를 **격자 다면체(lattice polytope)** 라 한다. 양의 정수 $t$ 에 대해 정의한 다음 함수를 $P$ 의 **격자점 셈 함수(lattice point enumerator)** 라 한다.

$$
L_P(t) = \char35{}\lbrace tP\cap\mathbb Z^n\rbrace
$$

여기서 $tP=\lbrace tx: x\in P\rbrace$ 다. 아래 Ehrhart 정리에 따라 $L_P$ 는 모든 양의 정수에서 한 다항식과 일치하고, 그 다항식을 $P$ 의 **Ehrhart 다항식** 이라 한다. 직관 절의 단위정사각형에서는 $(t+1)^2$, 삼각형 $Q$ 에서는 $\binom{t+2}{2}$ 다.

## Ehrhart 급수

다음 식의 왼쪽을 **Ehrhart 급수(Ehrhart series)** 라 하고, 오른쪽처럼 적을 때의 분자 $h^\ast(z)$ 를 **$h^\ast$ 다항식($h^\ast$-polynomial)** 이라 한다.

$$
\mathrm{Ehr_P}(z) = \sum_{t\ge 0} L_P(t)\thinspace z^t = \frac{h^\ast(z)}{(1-z)^{n+1}}
$$

$h^\ast$ 의 차수는 $n$ 이하이고 계수로 쓰면 다음과 같다.

$$
h^\ast(z)=h^\ast_0+h^\ast_1z+\cdots+h^\ast_nz^n
$$

단위정사각형과 삼각형 $Q$ 에서는 각각 다음이 성립한다.

$$
\sum_{t\ge 0}(t+1)^2z^t=\frac{1+z}{(1-z)^3},\ \sum_{t\ge 0}\binom{t+2}{2}z^t=\frac{1}{(1-z)^3}
$$

그래서 단위정사각형의 $h^\ast(z)$ 는 $1+z$, 삼각형 $Q$ 의 $h^\ast(z)$ 는 $1$ 이다.

# 성질

## Ehrhart 정리

$P$ 가 $d$ 차원 격자 다면체이면 $L_P$ 는 $t$ 의 $d$ 차 유리계수 다항식과 모든 양의 정수에서 일치한다.[^1] 이것이 Ehrhart 정리(Ehrhart's theorem)다. $L_P$ 가 $n$ 차 다항식인 것과 Ehrhart 급수가 위 꼴로 적히는 것이 같은 진술이다. [생성함수](generating-functions.md)에서 다음 등식이 성립하기 때문이다.

$$
\sum_{t\ge 0}\binom{t+n-k}{n}z^t=\frac{z^k}{(1-z)^{n+1}}
$$

## 계수

$d=n$ 인 경우 다음이 성립한다.

- $t^n$ 의 계수는 $\mathrm{vol}(P)$ 다.
- $t^{n-1}$ 의 계수는 $\partial P$ 의 각 면을 그 면이 놓인 격자 초평면으로 정규화해 잰 부피의 합의 절반이다.
- 상수항은 $1$ 이다. 이것은 $P$ 의 [Euler 지표](euler-characteristic.md)다.

볼록체를 부풀린 부피의 계수에 부피와 겉넓이가 나오는 Steiner 공식(Steiner formula, [혼합부피](mixed-volumes.md))과 앞의 두 계수가 대응한다. 중간 계수들은 일반적으로 부피나 겉넓이 같은 단일한 기하량으로 적히지 않는다.

## 상반성

$P$ 의 내부를 $P^\circ$ 라 하자. Ehrhart–Macdonald 상반성(Ehrhart–Macdonald reciprocity)에 따르면 모든 양의 정수 $t$ 에서 다음이 성립한다.[^1]

$$
L_P(-t) = (-1)^n L_{P^\circ}(t)
$$

여기서 $L_{P^\circ}(t)=\char35{}\lbrace tP^\circ\cap\mathbb Z^n\rbrace$ 다.

왼쪽은 다항식 $L_P$ 에 음의 정수를 대입한 값이고 오른쪽은 내부 격자점의 개수다. 단위정사각형에서 $L_P(t)=(t+1)^2$ 이므로 $L_P(-t)=(t-1)^2$ 이고, $tP$ 의 내부 격자점은 각 좌표가 $1$ 부터 $t-1$ 까지이므로 개수가 $(t-1)^2$ 다.

## Pick 정리

$n=2$ 이고 $P$ 가 격자 다각형이라 하자. 내부 격자점 개수 $I$ 와 경계 격자점 개수 $B$ 에 대해 다음이 성립하고, 이것이 Pick 정리(Pick's theorem)다.

$$
\mathrm{vol}(P) = I + \frac{B}{2} - 1
$$

계수 공식에서 다음을 얻는다.

$$
L_P(t)=\mathrm{vol}(P)t^2+\frac{B}{2}t+1
$$

$t=1$ 을 넣으면 $L_P(1)=I+B$ 이므로 다음이 나오고, 이것이 정리다.

$$
I+B=\mathrm{vol}(P)+\frac{B}{2}+1
$$

## h* 다항식의 비음성

R. Stanley 에 따르면 $h^\ast$ 다항식의 계수는 모두 음이 아닌 정수다.[^2]

증명의 요지는 $P$ 위의 다음 뿔의 격자점이 생성하는 반군환(semigroup ring)을 보는 것이다.

$$
\mathrm{cone}(P)=\lbrace (t x,t): x\in P,\ t\ge 0\rbrace
$$

이 환은 등급환이고 그 [Hilbert 급수](hilbert-functions.md)가 $\mathrm{Ehr_P}(z)$ 이며, Cohen–Macaulay 성질(Cohen–Macaulay property)에서 분자 계수의 비음성이 따라온다. $L_P$ 의 계수 자체는 음수가 될 수 있으므로 비음성 진술은 $h^\ast$ 쪽에서만 성립한다.

## 유리 다면체와 준다항식

꼭짓점이 유리점이지만 격자점이 아니면 $L_P$ 는 다항식이 아니고 준다항식(quasi-polynomial)이다. 곧 어떤 양의 정수 $q$ 가 있어 $t$ 의 $q$ 를 법으로 한 잉여류마다 다른 다항식이 되고, 그 최소의 $q$ 는 꼭짓점 좌표의 분모들의 최소공배수를 나눈다. 꼭짓점이 $(0,0)$ 과 $(1/2,0)$ 과 $(0,1/2)$ 인 삼각형에서는 $L_P(t)=\binom{\lfloor t/2\rfloor+2}{2}$ 라 $t$ 의 홀짝에 따라 다른 식이 된다.

# 활용

- 부피 계산. 다면체가 부등식으로만 주어졌을 때 적분 대신 $L_P(t)$ 를 $n+1$ 개의 $t$ 에서 세고 보간해 최고차 계수로 부피를 얻는다. 격자점 세기를 생성함수로 바꾸는 [Barvinok 알고리즘](barvinok-algorithm.md)이 고정 차원에서 다항시간이다.
- [정수계획법](integer-programming.md)의 해의 개수. 연립 부등식의 정수해 개수가 그 부등식이 정의하는 다면체의 격자점 개수다. $t$ 에 의존하는 우변을 가진 계열에서 해의 개수가 $t$ 의 준다항식이 된다.
- [분할수](partitions.md). $t$ 를 $k$ 이하의 양의 정수의 합으로 쓰는 방법의 수는 $i$ 를 쓰는 횟수 $x_i$ 들의 음이 아닌 정수해 개수이고, 이것이 어떤 유리 다면체의 격자점 셈 함수다. 그 준다항식이 분할수의 표현을 준다.
- 등급환의 Hilbert 급수. 격자 다면체의 뿔에서 만든 반군환의 Hilbert 급수가 Ehrhart 급수이므로, 환의 차원과 중복도가 각각 $n+1$ 과 부피의 정규화에 대응한다. [토릭 다양체](toric-varieties.md)의 교차수 계산이 이 대응을 쓴다.

[^1]: Matthias Beck and Sinai Robins, *Computing the Continuous Discretely*, 2nd ed., Springer, 2015, ch. 3 and ch. 4.
[^2]: Richard P. Stanley, "Decompositions of rational convex polytopes", *Annals of Discrete Mathematics* 6 (1980), 333–342.

# 연관 문서

## 선수지식

- [볼록 다면체](convex-polytopes.md)
- [생성함수](generating-functions.md)
- [혼합부피](mixed-volumes.md)

## 더 알아보기

- [Barvinok 알고리즘](barvinok-algorithm.md)

#combinatorics #analysis #algebra
