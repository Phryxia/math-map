# Feferman–Vaught 정리

# 개요

**Feferman–Vaught 정리(Feferman–Vaught theorem)** 는 구조들의 곱에서 [1차 논리](first-order-logic.md)의 논리식이 참인지를, 각 성분에서 어떤 논리식이 참인 자리의 집합들이 어떤 관계에 있는지로 바꿔 판정할 수 있다는 정리다[^1]. 체 두 개의 곱 $K_1\times K_2$ 에서 $0$ 이 아닌 원소마다 역원이 있는지 묻는다고 하자. 곱의 원소는 성분의 짝이라 이 물음은 성분마다 어느 자리가 $0$ 인지의 물음으로 갈린다. 정리는 이런 환원이 모든 1차 논리식에서 기계적으로 된다는 것이고, 그래서 성분들이 기본 동치(elementarily equivalent), 곧 같은 문장을 참으로 만들면 곱도 기본 동치라는 결론이 나온다.

# 직관

체 $K_1$, $K_2$ 의 곱 $R=K_1\times K_2$ 를 생각한다. 덧셈과 곱셈은 성분마다 한다. 문장

$$
\forall x\thinspace\bigl(x=0\lor\exists y\thinspace(x\cdot y=1)\bigr)
$$

이 $R$ 에서 참인지 본다. 원소 $f=(f(1),f(2))$ 가 $0$ 인 자리의 집합을 $Z(f)=\lbrace i: f(i)=0\rbrace$ 로 둔다. $f=0$ 인 것은 $Z(f)=\lbrace 1,2\rbrace$ 와 같다. $f$ 가 역원을 가지려면 두 성분이 모두 역원을 가져야 하고, 체에서는 $0$ 이 아닌 원소만 역원을 가지므로 이는 $Z(f)=\varnothing$ 과 같다. 그래서 문장은 "모든 $f$ 에서 $Z(f)$ 가 전체이거나 공집합이다" 로 바뀐다. 그런데 $(1,0)$ 은 $Z=\lbrace 2\rbrace$ 이므로 문장은 거짓이다. 성분이 하나뿐일 때만 참이다.

이 계산에서 성분의 체가 무엇인지는 "체에서 $x=0$ 이거나 $x$ 가 역원을 가진다" 는 사실로만 쓰였다. 나머지는 자리의 집합 $\lbrace 1,2\rbrace$ 의 부분집합에 관한 이야기였다. Feferman–Vaught 정리는 어떤 1차 논리식이든 이렇게 두 부분으로 나눌 수 있음을 보인다. 하나는 성분 안에서 참거짓을 정하는 유한 개의 논리식이고, 다른 하나는 그 논리식들이 참인 자리의 집합에 관한 [Boole 대수](boolean-algebras.md)의 논리식이다.

# 정의

## 직접곱

같은 언어 $L$ 의 공집합이 아닌 구조족 $(M_i)\_{i\in I}$ 의 **직접곱(direct product)** $\prod_{i\in I}M_i$ 는 곱집합 $\prod_{i\in I}M_i$ 를 바탕으로 하고, 함수 기호와 상수 기호는 성분마다 해석하며, 관계 기호 $P$ 는 모든 성분에서 성립할 때 성립한다고 정한 구조다. 원소는 $i$ 마다 $f(i)\in M_i$ 를 고른 함수 $f$ 다. 모든 $M_i$ 가 같은 $M$ 이면 거듭제곱 $M^I$ 라 쓴다.

예: 직관 절의 $K_1\times K_2$ 는 $I=\lbrace 1,2\rbrace$ 인 직접곱이다. 곱셈은 $(f\cdot g)(i)=f(i)\cdot g(i)$ 이고 상수 $1$ 은 $(1,1)$ 이다.

## 참인 자리의 집합

$L$ 의 논리식 $\psi(x_1,\dots,x_n)$ 과 곱의 원소 $f_1,\dots,f_n$ 에 대해, 성분에서 $\psi$ 가 참인 자리의 집합을 다음과 같이 쓴다.

$$
\Vert\psi(f_1,\dots,f_n)\Vert=\lbrace i\in I: M_i\models\psi(f_1(i),\dots,f_n(i))\rbrace
$$

이 집합은 $I$ 의 멱집합(power set) $\mathcal P(I)$ 의 원소다. $\mathcal P(I)$ 는 합집합, 교집합, 여집합, $\varnothing$, $I$ 를 연산과 상수로 두면 Boole 대수이고, 그 언어의 1차 논리식으로 $X\subseteq Y$ 나 $X=I$ 같은 관계를 적을 수 있다.

예: 직관 절에서 $\Vert x=0\Vert$ 를 $f=(1,0)$ 에 대해 계산하면 $\lbrace 2\rbrace$ 다.

# 성질

## 정리

정리. $L$ 의 논리식 $\varphi(x_1,\dots,x_n)$ 마다 $L$ 의 논리식 $\psi_1,\dots,\psi_m$ 과 Boole 대수 언어의 논리식 $\Phi(X_1,\dots,X_m)$ 이 있어, 공집합이 아닌 모든 구조족 $(M_i)\_{i\in I}$ 와 곱의 모든 원소 $\bar f=(f_1,\dots,f_n)$ 에 대해 다음이 성립한다. $\psi_j$ 의 자유변수는 $\varphi$ 의 자유변수 가운데 있다.

$$
\prod_{i\in I}M_i\models\varphi(\bar f)\iff\mathcal P(I)\models\Phi\bigl(\Vert\psi_1(\bar f)\Vert,\dots,\Vert\psi_m(\bar f)\Vert\bigr)
$$

$\psi_j$ 와 $\Phi$ 는 $\varphi$ 에서 알고리즘으로 얻는다[^1]. 원 논문은 Feferman 과 Vaught 의 1959 년 논문이다[^1]. 이 판본에서 $\Phi$ 는 곱의 원소를 넘나드는 한정사를 $I$ 의 부분집합을 넘나드는 한정사로 바꾸어 얻으므로, 한정사 제거(quantifier elimination)의 한 꼴로 볼 수 있다[^1].

## 증명

$\varphi$ 의 구성에 대한 귀납법이다.

원자 논리식. $\varphi$ 가 원자 논리식이면 $\psi_1=\varphi$, $\Phi(X_1)$ 을 논리식 $X_1=I$ 로 둔다. 함수 기호를 성분마다 해석하므로 항의 값도 성분마다 계산되고, 등호와 관계 기호는 모든 성분에서 성립할 때 곱에서 성립하기 때문이다.

부정과 논리곱. $\lnot\varphi$ 는 $\varphi$ 의 $\psi_j$ 를 그대로 쓰고 $\Phi$ 를 $\lnot\Phi$ 로 바꾼다. $\varphi\land\varphi'$ 은 두 목록을 이어 붙이고 $\Phi\land\Phi'$ 을 쓴다.

존재 한정사. $\varphi(x,\bar y)$ 가 $\psi_1,\dots,\psi_k$ 와 $\Phi$ 로 정해진다고 하자. $\varepsilon\in\lbrace 0,1\rbrace^k$ 마다 $\psi^1=\psi$, $\psi^0=\lnot\psi$ 로 두고 다음 논리식을 만든다.

$$
\theta_\varepsilon(\bar y)=\exists x\thinspace\bigwedge_{j=1}^k\psi_j^{\varepsilon_j}(x,\bar y)
$$

$\theta_\varepsilon$ 는 $2^k$ 개다[^2]. 부분집합 $X_1,\dots,X_k$ 에 대해 $X^1=X$, $X^0=I\setminus X$ 로 두고 $A_\varepsilon=\bigcap_j X_j^{\varepsilon_j}$ 라 하면 $A_\varepsilon$ 들은 $I$ 를 나눈다. 이제 다음을 보인다.

$$
\prod_i M_i\models\exists x\thinspace\varphi(x,\bar g)\iff\exists X_1\cdots\exists X_k\thinspace\Bigl(\Phi(X_1,\dots,X_k)\land\bigwedge_\varepsilon A_\varepsilon\subseteq\Vert\theta_\varepsilon(\bar g)\Vert\Bigr)
$$

왼쪽이 참이면 증인 $f$ 를 잡고 $X_j=\Vert\psi_j(f,\bar g)\Vert$ 로 둔다. 귀납 가정으로 $\Phi(X_1,\dots,X_k)$ 가 참이다. $i\in A_\varepsilon$ 이면 $f(i)$ 가 $i$ 번째 성분에서 $\bigwedge_j\psi_j^{\varepsilon_j}$ 의 증인이므로 $i\in\Vert\theta_\varepsilon(\bar g)\Vert$ 다.

오른쪽이 참이면 그런 $X_j$ 를 잡는다. $i$ 는 정확히 하나의 $A_\varepsilon$ 에 들고, 그 $\varepsilon$ 에 대해 $M_i\models\theta_\varepsilon(\bar g(i))$ 이므로 $\bigwedge_j\psi_j^{\varepsilon_j}$ 의 증인 $a_i\in M_i$ 가 있다. $f(i)=a_i$ 로 두면 $\Vert\psi_j(f,\bar g)\Vert=X_j$ 가 정확히 맞는다. 귀납 가정으로 곱에서 $\varphi(f,\bar g)$ 가 참이다. $I$ 가 무한이면 $a_i$ 를 고르는 데 [선택 공리](axiom-of-choice.md)를 쓴다.

오른쪽 식에서 $A_\varepsilon$ 과 포함 관계는 Boole 대수의 연산으로 적히므로, $\theta_\varepsilon$ 들과 이 식이 $\exists x\thinspace\varphi$ 를 정한다.

## 곱과 기본 동치

따름정리. 모든 $i$ 에서 $M_i\equiv N_i$ 이면 $\prod_i M_i\equiv\prod_i N_i$ 다. Feferman 과 Vaught 는 직접곱이 기본 동치를 지킨다는 것을 증명했다[^3].

증명. 문장 $\varphi$ 에 정리를 쓰면 $\psi_j$ 의 자유변수가 $\varphi$ 의 자유변수 가운데 있으므로 $\psi_j$ 도 문장이다. 그래서 $\Vert\psi_j\Vert=\lbrace i: M_i\models\psi_j\rbrace$ 이고, $M_i\equiv N_i$ 이므로 두 곱에서 이 집합이 같다. 두 곱 모두 $\mathcal P(I)$ 에서 같은 $\Phi$ 를 같은 집합에 대해 판정한다.

특히 $M\equiv N$ 이면 $M^I\equiv N^I$ 다. 거듭제곱에서는 문장 $\psi_j$ 가 참인 자리의 집합이 $I$ 아니면 $\varnothing$ 이므로, $M^I$ 의 문장의 참거짓은 $M$ 의 이론과 $\mathcal P(I)$ 만으로 정해진다.

## 필터로 나눈 곱

[초곱](ultraproducts.md)처럼 필터 $F$ 로 나눈 곱 $\prod_i M_i/F$ 에서도 모든 1차 논리식은 유한 개의 논리식이 참인 자리의 집합 $X_j=\Vert\psi_j(\bar f)\Vert$ 들로 정해진다[^2]. 초필터로 나눈 곱에서는 이 결과가 Łoś 정리로 이어진다[^1]. 초곱 문서의 Łoś 정리가 말하는 것은 그 가장 단순한 꼴로, 참거짓이 $\Vert\varphi(\bar f)\Vert$ 하나가 초필터에 드는지로 정해진다는 것이다.

# 활용

- 결정 가능성. 성분의 이론이 결정 가능하면 곱의 이론의 판정이 Boole 대수의 이론의 판정으로 넘어간다. 곱셈만 있는 자연수의 이론인 Skolem 산술(Skolem arithmetic)은 산술의 기본 정리로 $(\mathbb N,\cdot)$ 를 [Presburger 산술](presburger-arithmetic.md)의 구조들의 일반화된 곱으로 보아 결정 가능하다[^1]. 자연수 하나는 소수마다 지수를 하나씩 고른 것이고, 지수가 $0$ 이 아닌 소수는 유한 개다. 그래서 이 곱에서는 몇몇 자리의 집합이 유한하다는 조건을 Boole 대수 쪽에서 다뤄야 한다[^1].
- 보편대수. 항등식이 직접곱으로 옮겨 간다는 사실을 한정사가 있는 임의의 논리식으로 넓힌 것이 이 정리다[^1]. 직관 절처럼 체의 곱이 체가 아님도 같은 계산으로 나온다.
- 앞선 결과. Mostowski 의 1952 년 결과는 이론의 직접곱을 다뤘고, Feferman–Vaught 정리는 그것을 넓혔다[^1].

[^1]: "Feferman–Vaught theorem", Wikipedia, https://en.wikipedia.org/wiki/Feferman%E2%80%93Vaught_theorem. 원 논문은 S. Feferman, R. L. Vaught, "The first order properties of products of algebraic systems", Fundamenta Mathematicae 47 (1959), 57–103.
[^2]: W. Boney, "The Feferman-Vaught theorem", 강의 노트, https://wboney.wp.txstate.edu/files/2020/07/FefermanVaughtNotes.pdf.
[^3]: Y. Vourtsanis, "A direct proof of the Feferman-Vaught theorem and other preservation theorems in products", The Journal of Symbolic Logic 56 (1991), 632–636, DOI 10.2307/2274705.

# 연관 문서

## 선수지식

- [초곱](ultraproducts.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #algebra #foundations
