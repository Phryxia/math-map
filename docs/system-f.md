# System F

# 개요

**System F** 는 타입을 변수로 받아 그 변수에 대해 추상할 수 있게 한 타입 lambda calculus 로, 다형 lambda calculus(polymorphic lambda calculus) 또는 2차 lambda calculus(second-order lambda calculus)라고도 한다[^1]. 참거짓의 타입을 $\mathbb B$, 자연수의 타입을 $\mathbb N$ 이라 하자. 항등함수 $\lambda x.x$ 는 $\mathbb B\to\mathbb B$ 로도 $\mathbb N\to\mathbb N$ 으로도 쓰이지만, 단순 타입 lambda calculus 에서는 타입마다 따로 적은 항등함수가 필요하다. System F 는 "모든 타입 $X$ 에 대해 $X\to X$" 라는 타입 하나를 주어 항등함수를 한 번만 적게 한다. [Curry–Howard 대응](curry-howard.md)에서 이 $\forall$ 은 명제 변수에 대한 전칭에 해당하므로, System F 는 2차 명제 논리의 증명 체계로 읽힌다.

# 직관

단순 타입 lambda calculus 에서 타입은 기본 타입과 $\sigma\to\tau$ 로만 짓는다. 그래서 $\lambda x.x$ 에 타입을 붙이면 $\lambda x\colon\mathbb B.\thinspace x$ 와 $\lambda x\colon\mathbb N.\thinspace x$ 는 다른 항이다. 목록을 뒤집는 함수, 두 함수를 합성하는 함수처럼 원소의 타입을 보지 않는 함수는 모두 이렇게 타입마다 복사된다.

복사를 없애려면 타입 자체를 인자로 받으면 된다. 항등함수는 먼저 타입 $X$ 를 받고, 그다음 $X$ 의 값 $x$ 를 받아 $x$ 를 돌려준다. 이것을 $\Lambda X.\thinspace\lambda x\colon X.\thinspace x$ 로 쓰고, 그 타입을 $\forall X.\thinspace X\to X$ 로 쓴다. 쓸 때는 타입을 먼저 넣는다. 이 항에 $\mathbb B$ 를 넣으면 $\lambda x\colon\mathbb B.\thinspace x$ 가 되고, $\mathbb N$ 을 넣으면 $\lambda x\colon\mathbb N.\thinspace x$ 가 된다. System F 에는 기본 타입이 없지만, $\mathbb B$ 와 $\mathbb N$ 도 정의 절의 자료형 부호화처럼 $\forall$ 타입으로 지을 수 있다.

# 정의

## 타입과 항

타입 변수 $X, Y,\dots$ 를 두고 타입을 다음과 같이 짓는다.

$$
\tau\thickspace ::=\thickspace X\thickspace\mid\thickspace \tau\to\tau\thickspace\mid\thickspace \forall X.\thinspace\tau
$$

항은 단순 타입 lambda calculus 의 변수, 추상, 적용에 타입 추상 $\Lambda X.\thinspace t$ 와 타입 적용 $t\thinspace\lbrack\tau\rbrack$ 를 더해 짓는다.

$$
t\thickspace ::=\thickspace x\thickspace\mid\thickspace \lambda x\colon\tau.\thinspace t\thickspace\mid\thickspace t\thinspace t\thickspace\mid\thickspace \Lambda X.\thinspace t\thickspace\mid\thickspace t\thinspace\lbrack\tau\rbrack
$$

## 타입 규칙

문맥 $\Gamma$ 는 $x:\tau$ 꼴의 변수 선언의 목록이고, $\Gamma\vdash t:\tau$ 는 문맥 $\Gamma$ 에서 항 $t$ 가 타입 $\tau$ 를 가진다는 판단이다. 단순 타입 lambda calculus 의 규칙은 변수, 추상(λ 규칙), 적용의 셋이다.

$$
\frac{x:\tau\in\Gamma}{\Gamma\vdash x:\tau}\qquad
\frac{\Gamma,x:\sigma\vdash t:\tau}{\Gamma\vdash\lambda x\colon\sigma.\thinspace t:\sigma\to\tau}\qquad
\frac{\Gamma\vdash s:\sigma\to\tau\quad\Gamma\vdash t:\sigma}{\Gamma\vdash s\thinspace t:\tau}
$$

System F 는 여기에 다음 두 규칙을 더한다[^1]. $\tau\lbrack X:=\sigma\rbrack$ 는 $\tau$ 에 자유롭게 나타나는 $X$ 를 모두 $\sigma$ 로 바꾼 타입이다. 첫 규칙에서 $X$ 는 문맥 $\Gamma$ 의 어느 타입에도 자유롭게 나타나지 않아야 한다.

$$
\frac{\Gamma\vdash t:\tau}{\Gamma\vdash\Lambda X.\thinspace t:\forall X.\thinspace\tau}\qquad
\frac{\Gamma\vdash t:\forall X.\thinspace\tau}{\Gamma\vdash t\thinspace\lbrack\sigma\rbrack:\tau\lbrack X:=\sigma\rbrack}
$$

축약에는 함수 적용 $(\lambda x\colon\sigma.\thinspace t)\thinspace s$ 를 $t$ 의 $x$ 에 $s$ 를 넣은 항 $t\lbrack x:=s\rbrack$ 로 바꾸는 β 축약에, 타입 적용의 축약을 더한다.

$$
(\Lambda X.\thinspace t)\thinspace\lbrack\sigma\rbrack\quad\rightsquigarrow\quad t\lbrack X:=\sigma\rbrack
$$

항등함수 $\mathrm{id}=\Lambda X.\thinspace\lambda x\colon X.\thinspace x$ 를 확인한다. $x:X\vdash x:X$ 에서 λ 규칙으로 $\vdash\lambda x\colon X.\thinspace x:X\to X$ 이다. 빈 문맥에는 $X$ 가 없으므로 첫 규칙으로 $\vdash\mathrm{id}:\forall X.\thinspace X\to X$ 이다. 둘째 규칙으로 $\mathrm{id}\thinspace\lbrack Y\to Y\rbrack:(Y\to Y)\to(Y\to Y)$ 이고, 이 항은 $\lambda x\colon Y\to Y.\thinspace x$ 로 축약된다.

## 자료형의 부호화

System F 에는 기본 타입이 없어도 참거짓과 자연수를 타입으로 지을 수 있다. 참거짓의 타입과 두 값은 다음과 같다.

$$
\mathbb B=\forall X.\thinspace X\to X\to X,\qquad
\mathrm{true}=\Lambda X.\thinspace\lambda x\colon X.\thinspace\lambda y\colon X.\thinspace x,\qquad
\mathrm{false}=\Lambda X.\thinspace\lambda x\colon X.\thinspace\lambda y\colon X.\thinspace y
$$

$b:\mathbb B$ 와 $u,v:\sigma$ 에 대해 $b\thinspace\lbrack\sigma\rbrack\thinspace u\thinspace v$ 는 $b$ 가 $\mathrm{true}$ 이면 $u$, $\mathrm{false}$ 이면 $v$ 로 축약되므로 조건문 노릇을 한다.

자연수의 타입은 다음과 같다.

$$
\mathbb N=\forall X.\thinspace(X\to X)\to X\to X
$$

자연수 $n$ 은 함수 $f$ 를 $n$ 번 적용하는 항 $\bar n=\Lambda X.\thinspace\lambda f\colon X\to X.\thinspace\lambda x\colon X.\thinspace f^n\thinspace x$ 로 부호화한다[^1]. 여기서 $f^0\thinspace x=x$, $f^{n+1}\thinspace x=f\thinspace(f^n\thinspace x)$ 다. 다음 수를 주는 함수는 다음과 같다.

$$
\mathrm{succ}=\lambda n\colon\mathbb N.\thinspace\Lambda X.\thinspace\lambda f\colon X\to X.\thinspace\lambda x\colon X.\thinspace f\thinspace(n\thinspace\lbrack X\rbrack\thinspace f\thinspace x)
$$

$\mathrm{succ}\thinspace\bar 0$ 을 축약하면 $\bar 0\thinspace\lbrack X\rbrack\thinspace f\thinspace x$ 가 $x$ 가 되어 $\Lambda X.\thinspace\lambda f.\thinspace\lambda x.\thinspace f\thinspace x$, 곧 $\bar 1$ 이 나온다.

# 성질

## 강한 정규화

System F 의 타입이 붙은 항은 어떤 순서로 축약해도 유한 단계 안에 정규형에 이른다[^1]. 정규형은 더 축약할 자리가 없는 항이다.

## 닫힌 항의 수

타입이 그 타입의 항을 얼마나 좁히는지 보려고, 한 타입의 닫힌 항(자유변수가 없는 항)을 센다. 뒤의 2차 명제 논리 절과 활용 절이 이 결과를 쓴다. 강한 정규화에 따라 모든 닫힌 항은 정규형으로 축약되므로, 정규형만 세면 된다.

정규형은 추상($\lambda$ 나 $\Lambda$)이거나, 변수 하나를 머리로 하고 거기에 인자를 적용한 꼴이다. 닫힌 정규형에는 머리가 될 자유변수가 없으므로 맨 바깥이 추상이다. 타입 $\forall X.\thinspace X\to X$ 의 닫힌 정규형을 찾는다. 타입이 $\forall$ 으로 시작하므로 항은 $\Lambda X$ 로 시작하고, 다음 타입이 $X\to X$ 이므로 그 안은 $\lambda x\colon X$ 로 시작한다. 남은 몸통은 문맥 $x:X$ 에서 타입 $X$ 의 정규형이어야 한다. 타입 $X$ 는 $\to$ 나 $\forall$ 꼴이 아니므로 몸통은 추상일 수 없고, 머리가 될 변수는 $x$ 하나이며 $x$ 는 함수가 아니어서 인자를 받지 못한다. 그래서 몸통은 $x$ 다. 그래서 이 타입의 닫힌 정규형은 $\mathrm{id}$ 하나뿐이다.

같은 논증으로 $\mathbb B=\forall X.\thinspace X\to X\to X$ 의 닫힌 정규형은 몸통이 $x$ 이거나 $y$ 인 $\mathrm{true}$ 와 $\mathrm{false}$ 둘뿐이다. 타입 $\forall X.\thinspace X$ 의 닫힌 정규형은 $\Lambda X$ 다음에 아무 변수도 없는 문맥에서 타입 $X$ 의 항이 필요하므로 없다.

## 2차 명제 논리

Curry–Howard 대응으로 System F 는 2차 명제 직관주의 논리에 대응한다[^1]. 타입 변수는 명제 변수, $\to$ 는 함의, $\forall X$ 는 모든 명제에 대한 전칭이다. 다른 연결사는 $\forall$ 과 $\to$ 로 정의한다.

$$
\bot=\forall X.\thinspace X,\qquad A\wedge B=\forall X.\thinspace(A\to B\to X)\to X,\qquad A\vee B=\forall X.\thinspace(A\to X)\to(B\to X)\to X
$$

앞 절에서 $\forall X.\thinspace X$ 의 닫힌 항이 없음을 보였으므로 $\bot$ 은 증명되지 않고, 이 논리는 일관적이다.

## 타입 추론

프로그래밍 언어에서는 $\lambda x\colon\tau$ 의 $\tau$ 같은 타입 주석을 생략하고 기계가 타입을 찾아 주기를 바란다. 그런데 System F 에서는 항에 타입 주석을 적지 않은 판에서 항이 타입을 가지는지를 기계적으로 판정할 수 없다[^1]. 그래서 이 문서의 항처럼 타입 주석을 적은 판에서 타입을 검사한다.

# 활용

- 원소의 타입을 보지 않는 함수. 원소 타입이 $X$ 인 목록의 타입을 $\mathrm{List}\thinspace X$ 라 하면, 목록 뒤집기는 $\forall X.\thinspace\mathrm{List}\thinspace X\to\mathrm{List}\thinspace X$ 하나로 모든 원소 타입에 쓰인다. 함수가 원소의 타입을 모르면 그 함수가 할 수 있는 일이 줄어든다. 닫힌 항의 수 절에서 보았듯 $\forall X.\thinspace X\to X$ 의 함수는 받은 값을 그대로 돌려줄 수밖에 없다.
- [Martin-Löf 타입 이론](martin-lof-type-theory.md)이 타입을 항에 의존하게 하는 쪽으로 단순 타입을 넓힌다면, System F 는 항을 타입에 의존하게 하는 쪽으로 넓힌다.

[^1]: System F, Wikipedia — 정의, 타입 규칙, Church 수, 강한 정규화, 2차 명제 직관주의 논리와의 대응, 타입 주석 없는 판의 타입 추론 불가능성. https://en.wikipedia.org/wiki/System_F

# 연관 문서

## 선수지식

- [Curry–Howard 대응](curry-howard.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #computation
