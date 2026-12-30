# 내부집합론

# 개요

**내부집합론(internal set theory, IST)** 은 [비표준 해석학](nonstandard-analysis.md)을 새 수를 만들지 않고 전개하는 공리계다. 무한소를 써서 미분을 계산하려면 보통 자연수 위의 초필터(ultrafilter)로 [실수](real-numbers.md)열을 묶어 초실수체(hyperreal field)를 짓고, 전이 원리(transfer principle)가 어떤 논리식에 적용되는지 확인하는 준비가 필요하다. 내부집합론은 실수는 그대로 두고 각 실수가 표준인지를 묻는 술어 하나와 그 술어의 공리 셋을 더해, 표준이 아닌 실수 가운데서 무한소를 얻는다.

# 직관

무한소를 쓰는 보통 방법은 자연수 위의 초필터로 실수열 전체를 나눈 몫, 곧 초실수체를 짓는 것이다. 내부집합론은 그 대신 $\mathbb R$ 을 그대로 두고 각 실수에 표준인지를 묻는다. $0,1,\pi$ 처럼 매개변수 없는 내부 논리식 하나로 유일하게 정해지는 수는 표준이고, 표준이 아닌 수가 있다고 선언한다. 모든 표준 자연수보다 큰 $\nu\in\mathbb N$ 이 그런 수다.

$\mathbb N$ 의 표준 유한 부분집합 $F$ 마다 $\max F+1$ 이 $F$ 의 원소를 모두 넘는다. 아래 정의 절의 이상화 공리는 이것에서 모든 표준 자연수를 한꺼번에 넘는 $\nu$ 를 준다. 표준 양수 $\varepsilon$ 을 잡으면 $1/\varepsilon$ 보다 큰 가장 작은 자연수는 표준 매개변수 $\varepsilon$ 으로 유일하게 정해지므로 아래 전이 절에 따라 표준이고, $\nu$ 는 그보다 크므로 $1/\nu\lt \varepsilon$ 이고, 초실수체 없이 무한소를 얻는다.

대가로 집합을 만드는 규칙이 좁아져 "표준 자연수 전체" 는 집합이 아니다. 표준 자연수 전체가 집합 $S$ 라면 $S$ 는 $0$ 을 담는다. $n$ 이 표준이면 $n+1$ 은 표준 매개변수 $n$ 으로 유일하게 정해지므로 전이에 따라 표준이고, 따라서 $S$ 는 다음 수로 닫혀 있다. [수학적 귀납법](mathematical-induction.md)으로 $S=\mathbb N$ 이어야 하는데 $\nu$ 는 $S$ 에 없으므로 모순이다. 내부집합론은 분류 공리꼴(axiom schema of separation)을 내부 논리식에만 쓰게 하므로 조건 $\mathrm{st}(n)$ 으로 $S$ 를 만들 수 없고, 그래서 이 모순은 생기지 않는다.[^1]

# 정의

## 언어와 공리꼴

IST 는 [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel set theory with choice)의 언어에 한 자리 술어 $\mathrm{st}$ 를 더하고 아래 세 공리꼴을 더한 것이다. $\mathrm{st}(x)$ 는 " $x$ 가 표준이다" 로 읽는다.

$\mathrm{st}$ 가 나오지 않는 논리식을 **내부 논리식(internal formula)**, 나오는 것을 **외부 논리식(external formula)** 이라 한다. $x\gt 0$ 은 내부 논리식이고, $\mathrm{st}(x)\wedge x\gt 0$ 은 외부 논리식이다. ZFC 의 분류 공리꼴과 치환 공리꼴(axiom schema of replacement)은 내부 논리식에만 쓴다.

## 이상화

이상화(idealization) 공리꼴은 다음이다. 내부 논리식 $R(x,y)$ 가 $x,y$ 밖의 자유변수를 가져도 되고, 그 변수의 값은 표준이 아니어도 된다. 이때 다음이 동치다.

$$
\forall^{\mathrm{st\thinspace fin}}F\quad \exists x\quad \forall y\in F\quad R(x,y)
\quad\Longleftrightarrow\quad
\exists x\quad \forall^{\mathrm{st}}y\quad R(x,y)
$$

왼쪽의 $\forall^{\mathrm{st\thinspace fin}}F$ 는 표준 유한집합 전체에 대한 한정이고, 오른쪽의 $\forall^{\mathrm{st}}y$ 는 표준 원소 전체에 대한 한정이다. 유한개씩 만족시킬 수 있으면 표준 원소 전체를 한꺼번에 만족시키는 것이 있다는 뜻이다. $R(x,y)$ 를 $x\in\mathbb N\wedge(y\in\mathbb N\to y\lt x)$ 로 두자. 왼쪽은 참이다. 표준 유한집합 $F$ 마다 $x$ 를 $F\cap\mathbb N$ 의 최댓값에 $1$ 을 더한 수로 잡으면 된다. 그러면 오른쪽이 모든 표준 자연수보다 큰 $\nu$ 를 준다.

## 전이

전이(transfer) 공리꼴은 다음이다. $A(x,t\_1,\dots,t\_k)$ 가 $x,t\_1,\dots,t\_k$ 밖에 자유변수가 없는 내부 논리식이고 $t\_1,\dots,t\_k$ 가 모두 표준이면

$$
\forall^{\mathrm{st}}x\quad A(x,t\_1,\dots,t\_k)\quad \Longrightarrow\quad \forall x\quad A(x,t\_1,\dots,t\_k)
$$

이다. 표준 대상만 써서 진술한 내부 성질은 표준 원소에서 확인하면 전부에서 성립한다. 위 꼴에 $\neg A$ 를 넣고 대우를 취하면, $A$ 를 만족시키는 $x$ 가 있을 때 표준 $x$ 로도 $A$ 를 만족시킬 수 있다. 그래서 표준 매개변수와 내부 논리식으로 유일하게 정해지는 대상은 표준이며, $0$, $\mathbb N$, $\mathbb R$, $\pi$ 가 그렇다.

## 표준화

표준화(standardization) 공리꼴은 다음이다. 표준 집합 $X$ 와 임의의 논리식 $P$ 에 대해, 표준 집합 $Y$ 가 있어 모든 표준 $z$ 에서

$$
z\in Y\iff z\in X\wedge P(z)
$$

가 성립한다. $Y$ 는 표준 원소만 보면 $P$ 로 걸러낸 것과 같고, 표준이 아닌 원소가 무엇인지는 말하지 않는다. $X=\mathbb N$, $P(z)$ 를 " $z$ 가 짝수" 로 두면 $Y$ 는 짝수 전체다. $P(z)$ 를 $\mathrm{st}(z)$ 로 두면 $Y$ 는 표준 원소를 모두 포함하는 표준 집합이고, 전이 공리로 $Y=\mathbb N$ 이다.

## 무한소와 근접

$x$ 가 **무한소(infinitesimal)** 라 함은 모든 표준 양수 $\varepsilon$ 에 대해 $\vert x\vert\lt \varepsilon$ 인 것이다. $x-y$ 가 무한소이면 $x\approx y$ 로 쓴다. $\vert x\vert$ 가 어떤 표준 수보다 작으면 $x$ 를 **유한(limited)** 이라 한다. 이 "유한" 은 집합이 유한(finite)하다는 뜻과 다르다. $\lbrace 0,\dots,\nu\rbrace$ 는 유한집합이지만 $\nu$ 는 유한이 아니다.

직관 절의 $1/\nu$ 는 무한소이고 유한이며, $\nu$ 는 유한이 아니다. $1/\nu\approx 0$ 이다.

# 성질

## 보존성

> IST 는 ZFC 의 보존적 확대(conservative extension)다. 내부 논리식으로 쓴 정리가 IST 에서 증명되면 ZFC 에서도 증명된다.

이 결과는 W. C. Powell 의 것이고 Nelson 의 논문 부록에 증명이 실려 있다. 부록의 증명은 초멱(ultrapower)과 Lévy–Montague 반영 원리(reflection principle)를 쓴다.[^1] IST 의 논리식을 같은 뜻의 내부 논리식으로 바꾸는 구문적 절차는 Nelson 의 1988년 논문 "The syntax of nonstandard analysis"(Annals of Pure and Applied Logic 38, 123–134)에 있다. 따라서 무한소를 쓴 증명은 내부 논리식으로 쓴 새 정리를 주지 않는다.

## 표준부분

> 유한인 실수 $x$ 마다 $x\approx s$ 인 표준 실수 $s$ 가 유일하게 있다.

표준화를 $X=\mathbb R$ 과 조건 $t\le x$ 에 적용해, 표준 $t$ 에 대해 $t\in A$ 와 $t\le x$ 가 동치인 표준 집합 $A$ 를 잡는다. $x$ 가 유한이므로 $\vert x\vert\le r$ 인 표준 $r$ 이 있다. $-r$ 은 $A$ 에 들고, $A$ 의 표준 원소는 모두 $r$ 이하이므로 전이로 $A$ 는 $r$ 로 위로 유계다. $s=\sup A$ 는 전이로 표준이다.

어떤 표준 $\varepsilon\gt 0$ 에 대해 $x\ge s+\varepsilon$ 이면 표준 수 $s+\varepsilon/2$ 가 $A$ 에 들어 상한에 어긋난다. $x\le s-\varepsilon$ 이면 $A$ 의 표준 원소가 모두 $s-\varepsilon$ 이하라서 전이로 $\sup A\le s-\varepsilon$ 이 되어 어긋난다. 그래서 $x\approx s$ 다. 두 표준 수 $s,s'$ 가 모두 $x$ 에 무한히 가까우면 $s-s'$ 는 표준인 무한소이고, 표준 무한소는 $0$ 뿐이므로 이런 $s$ 는 하나다.[^1] 이 $s$ 를 $x$ 의 **표준부분(standard part)** 이라 한다.

## 연속과 미분

표준 함수 $f$ 와 표준 점 $a$ 에 대해, $f$ 가 $a$ 에서 [연속](continuity.md)인 것과 $x\approx a$ 마다 $f(x)\approx f(a)$ 인 것이 동치다. 표준 함수 $f$ 가 표준 점 $a$ 에서 미분가능하다는 것은 $0$ 아닌 모든 무한소 $dx$ 에 대해 차분몫이 같은 표준 수 $L$ 에 무한히 가깝다는 것이고, 그 $L$ 이 [미분](derivative.md)계수다.[^1]

무한소 조건은 표준 점에서만 연속과 같다. $f(x)=x^2$ 은 모든 점에서 연속이지만, 유한이 아닌 $\nu$ 에서는 $(\nu+1/\nu)^2-\nu^2=2+1/\nu^2$ 이 무한소가 아니다.

## 외부 집합

"표준 자연수 전체", "무한소 전체", "유한인 실수 전체" 는 집합이 아니다. 무한소 전체가 집합 $I$ 라면 분류로 $\lbrace n\in\mathbb N: 1/(n+1)\notin I\rbrace$ 를 만들 수 있다. 이것은 유한인 자연수 전체이고, 표준 유한집합의 원소는 표준이므로 표준 자연수 전체가 되어 직관 절과 같은 모순이 나온다. 유한인 실수 전체도 같다. IST 는 이런 모임을 집합으로 만들지 않고 논리식으로만 다루며, Nelson 은 외부 술어로 부분집합을 정의하는 것을 불법 집합 형성(illegal set formation)이라 부른다.[^1]

# 활용

- 미적분의 재진술. 극한의 $\varepsilon$ 과 $\delta$ 를 무한소의 근접으로 바꾸면 한정사가 번갈아 나오는 $\forall\exists\forall$ 꼴이 근접 조건 하나로 바뀐다. 연속, 미분, [적분](riemann-integral.md), [균등수렴](uniform-convergence.md)이 모두 이 꼴로 다시 쓰인다.
- [Loeb 측도](loeb-measure.md). 초유한(hyperfinite) 집합 위의 세기 측도(counting measure)에서 진짜 측도를 얻는 구성은 외부 집합을 쓴다. 내부 공리계에서는 표준 초필터에 의한 초멱을 내부 세계의 부분 세계로 보는 방법으로 다시 짓는다(K. Hrbacek, M. Katz, "Constructing nonstandard hulls and Loeb measures in internal set theories", DOI 10.1017/bsl.2022.43, arXiv:2301.00367).
- 구성의 생략. 초필터와 몫을 거치지 않으므로 비표준 논법을 ZFC 의 확장 하나로 바로 쓴다.

[^1]: E. Nelson, "Internal set theory: a new approach to nonstandard analysis", Bulletin of the American Mathematical Society 83(6) (1977), 1165–1198, https://doi.org/10.1090/S0002-9904-1977-14398-X

# 연관 문서

## 선수지식

- [비표준 해석학](nonstandard-analysis.md)

## 더 알아보기

- [Radically elementary 확률론](radically-elementary-probability.md)

#logic #analysis #set_theory
