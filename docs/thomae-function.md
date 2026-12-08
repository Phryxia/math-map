# Thomae 함수

# 개요

**Thomae 함수(Thomae's function)** 는 기약분수 $p/q$ 에서 값 $1/q$ 를, [무리수](irrational-numbers.md)에서 값 $0$ 을 갖는 함수다. 그래프가 튀겨진 옥수수처럼 흩어져 팝콘 함수(popcorn function)라고도 부른다. 유리수에서는 불연속이고 무리수에서는 연속이어서, 불연속점이 어디에나 빽빽이 있는 함수가 적분될 수 있는지 물을 때 쓰는 예다. 값이 $1/q$ 이상인 점이 유한 개뿐이라는 것 하나로 연속점과 적분값이 모두 정해진다.

# 직관

$\lbrack 0,1\rbrack$ 에서 $f(1/2)=1/2$, $f(1/3)=f(2/3)=1/3$, $f(1/4)=f(3/4)=1/4$ 이고 무리수에서는 $0$ 이다. 분모가 클수록 점이 낮게 찍힌다.

값이 $1/5$ 이상인 점은 분모가 $5$ 이하인 분수뿐이다. $\lbrack 0,1\rbrack$ 에서는 0, 1, 1/2, 1/3, 2/3, 1/4, 3/4, 1/5, 2/5, 3/5, 4/5 의 11 개다. 무리수 $x$ 하나를 잡으면 이 11 개 점은 모두 $x$ 와 떨어져 있으므로, $x$ 에 충분히 가까운 점에서는 값이 $1/5$ 보다 작다. $1/5$ 대신 어떤 양수를 써도 같은 논증이 되므로 $f$ 는 $x$ 에서 연속이다.

유리수 $p/q$ 에서는 값이 $1/q$ 인데, 바로 옆에 값이 $0$ 인 무리수가 얼마든지 가까이 있다. 그래서 유리수에서는 불연속이다.

# 정의

Thomae 함수 $f:\mathbb R\to\mathbb R$ 은 다음 함수다[^1].

$$
f(x)=\begin{cases}1/q & x=p/q,\ q\ge 1,\ \gcd(p,q)=1\cr 0 & x\notin\mathbb Q\end{cases}
$$

정수 $n=n/1$ 에서는 $f(n)=1$ 이다. $f$ 는 주기가 $1$ 이다. 직관 절의 값 $f(2/3)=1/3$ 은 $2/3$ 이 기약분수이므로 분모 $3$ 의 역수다. $f(2/4)$ 는 $2/4=1/2$ 이므로 $1/2$ 이다.

# 성질

## 연속점

$f$ 는 모든 무리수에서 [연속](continuity.md)이고 모든 유리수에서 불연속이다.

증명의 요지. $\varepsilon\gt 0$ 에 대해 $1/q\ge\varepsilon$ 인 분모 $q$ 는 $1/\varepsilon$ 이하이므로, 유계 구간 안에서 $f\ge\varepsilon$ 인 점은 유한 개다. 무리수 $x$ 와 이 유한 개 점의 최소 거리를 $\delta$ 로 잡으면 $\vert y-x\vert\lt\delta$ 일 때 $\vert f(y)-f(x)\vert=f(y)\lt\varepsilon$ 이다. 유리수 $p/q$ 로 가는 무리수 열에서 $f$ 의 값은 $0$ 이고 $f(p/q)=1/q\ne 0$ 이므로 불연속이다.

## Riemann 적분

$f$ 는 $\lbrack 0,1\rbrack$ 에서 [Riemann 적분](riemann-integral.md) 가능하고 적분값은 $0$ 이다.

증명의 요지. 하합은 모든 조각에 무리수가 있으므로 $0$ 이다. $\varepsilon\gt 0$ 에 대해 $f\ge\varepsilon$ 인 점 $N$ 개를 길이의 합이 $\varepsilon$ 이하인 조각들로 덮고 나머지를 아무렇게나 나눈다. 앞의 조각에서는 $f\le 1$ 이라 상합에 $\varepsilon$ 이하를 보태고, 나머지 조각에서는 $f\lt\varepsilon$ 이라 상합에 $\varepsilon$ 이하를 보탠다. 상합이 $2\varepsilon$ 이하이므로 상합과 하합의 차가 얼마든지 작아진다.

유리수에서 $1$, 무리수에서 $0$ 인 Dirichlet 함수(Dirichlet function)는 모든 점에서 불연속이고 Riemann 적분 가능하지 않다. Thomae 함수는 불연속점 집합이 유리수 전체로 측도 $0$ 이므로 Lebesgue 판정법(Lebesgue criterion)과 맞는다.

## 유리수에서만 연속인 함수의 부재

유리수에서 연속이고 무리수에서 불연속인 함수는 없다.

증명의 요지. 점 $x$ 의 근방에서 함수 $g$ 의 값의 상한과 하한의 차를 재고, 근방을 줄일 때의 그 차의 하한을 $\omega_g(x)$ 로 둔다. $g$ 가 $x$ 에서 연속인 것은 $\omega_g(x)=0$ 인 것과 같으므로 연속점 집합은 다음 꼴이다.

$$
\bigcap_{n\ge 1}\left\lbrace x : \omega_g(x)\lt\frac1n\right\rbrace
$$

괄호 안의 집합은 열린집합이므로 연속점 집합은 열린집합의 가산 교집합이다. 유리수 집합 $\mathbb Q$ 가 열린 조밀집합 $U_n$ 들의 교집합이면, 유리수 $r_k$ 하나씩을 뺀 열린 조밀집합 $\mathbb R\setminus\lbrace r_k\rbrace$ 들까지 합친 가산 개의 열린 조밀집합의 교집합이 공집합이 된다. 이것은 [Baire 범주 정리](baire-category.md)와 어긋난다.

## 미분 불가능성

$f$ 는 어느 점에서도 미분 가능하지 않다. 유리수에서는 연속이 아니다. 무리수 $x$ 에서는 $\vert x-p/q\vert\lt 1/q^2$ 인 기약분수 $p/q$ 가 무한히 많다는 Dirichlet 근사 정리(Dirichlet's approximation theorem)를 쓴다. 이런 분수에서 차분몫의 크기는 $(1/q)/(1/q^2)=q$ 보다 크고, 무리수 쪽의 차분몫은 $0$ 이므로 극한이 없다.

# 활용

- 적분 가능한 함수의 합성. $g(0)=0$ 이고 $y\ne 0$ 에서 $g(y)=1$ 인 $g$ 는 불연속점이 하나라 적분 가능하고 $f$ 도 적분 가능하지만, $g\circ f$ 는 Dirichlet 함수라 적분 가능하지 않다. 두 Riemann 적분 가능 함수의 합성이 적분 가능하지 않은 예다.
- 연속점 집합의 판정. 연속점 집합은 열린집합의 가산 교집합이어야 한다는 정리에서, 무리수 집합이 실제로 어떤 함수의 연속점 집합임을 보이는 예다.
- 격자점의 가시성. 원점에서 격자점 $(q,p)$ 가 보이는 것은 $\gcd(p,q)=1$ 일 때이고, 그 점이 가리키는 기울기 $p/q$ 에서 Thomae 함수의 값이 $1/q$ 다. 원점에서 보이는 격자점을 그린 그림을 Euclid 의 과수원(Euclid's orchard)이라 하고, 그 투영이 Thomae 함수의 그래프다.

[^1]: J. Thomae, *Einleitung in die Theorie der bestimmten Integrale*, Halle, 1875. 교과서 서술은 S. Abbott, *Understanding Analysis*, 2nd ed., Springer, 2015.

# 연관 문서

## 선수지식

- [Riemann 적분](riemann-integral.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #number_theory
