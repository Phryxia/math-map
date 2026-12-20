# 해석적 연속

# 개요

**해석적 연속(analytic continuation)** 은 작은 영역에서 정의된 정칙함수를 더 큰 영역 위의 정칙함수로 넓히는 절차다. 급수 $1+z+z^2+\cdots$ 는 $\vert z\vert\lt 1$ 에서만 수렴하지만 그 안에서 $1/(1-z)$ 와 같고, $1/(1-z)$ 는 $z=1$ 을 뺀 평면 전체에서 정의된다. 해석적 연속은 넓힌 함수가 영역이 정해지면 하나뿐이라는 사실로, 급수나 적분으로 주어진 함수에 수렴 범위 밖의 값을 준다.

# 직관

[멱급수](power-series.md) $1+z+z^2+\cdots$ 는 $\vert z\vert\lt 1$ 에서만 수렴하고, 그 밖의 점 $z=-3/2$ 에서는 값을 주지 않는다. 수렴원 안의 점 $-1/2$ 에서 같은 함수를 다시 전개하면 다음 급수가 나온다. 합은 $n\ge 0$ 에 걸친다.

$$
\frac{1}{1-z}=\sum\frac{(z+1/2)^n}{(3/2)^{n+1}}
$$

새 급수는 $\vert z+1/2\vert\lt 3/2$ 에서 수렴하므로 $z=-3/2$ 를 포함하고, 그 점의 값 $2/5$ 를 준다. 원 안의 다른 점에서 다시 전개하기를 이어 가면 정의역이 넓어진다.

이어 붙이는 길이 여럿이면 도착한 값이 달라질 수 있다. $\log z$ 를 $z=1$ 에서 원점 둘레로 한 바퀴 돌며 이어 붙이면 출발할 때의 값 $0$ 이 아니라 $2\pi i$ 에 도착한다.

# 정의

## 해석적 연속

영역 $D\subset\mathbb C$ 위의 [정칙함수](holomorphic-functions.md) $f$ 와 영역 $D'\supset D$ 위의 정칙함수 $F$ 가 $D$ 위에서 일치하면, $F$ 를 $f$ 의 $D'$ 위 **해석적 연속** 이라 한다. 여기서 영역은 연결된 열린집합이다. 단위원판 위의 $f(z)=1+z+z^2+\cdots$ 에 대해 $\mathbb C\setminus\lbrace 1\rbrace$ 위의 $F(z)=1/(1-z)$ 가 해석적 연속이다.

## 함수 요소와 경로를 따른 연속

**함수 요소(function element)** 는 열린 원판 $D$ 와 그 위의 정칙함수 $f$ 의 쌍 $(f,D)$ 다. 두 함수 요소 $(f_1,D_1)$ , $(f_2,D_2)$ 가 $D_1\cap D_2\neq\varnothing$ 이고 그 교집합의 어느 연결성분에서 $f_1=f_2$ 이면 서로 **직접 해석적 연속(direct analytic continuation)** 이라 한다. 직관 절의 두 급수와 그 수렴원판이 이루는 두 함수 요소는 교집합에서 둘 다 $1/(1-z)$ 이므로 서로 직접 해석적 연속이다.

곡선 $\gamma:\lbrack 0,1\rbrack\to\mathbb C$ 를 따른 연속은 각 $t$ 에 $\gamma(t)$ 를 중심으로 하는 함수 요소 $(f_t,D_t)$ 를 대응시키되, $s$ 가 $t$ 에 충분히 가까우면 $(f_s,D_s)$ 와 $(f_t,D_t)$ 가 직접 해석적 연속이 되도록 하는 것이다. 이런 대응이 있으면 $f_0$ 이 $\gamma$ 를 따라 $f_1$ 로 연속된다고 한다. $\gamma(t)=e^{2\pi it}$ 를 따라 $f_0$ 을 $1$ 근방의 주치 로그로 두고 연속하면 $f_1=f_0+2\pi i$ 다.

# 성질

## 항등정리

항등정리(identity theorem). 영역 $D$ 에서 정칙인 $f,g$ 가 $D$ 안에 집적점을 갖는 부분집합에서 일치하면 $D$ 전체에서 $f=g$ 다.

증명은 영점 집합이 열려 있고 닫혀 있다는 데서 나온다. $h=f-g$ 라 두고 $h$ 의 영점이 집적하는 점 $a$ 를 잡으면, $a$ 를 중심으로 한 Taylor 계수가 귀납적으로 전부 $0$ 이 되어 $a$ 의 근방에서 $h\equiv0$ 이다. 따라서 "근방에서 항등적으로 $0$ 인 점들의 집합" 은 열린 동시에 닫혀 있고, $D$ 가 연결이므로 $D$ 전체다.

따라서 정해진 영역 위의 해석적 연속은 존재한다면 하나뿐이다.

## 단일가치 정리

단일가치 정리(monodromy theorem). $D$ 가 단순연결이고 $f$ 가 $D$ 안의 모든 경로를 따라 연속 가능하면, 그 연속은 경로의 호모토피류에만 의존하므로 $D$ 위의 단일가치 정칙함수를 준다.

단순연결이 아니면 결론이 깨진다. $\mathbb C\setminus\lbrace 0\rbrace$ 에서 $\log z$ 와 $\sqrt z$ 는 원점을 도는 경로를 따라 연속하면 원래 값으로 돌아오지 않는다. 이 어긋남이 [Riemann 곡면](riemann-surfaces.md)을 만드는 동기다.

## 자연 경계

수렴원 위의 모든 점이 특이점이면 그 원 밖으로 연속할 수 없다. 이때 수렴원을 **자연 경계(natural boundary)** 라 한다. 다음 간극급수(lacunary series)가 그런 예다. 합은 $n\ge 0$ 에 걸친다.

$$
f(z)=\sum z^{2^n}
$$

단위원 위의 $2^k$ 제곱근에 해당하는 점에서 $f$ 가 발산하고, 그런 점이 단위원에서 조밀하므로 모든 경계점이 특이점이다.

## Schwarz 반사 원리

Schwarz 반사 원리(Schwarz reflection principle). 상반평면의 영역 $D^+$ 에서 정칙이고 실축의 구간 $I$ 까지 연속으로 확장되어 $I$ 위에서 [실수](real-numbers.md)값을 갖는 $f$ 는 하반평면까지 해석적으로 연속된다. 연속된 함수 $F$ 는 $D^+\cup I$ 에서 $f$ 와 같고, $\bar z\in D^+$ 인 점에서는 다음 값을 갖는다.

$$
F(z)=\overline{f(\bar z)}
$$

경계 위의 실수값 조건이 확장을 명시적으로 준다.

# 활용

- [감마 함수](gamma-function.md): 적분 $\Gamma(s)=\int_0^\infty t^{s-1}e^{-t}\thinspace dt$ 는 $\mathrm{Re}\thinspace s\gt 0$ 에서만 수렴한다. 함수방정식 $\Gamma(s+1)=s\Gamma(s)$ 를 $\Gamma(s)=\Gamma(s+1)/s$ 로 거꾸로 써서 왼쪽으로 한 칸씩 연속하면 $s=0,-1,-2,\dots$ 에 단순극을 갖는 유리형함수가 된다.
- [Riemann zeta 함수](riemann-zeta.md): $\zeta(s)$ 를 정의하는 급수, 곧 $n^{-s}$ 를 $n\ge 1$ 에 걸쳐 더한 합은 $\mathrm{Re}\thinspace s\gt 1$ 에서 수렴한다. 완비 zeta 함수(completed zeta function)의 함수방정식 $\xi(s)=\xi(1-s)$ 가 $s=1$ 의 단순극을 제외한 복소평면 전체로 연속하는 길을 준다. [소수 정리](prime-number-theorem.md)의 증명은 연속된 $\zeta$ 가 직선 $\mathrm{Re}\thinspace s=1$ 위에서 영점을 갖지 않는다는 데 기댄다.
- [Dirichlet L 함수](dirichlet-l-functions.md): $L(s,\chi)$ 도 같은 방식으로 연속되고, 비자명한 $\chi$ 에 대해서는 극이 없는 전해석함수가 된다. $L(1,\chi)\neq0$ 이 등차수열의 소수 정리를 준다.
- Riemann 곡면: 한 함수 요소에서 출발해 도달할 수 있는 모든 함수 요소를 모으면 곡면이 되고, 그 위에서 다가함수가 단일가치가 된다.

# 연관 문서

## 선수지식

- [멱급수](power-series.md)
- [정칙함수](holomorphic-functions.md)

## 더 알아보기

- [Riemann zeta 함수](riemann-zeta.md)
- [감마 함수](gamma-function.md)
- [Riemann–Hilbert 대응](riemann-hilbert-correspondence.md)
- [역함수의 특이점](singularities-of-inverse-functions.md)
- [Hartogs 확장 정리](hartogs-extension-theorem.md)

#complex_analysis #analysis #number_theory
