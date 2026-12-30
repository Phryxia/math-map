# Martin-Löf 타입 이론

# 개요

**Martin-Löf 타입 이론(Martin-Löf type theory)** 은 타입이 항에 의존할 수 있게 한 타입 이론으로, 직관주의 타입 이론(intuitionistic type theory)이라고도 한다[^1]. 단순 타입으로는 "자연수 $n$ 마다 $n+0=n$ 이다" 를 하나의 타입으로 적을 수 없다. 등식 $n+0=n$ 이 $n$ 에 따라 다른 명제이기 때문이다. 이 이론은 $n$ 에 따라 바뀌는 타입의 족을 허용하고, 그 족 위의 함수 타입 $\Pi$ 와 쌍 타입 $\Sigma$ 로 전칭과 존재를 적는다. 그러면 [Curry–Howard 대응](curry-howard.md)이 1차 술어논리까지 넓어져, 수학의 정리를 타입으로, 증명을 그 타입의 항으로 적고 기계로 검사할 수 있다.

# 직관

단순 타입 lambda calculus 에서 타입은 $\mathbb N$, $\mathbb N\to\mathbb N$ 처럼 고정된 이름이다. 덧셈을 둘째 인자에 대한 재귀로 정의한다.

$$
n+0=n,\qquad n+\mathrm{succ}(m)=\mathrm{succ}(n+m)
$$

이 정의로 $n+0$ 은 계산만으로 $n$ 이 된다. 그래서 등식 $n+0=n$ 의 증명은 "같은 것은 같다" 하나로 충분하다. 그런데 이 증명의 타입은 $n$ 마다 다르다. $3+0=3$ 의 증명과 $5+0=5$ 의 증명은 다른 명제의 증명이다. 모든 $n$ 에 대한 증명은 $n$ 을 받아 $n+0=n$ 의 증명을 돌려주는 함수이고, 이 함수의 결과 타입은 인자 $n$ 에 따라 바뀐다.

존재도 같다. " $2$ 를 두 번 더하면 $4$ 인 수가 있다" 의 증명은 증인 $2$ 와 $2+2=4$ 의 증명의 쌍이다. 둘째 성분의 타입 $2+2=4$ 는 첫 성분 $2$ 에 따라 정해진다.

# 정의

## 판정

이 이론의 기본 진술은 판정(judgement)이다. 판정은 네 꼴이다[^1].

$$
A\thickspace\mathrm{type},\qquad a:A,\qquad A=A',\qquad a=a':A
$$

차례로 " $A$ 는 타입이다", " $a$ 는 타입 $A$ 의 항이다", "두 타입이 같다", "두 항이 타입 $A$ 의 항으로서 같다" 를 뜻한다. 변수와 타입의 쌍 $x:A$ 를 늘어놓은 목록을 문맥(context) $\Gamma$ 라 하고, 문맥 아래의 판정을 $\Gamma\vdash a:A$ 로 쓴다. 판정의 같음은 계산으로 같다는 뜻이고, 증명할 명제가 아니다.

## Π 타입

문맥 $x:A$ 아래에서 $B$ 가 타입이면, 곧 $B$ 가 $x$ 에 따라 바뀌는 타입의 족이면, **의존 함수 타입(dependent function type)** $\Pi x\colon A.\thinspace B$ 가 있다. 항을 짓는 규칙과 쓰는 규칙, 계산 규칙은 다음과 같다[^1].

$$
\frac{\Gamma,x:A\vdash b:B}{\Gamma\vdash\lambda x.b:\Pi x\colon A.\thinspace B}\qquad
\frac{\Gamma\vdash f:\Pi x\colon A.\thinspace B\quad\Gamma\vdash a:A}{\Gamma\vdash f\thinspace a:B\lbrack x:=a\rbrack}\qquad
(\lambda x.b)\thinspace a=b\lbrack x:=a\rbrack
$$

$B$ 가 $x$ 를 쓰지 않으면 $\Pi x\colon A.\thinspace B$ 는 보통의 함수 타입 $A\to B$ 다.

## Σ 타입

같은 족에 대해 **의존 쌍 타입(dependent pair type)** $\Sigma x\colon A.\thinspace B$ 의 항은 $a:A$ 와 $b:B\lbrack x:=a\rbrack$ 의 쌍 $(a,b)$ 다[^1]. 첫 성분과 둘째 성분을 꺼내는 연산 $\mathrm{fst}$, $\mathrm{snd}$ 는 다음을 만족한다.

$$
\mathrm{fst}(a,b)=a,\qquad \mathrm{snd}(a,b)=b,\qquad \mathrm{snd}\thinspace p:B\lbrack x:=\mathrm{fst}\thinspace p\rbrack
$$

$B$ 가 $x$ 를 쓰지 않으면 $\Sigma x\colon A.\thinspace B$ 는 곱 타입 $A\times B$ 다.

## 등식 타입

타입 $A$ 의 두 항 $a,a'$ 마다 **등식 타입(identity type)** $\mathrm I(A,a,a')$ 가 있다. 항을 짓는 규칙은 반사성 $\mathrm r:\mathrm I(A,a,a)$ 하나이고, 쓰는 규칙 $\mathrm J$ 는 반사성의 경우를 처리하는 항 $d$ 를 받아 모든 등식의 경우를 처리하며, 계산 규칙은 $\mathrm J(\mathrm r,d)=d$ 다[^1]. 판정의 같음 $a=a':A$ 와 달리 $\mathrm I(A,a,a')$ 는 증명할 수 있는 명제다.

## 자연수와 우주

자연수 타입 $\mathbb N$ 은 $0:\mathbb N$ 과 $\mathrm{succ}:\mathbb N\to\mathbb N$ 으로 짓는다. 쓰는 규칙은 귀납법이다. $n$ 에 의존하는 족 $C$ 와 $c:C\lbrack n:=0\rbrack$, 그리고 $C\lbrack n:=m\rbrack$ 에서 $C\lbrack n:=\mathrm{succ}\thinspace m\rbrack$ 로 가는 함수 $g$ 가 있으면 모든 $n$ 에서 $C$ 의 항 $\mathrm R(c,g,n)$ 이 나오고, 다음 계산 규칙을 따른다.

$$
\mathrm R(c,g,0)=c,\qquad \mathrm R(c,g,\mathrm{succ}\thinspace m)=g\thinspace m\thinspace\mathrm R(c,g,m)
$$

**우주(universe)** $\mathrm U$ 는 작은 타입들을 항으로 갖는 타입이다. $\mathrm U$ 는 $\Pi$, $\Sigma$, $\mathrm I$, $\mathbb N$ 같은 타입 구성에 닫혀 있지만 $\mathrm U$ 자신은 $\mathrm U$ 의 항이 아니다[^1]. 타입의 족 $B$ 는 $A\to\mathrm U$ 의 항으로 적을 수 있다.

## 두 예

직관 절의 두 명제를 이 이론으로 적는다. 첫째는 다음 타입이다.

$$
\Pi n\colon\mathbb N.\thinspace\mathrm I(\mathbb N,n+0,n)
$$

$n+0=n:\mathbb N$ 이 계산으로 성립하므로 $\mathrm I(\mathbb N,n+0,n)$ 은 $\mathrm I(\mathbb N,n,n)$ 과 같은 타입이고, 반사성 $\mathrm r$ 가 그 항이다. Π 의 첫 규칙으로 $\lambda n.\thinspace\mathrm r$ 가 이 타입의 항이다.

둘째는 다음 타입이다.

$$
\Sigma n\colon\mathbb N.\thinspace\mathrm I(\mathbb N,n+n,4)
$$

덧셈의 정의를 펼치면 다음과 같다.

$$
2+2=\mathrm{succ}(2+1)=\mathrm{succ}(\mathrm{succ}(2+0))=\mathrm{succ}(\mathrm{succ}(2))=4
$$

그래서 $\mathrm r:\mathrm I(\mathbb N,2+2,4)$ 이고, 쌍 $(2,\mathrm r)$ 이 이 타입의 항이다.

같은 방식으로 $\Pi n\colon\mathbb N.\thinspace\mathrm I(\mathbb N,0+n,n)$ 은 계산만으로 풀리지 않는다. $0+n$ 은 $n$ 이 변수인 채로는 더 펼쳐지지 않기 때문이다. 이 타입의 항은 자연수의 귀납법 $\mathrm R$ 로 짓는다.

# 성질

## 명제를 타입으로

논리식을 다음과 같이 타입으로 읽는다[^1]. 전칭은 $\Pi$, 존재는 $\Sigma$, 연언은 곱 타입 $\times$, 선언은 합 타입 $+$, 함의는 $\to$, 거짓은 항이 없는 빈 타입이다. 명제가 참이라는 것은 그 타입의 항이 있다는 것이고, 그 항이 증명이다. 존재 명제의 증명에서는 $\mathrm{fst}$ 로 증인을 언제나 꺼낼 수 있으므로, 이 해석은 [직관주의](intuitionism.md)의 존재와 같다.

## 선택 원리

다음 타입의 항이 있다[^1].

$$
\Bigl(\Pi x\colon A.\thinspace\Sigma y\colon B.\thinspace C\Bigr)\to\Sigma f\colon(A\to B).\thinspace\Pi x\colon A.\thinspace C\lbrack y:=f\thinspace x\rbrack
$$

$h:\Pi x\colon A.\thinspace\Sigma y\colon B.\thinspace C$ 라 하자. $f=\lambda x.\thinspace\mathrm{fst}(h\thinspace x)$ 는 $A\to B$ 의 항이다. $\mathrm{snd}(h\thinspace x)$ 는 $C\lbrack y:=\mathrm{fst}(h\thinspace x)\rbrack$ 의 항이고, $f\thinspace x$ 가 계산으로 $\mathrm{fst}(h\thinspace x)$ 와 같으므로 $C\lbrack y:=f\thinspace x\rbrack$ 의 항이다. 그래서 쌍 $(f,\lambda x.\thinspace\mathrm{snd}(h\thinspace x))$ 가 결론의 항이고, $\lambda h$ 로 묶으면 위 타입의 항이다.

이 원리는 집합론의 [선택공리](axiom-of-choice.md)와 같은 꼴이지만, 가정의 증명이 이미 $x$ 마다 $y$ 를 고르는 방법을 담고 있어 따로 공리가 필요 없다.

## 우주의 층

모든 타입을 항으로 갖는 타입을 두면 이론이 모순이 된다[^1]. 그래서 $\mathrm U$ 는 자신을 항으로 갖지 않고, $\mathrm U$ 를 항으로 갖는 더 큰 우주를 두어 우주의 가산 층을 쌓는다[^1].

## 내포판과 외연판

등식 타입을 $\mathrm J$ 로만 쓰는 판을 내포적(intensional) 타입 이론이라 한다. 이 판에서는 두 함수가 모든 점에서 같아도 함수끼리의 등식을 증명할 수 없고, 같은 등식의 두 증명이 같다는 것도 증명할 수 없다[^1]. 등식 타입의 항이 있으면 판정의 같음을 얻게 하는 반영 규칙을 넣은 판을 외연적(extensional) 타입 이론이라 한다. 이 판에서는 등식의 증명이 유일하고 함수 외연성이 정리가 되지만, 판정의 같음을 계산으로 정할 수 없어 타입 검사를 기계적으로 할 수 없다[^1].

# 활용

- 증명 보조기. NuPRL, Coq, Agda 가 이 이론의 변형 위에 서 있다[^1]. Agda 는 내포적이고, NuPRL 은 외연적 변형을 쓴다[^1].
- [호모토피 타입 이론](homotopy-type-theory.md). 내포판에서 같은 등식의 두 증명이 같다고 증명할 수 없다는 사실이 등식의 증명을 경로로 읽을 여지를 남긴다. 호모토피 타입 이론은 이 판에 일가성 공리를 더한다.

[^1]: "Intuitionistic Type Theory", Stanford Encyclopedia of Philosophy, §2.2, §2.5 (명제를 타입으로), §3.2 (판정), §3.4 (Π 규칙), §3.6 (우주와 모든 타입의 타입의 모순), §3.8 (선택 원리), §4.2, §7.1 (내포판과 외연판), §1, §7.5 (증명 보조기). https://plato.stanford.edu/entries/type-theory-intuitionistic/

# 연관 문서

## 선수지식

- [Curry–Howard 대응](curry-howard.md)

## 더 알아보기

- [호모토피 타입 이론](homotopy-type-theory.md)

#logic #foundations #computation
