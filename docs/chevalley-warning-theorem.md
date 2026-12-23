# Chevalley–Warning 정리

# 개요

**Chevalley–Warning 정리(Chevalley–Warning theorem)** 는 [유한체](finite-fields.md) 위의 다항식 연립방정식에서 변수의 수가 차수의 합보다 많으면 공통근의 개수가 표수의 배수라는 정리다. 세 원소의 체 $\mathbb F_3$ 에서 $x^2+y^2+z^2=0$ 의 해를 찾을 때 $(0,0,0)$ 말고 해가 있는지는 $27$ 개 점을 다 넣어 보기 전에는 알기 어렵다. 이 정리는 차수 $2$ 가 변수 $3$ 개보다 작다는 것만 보고 해의 개수가 $3$ 의 배수라고 말하고, $(0,0,0)$ 하나만으로는 $3$ 의 배수가 될 수 없으니 다른 해가 있다는 것이 바로 나온다.

# 직관

$\mathbb F_3=\lbrace 0,1,2\rbrace$ 에서 $x^2$ 는 $x=0$ 일 때 $0$, $x=1,2$ 일 때 $1$ 이다. 그래서 $x^2+y^2+z^2$ 는 세 좌표 가운데 $0$ 이 아닌 것의 개수를 $3$ 으로 나눈 나머지다. 이것이 $0$ 이 되는 것은 $0$ 이 아닌 좌표가 없거나 셋 다 $0$ 이 아닐 때이고, 해의 개수는 다음과 같다.

$$
1+2^3=9
$$

$9$ 는 $3$ 의 배수다.

이 개수가 우연이 아님을 보이려면 해의 개수를 체 안에서 센다. 체의 원소 $a$ 에 대해 $1-a^2$ 은 $a=0$ 이면 $1$, $a\ne 0$ 이면 $0$ 이다. 그래서 다음 합은 해의 개수를 $3$ 으로 나눈 나머지다.

$$
\sum_{(x,y,z)\in\mathbb F_3^3}\bigl(1-(x^2+y^2+z^2)^2\bigr)
$$

이 다항식의 차수는 $4$ 이고 변수는 $3$ 개다. 각 항은 어느 한 변수의 지수가 $1$ 이하인데, 그 변수 하나로 $\mathbb F_3$ 전체를 더하면 $0+1+2=0$ 이나 $1+1+1=0$ 이 되어 항이 사라진다. 차수가 변수 수의 두 배보다 작아서 생긴 일이고, 차수의 합이 변수 수보다 작다는 조건이 이 계산을 일반화한 것이다.

# 정의

위수 $q$, 표수 $p$ 인 유한체 $\mathbb F_q$ 위의 $n$ 변수 다항식 $f_1,\dots,f_r$ 의 전차수를 $d_1,\dots,d_r$ 라 하고 $d=d_1+\cdots+d_r$ 로 둔다. 공통근의 집합을 다음으로 둔다.

$$
Z=\lbrace x\in\mathbb F_q^{\thinspace n}: f_1(x)=\cdots=f_r(x)=0\rbrace
$$

- **Chevalley–Warning 정리.** $d\lt n$ 이면 $p$ 가 $\lvert Z\rvert$ 를 나눈다[^2].
- **Chevalley 정리(Chevalley's theorem).** $d\lt n$ 이고 $f_1,\dots,f_r$ 의 상수항이 모두 $0$ 이면 $0$ 이 아닌 공통근이 있다. $0\in Z$ 이고 $\lvert Z\rvert$ 가 $p\ge 2$ 의 배수이므로 $\lvert Z\rvert\ge 2$ 다[^1].
- **Warning 의 둘째 정리(Warning's second theorem).** $d\lt n$ 이면 $Z$ 가 비었거나 $\lvert Z\rvert\ge q^{\thinspace n-d}$ 다[^2].

예. $\mathbb F_3$ 에서 $f_1=x^2+y^2+z^2$ 는 $n=3$, $d=2$ 이다. 직관 절에서 센 $\lvert Z\rvert=9$ 는 $p=3$ 의 배수이고, $q^{\thinspace n-d}=3$ 이상이다. $\mathbb F_2$ 에서 $f_1=xy+z$ 는 $n=3$, $d=2$ 이고, $(x,y)$ 를 정하면 $z=xy$ 로 하나씩 정해져 $\lvert Z\rvert=4$ 다. $4$ 는 $2$ 의 배수이고 $q^{\thinspace n-d}=2$ 이상이다.

# 성질

## 증명

$a\in\mathbb F_q$ 에 대해 $a^{q-1}$ 은 $a\ne 0$ 이면 $1$, $a=0$ 이면 $0$ 이다. $\mathbb F_q^\times$ 가 위수 $q-1$ 인 군이기 때문이다. 그래서 다음 다항식은 $Z$ 위에서 $1$, 그 밖에서 $0$ 이다.

$$
\chi=\prod_{j=1}^{r}\bigl(1-f_j^{\thinspace q-1}\bigr)
$$

$\chi$ 를 $\mathbb F_q^{\thinspace n}$ 의 모든 점에서 더하면 $\lvert Z\rvert$ 를 $p$ 로 나눈 나머지가 체의 원소로 나온다. 그러므로 이 합이 $0$ 임을 보이면 된다[^2].

$\deg\chi\le(q-1)d\lt(q-1)n$ 이다. 합은 선형이므로 단항식 $x_1^{a_1}\cdots x_n^{a_n}$ 마다 보면 되고, 그 합은 한 변수 합의 곱으로 갈라진다.

$$
\sum_{x\in\mathbb F_q^{\thinspace n}}x_1^{a_1}\cdots x_n^{a_n}=\prod_{i=1}^{n}\sum_{t\in\mathbb F_q}t^{a_i}
$$

지수의 합이 $(q-1)n$ 보다 작으므로 어떤 $i$ 에서 $a_i\le q-2$ 다. $a_i=0$ 이면 그 한 변수 합은 $q=0$ 이다. $1\le a_i\le q-2$ 이면 $\mathbb F_q^\times$ 의 생성원 $\zeta$ 로 $\zeta^{a_i}\ne 1$ 이고, 합은 다음 등비수열의 합이다.

$$
\sum_{k=0}^{q-2}\zeta^{ka_i}=\frac{\zeta^{(q-1)a_i}-1}{\zeta^{a_i}-1}=0
$$

$\zeta^{q-1}=1$ 이라 분자가 $0$ 이다. 어느 경우든 곱이 $0$ 이 되어 $\chi$ 의 합이 $0$ 이다.

## 조건이 꼭 필요하다

$d\lt n$ 을 $d=n$ 으로 늘리면 정리가 거짓이 될 수 있다. $\mathbb F_2$ 에서 $f=x^2+xy+y^2$ 는 $n=d=2$ 이고, $(1,0)$, $(0,1)$, $(1,1)$ 에서 값이 모두 $1$ 이라 $Z=\lbrace(0,0)\rbrace$ 다. $\lvert Z\rvert=1$ 은 $2$ 의 배수가 아니다. 일반적으로 $\mathbb F_{p^n}$ 의 $\mathbb F_p$ 위 기저 $a_1,\dots,a_n$ 을 잡고 $x_1a_1+\cdots+x_na_n$ 의 노름을 $x_i$ 의 다항식으로 쓰면 차수가 $n$ 이고 공통근이 $0$ 하나뿐인 예가 모든 $n$ 에서 나온다[^1]. 위의 $x^2+xy+y^2$ 는 $n=2$ 인 경우다.

## 준대수적 닫힘

체 $K$ 위의 동차다항식이 차수보다 변수가 많으면 언제나 $0$ 이 아닌 근을 가질 때 $K$ 를 **준대수적으로 닫힌 체(quasi-algebraically closed field)** 라 한다. 동차다항식은 상수항이 $0$ 이므로, Chevalley 정리는 유한체가 준대수적으로 닫혀 있다는 것을 준다. 이것은 E. Artin 이 추측한 진술이었다[^1].

Ax–Katz 정리(Ax–Katz theorem)는 같은 조건에서 $p$ 의 어느 거듭제곱이 공통근의 개수를 나누는지까지 정한다[^1].

# 활용

- 이차형식의 영점. 유한체 위 변수 $3$ 개 이상의 [이차형식](quadratic-forms.md)은 차수 $2$ 가 변수 수보다 작으므로 $0$ 이 아닌 영점을 갖는다. 직관 절의 $x^2+y^2+z^2$ 가 그 예다.
- 영합 문제. [Davenport 상수](davenport-constant.md)를 계산할 때 $x_i^{\thinspace p-1}$ 꼴의 다항식으로 연립방정식을 세우고 Chevalley 정리로 $0$ 이 아닌 공통근을 얻어, 합이 $0$ 인 부분수열을 만든다. [조합적 영점 정리](combinatorial-nullstellensatz.md)와 함께 덧셈 조합론의 다항식 방법을 이룬다.
- 유한체 위 다양체의 유리점. 사영공간의 초곡면이 [Fano 다양체](fano-varieties.md)라는 조건은 차수가 변수 수보다 작다는 조건과 같아서, Chevalley–Warning 정리가 유한체 위의 점을 보장한다.

[^1]: Wikipedia, "Chevalley–Warning theorem", https://en.wikipedia.org/wiki/Chevalley%E2%80%93Warning_theorem
[^2]: P. L. Clark, T. Genao, F. Saia, "Chevalley–Warning at the boundary", https://plclark.github.io/PeteLClark/Research/Chevalley_Warning_on_the_Boundary.pdf

# 연관 문서

## 선수지식

- [유한체](finite-fields.md)

## 더 알아보기

아직 연결한 문서가 없다.

#field_theory #number_theory #combinatorics #algebra #theorem
