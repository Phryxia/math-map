# Curry–Howard 대응

# 개요

**Curry–Howard 대응(Curry–Howard correspondence)** 은 논리의 증명과 프로그램을 같은 대상의 두 표기법으로 보는 대응이다. " $A$ 이고 $B$ 이면 $A$" 의 증명은 두 값의 순서쌍을 받아 첫 성분을 돌려주는 함수와 같은 모양이다. Curry–Howard 대응은 명제를 타입으로, 증명을 그 타입의 프로그램으로 읽어, 증명을 검사하는 일을 프로그램의 타입 검사로 바꾼다.

# 직관

" $A$ 이고 $B$ 이면 $A$" 를 증명한다. " $A$ 이고 $B$" 를 가정하면 그 가정에서 $A$ 를 꺼낼 수 있고, 가정을 거두면 " $A$ 이고 $B$ 이면 $A$" 가 된다. 같은 일을 프로그램으로 쓰면 순서쌍 $p$ 를 받아 첫 성분을 돌려주는 함수 $\lambda p.\thinspace\mathrm{fst}\thinspace p$ 다. 가정 하나가 함수의 인자 하나이고, 가정에서 $A$ 를 꺼내는 단계가 첫 성분을 꺼내는 연산이다.

같은 맞춤은 연결사마다 된다. $A \to B$ 의 증명은 $A$ 의 증명을 받아 $B$ 의 증명을 돌려주는 함수이고, $A \wedge B$ 의 증명은 두 증명의 순서쌍이다. $A \vee B$ 의 증명은 어느 쪽인지 표시된 증명 하나다. 프로그램 쪽에서 순서쌍 $(a,b)$ 를 모은 타입을 곱 타입(product type) $A\times B$, 왼쪽 값 $\mathrm{inl}\thinspace a$ 와 오른쪽 값 $\mathrm{inr}\thinspace b$ 를 모은 타입을 합 타입(sum type) $A+B$, 값이 하나뿐인 타입을 단위 타입(unit type), 값이 없는 타입을 빈 타입(empty type)이라 한다. 결과의 타입이 인자에 따라 바뀌는 함수의 타입은 의존 함수 타입(dependent function type), 둘째 성분의 타입이 첫 성분에 따라 바뀌는 순서쌍의 타입은 의존 쌍 타입(dependent pair type)이다. 이 해석은 [직관주의 논리](intuitionism.md)의 증명 해석이고, 프로그램 쪽은 [lambda calculus](lambda-calculus.md)로 적는다.

| 논리 | 타입 | 프로그램 |
|---|---|---|
| $A \to B$ | 함수 타입 | $\lambda$ 추상 |
| $A \wedge B$ | 곱 타입 | 순서쌍 |
| $A \vee B$ | 합 타입 | 태그 붙은 값 |
| $\top$ | 단위 타입 | 유일한 값 |
| $\bot$ | 빈 타입 | 값이 없음 |
| $\neg A$ | $A \to \bot$ | 빈 타입으로 가는 함수 |
| $\forall x.P(x)$ | 의존 함수 타입 | 인자에 따라 결과 타입이 변하는 함수 |
| $\exists x.P(x)$ | 의존 쌍 타입 | 증인과 증명의 쌍 |

# 정의

## 단순 타입 lambda calculus

**단순 타입 lambda calculus(simply typed lambda calculus)** 는 기본 타입과 $\sigma \to \tau$ 로 만든 타입을 항에 붙이고, 변수와 타입의 쌍 $x:\sigma$ 를 늘어놓은 목록인 문맥(context) $\Gamma$ 아래에서 다음 세 규칙으로 항의 타입을 판정하는 체계다.

$$
\frac{(x:\sigma)\in\Gamma}{\Gamma\vdash x:\sigma}\qquad
\frac{\Gamma,x:\sigma\vdash t:\tau}{\Gamma\vdash\lambda x.t:\sigma\to\tau}\qquad
\frac{\Gamma\vdash t:\sigma\to\tau\quad\Gamma\vdash u:\sigma}{\Gamma\vdash t\thinspace u:\tau}
$$

첫 규칙으로 $x:\sigma,y:\tau\vdash x:\sigma$ 다. 둘째 규칙으로 $y$ 를 거두면 $x:\sigma\vdash\lambda y.x:\tau\to\sigma$ 이고, 한 번 더 쓰면 $\vdash\lambda x.\lambda y.x:\sigma\to(\tau\to\sigma)$ 다. 문맥에 $u:\sigma$ 가 있으면 셋째 규칙으로 $u:\sigma\vdash(\lambda x.\lambda y.x)\thinspace u:\tau\to\sigma$ 다.

## 자연연역과의 대조

같은 세 규칙에서 타입 이름을 명제로 바꾸면 자연연역(natural deduction)의 가정, $\to$ 도입, $\to$ 제거가 된다.

$$
\frac{A\in\Gamma}{\Gamma\vdash A}\qquad
\frac{\Gamma,A\vdash B}{\Gamma\vdash A\to B}\qquad
\frac{\Gamma\vdash A\to B\quad\Gamma\vdash A}{\Gamma\vdash B}
$$

앞 절의 유도에서 항을 지우면 $A,B\vdash A$ 에서 $\to$ 도입을 두 번 써서 $\vdash A\to(B\to A)$ 를 얻는 증명이 된다. 항을 지우면 증명이 되고, 증명에 항을 붙이면 프로그램이 된다.

## 절단과 β 축약

$\to$ 도입 바로 뒤에 $\to$ 제거가 오는 자리를 우회(detour)라 하고, [시퀀트 계산](sequent-calculus.md)(sequent calculus)에서는 같은 자리가 절단(cut)이다. 이 문서에서는 절단이라 부른다. 절단을 없애는 변환을 β 축약(β-reduction)이라 한다.

$$
(\lambda x.t)\thinspace u\ \rightsquigarrow\ t\lbrack x:=u\rbrack
$$

$x:A$, $t:B$, $u:A$ 일 때 왼쪽은 가정 $x$ 를 세워 $B$ 를 얻은 뒤 그 가정을 실제 증명으로 채운 증명이고, 오른쪽은 대입을 미리 수행한 직접 증명이다. $(\lambda x.\lambda y.x)\thinspace u\rightsquigarrow\lambda y.u$ 는 $A\to(B\to A)$ 의 증명에 $A$ 의 증명 $u$ 를 넣어 $B\to A$ 의 증명을 얻는 절단을 없앤 것이다.

# 성질

## 배중률의 부재

$A \vee \neg A$ 의 증명은 왼쪽 또는 오른쪽이라는 답을 내놓아야 한다. 명제 변수 $A$ 에 대해 $A\vee\neg A$ 의 닫힌 정규형 항은 $\mathrm{inl}\thinspace a$ 나 $\mathrm{inr}\thinspace f$ 여야 하는데, 빈 문맥에는 $A$ 의 항도 $\neg A$ 의 항도 없으므로 그런 항은 없다. 구체적인 명제에서도 같은 일이 생긴다. "모든 프로그램은 정지하거나 정지하지 않는다" 의 구성적 증명이 있다면 그 증명은 [정지 문제](halting-problem.md)를 푸는 프로그램이 된다. 직관주의 논리에서 배중률이 정리가 아닌 것이 계산 쪽에서는 이렇게 나타난다.

## 정규화와 일관성

단순 타입 lambda calculus 는 강한 정규화(strong normalization) 성질을 가진다. 타입이 붙은 항은 어떤 순서로 축약해도 유한 단계 안에 정규형에 도달한다. 논리 쪽에서는 모든 증명을 절단 없는 형태로 정리할 수 있다는 뜻이고, 빈 타입 $\bot$ 를 더한 체계에는 $\bot$ 의 값을 만드는 규칙이 없으므로 $\bot$ 의 닫힌 정규형 항은 없고, 일관성이 따라온다.

고정점 연산자 $\mathrm{fix}:(A\to A)\to A$ 로 무한 재귀를 허용하면 $\mathrm{fix}\thinspace(\lambda x.x):\bot$ 이므로 $\bot$ 를 증명할 수 있어 논리로서 일관성을 잃는다. 그래서 증명 보조기(proof assistant)는 재귀를 정지가 보장되는 꼴로 제한한다.

## 고전 논리와 제어 연산자

배중률이나 이중부정 제거를 추가하면 다른 프로그램 개념이 대응한다. [Peirce 법칙](peirce-law.md) $((A \to B) \to A) \to A$ 는 call/cc 같은 제어 연산자(control operator)의 타입이다. 고전적 증명에서 뽑아낸 프로그램은 계산 도중 이전 지점으로 되돌아가 답을 바꾼다. 존재만 보이고 대상을 주지 않는 고전적 증명의 성격이 계산에서는 백트래킹으로 나타난다.

## 범주론적 판본

곱 타입과 단위 타입을 더한 단순 타입 lambda calculus 는 [데카르트 닫힌 범주](cartesian-closed-categories.md)의 내부 언어(internal language)다. 데카르트 닫힌 범주는 유한 곱과, 사상 $C\times A\to B$ 와 사상 $C\to B^A$ 가 일대일로 대응하는 지수 대상(exponential object) $B^A$ 를 갖는 범주이고, 곱 타입은 곱, 함수 타입은 지수 대상에 해당한다. 논리·계산·범주의 삼각 대응을 Curry–Howard–Lambek 대응이라 부른다.

## 조합자와 공리

조합자(combinator) $K$ 와 $S$ 는 다음 두 항이다.

$$
K=\lambda x.\lambda y.\thinspace x,\qquad S=\lambda x.\lambda y.\lambda z.\thinspace x\thinspace z\thinspace(y\thinspace z)
$$

두 항의 타입은 다음과 같고, 이 둘이 함의 논리의 두 공리다.

$$
\begin{aligned}
K&:A\to(B\to A)\cr
S&:(A\to(B\to C))\to((A\to B)\to(A\to C))
\end{aligned}
$$

커링과 그 역이 곱과 함수 사이의 [수반](adjunctions.md)을 준다.

$S\thinspace K\thinspace K\thinspace z\rightsquigarrow K\thinspace z\thinspace(K\thinspace z)\rightsquigarrow z$ 이므로 $I=S\thinspace K\thinspace K$ 는 항등함수다. 첫 $K$ 에 타입 $A\to((B\to A)\to A)$, 둘째 $K$ 에 $A\to(B\to A)$ 를 주면 $S$ 의 공리에 함의 제거를 두 번 써서 $A\to A$ 가 나온다. $I$ 는 이 유도를 항으로 쓴 것이다.

# 활용

- Coq, Lean, Agda 는 정리를 타입으로 쓰고 증명을 그 타입의 항으로 만든다. 타입 검사기가 증명 검사기이므로 신뢰 기반이 작은 핵심부로 좁혀진다.
- 구성적 증명에서 프로그램을 추출할 수 있다. $\forall x\thinspace\exists y\thinspace P(x,y)$ 를 구성적으로 증명하면, 그 증명이 $x$ 를 받아 $P(x,y)$ 를 만족하는 $y$ 를 내는 알고리즘이고 명세의 충족은 이미 보장된다.
- 프로그래밍 언어의 타입 기능은 논리 쪽 대응물을 가진다. [System F](system-f.md)의 다형성은 2 차 논리의 전칭 한정, [Martin-Löf 타입 이론](martin-lof-type-theory.md)의 의존 타입은 술어논리의 한정기호, 선형 타입은 선형논리에 대응한다.

# 연관 문서

## 선수지식

- [Lambda calculus](lambda-calculus.md)
- [직관주의](intuitionism.md)

## 더 알아보기

- [Martin-Löf 타입 이론](martin-lof-type-theory.md)
- [System F](system-f.md)

#logic #computation
