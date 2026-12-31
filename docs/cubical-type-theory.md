# 입방체 타입 이론

# 개요

**입방체 타입 이론(cubical type theory)** 은 구간 $\mathbb I$ 를 원시 개념으로 넣어, 두 항이 같다는 증명을 구간에서 가는 함수로 적는 의존 타입 이론이다. [호모토피 타입 이론](homotopy-type-theory.md)은 일가성 공리(univalence axiom)를 규칙 없이 덧붙인다. 그래서 동치에서 얻은 등식을 따라 항을 옮기면 그 계산이 공리에서 멈춘다. 입방체 타입 이론에서는 일가성이 공리가 아니라 이론 안에서 증명되는 정리이고, 함수 외연성(function extensionality)도 항 하나로 증명된다[^1].

# 직관

실수 구간 $\lbrack 0,1\rbrack$ 에서 공간 $X$ 로 가는 연속 함수 $p$ 는 $p(0)$ 에서 $p(1)$ 로 가는 경로다. 경로를 거꾸로 가려면 $t\mapsto p(1-t)$ 를 쓰고, 경로를 한 점으로 오그라뜨리려면 $(t,s)\mapsto p(\min(t,s))$ 를 쓴다. 두 번째 함수는 $s=1$ 에서 $p$ 이고 $s=0$ 에서 상수 경로 $p(0)$ 이므로 $p$ 를 끝점에 묶어 둔 채 줄이는 호모토피다.

입방체 타입 이론은 이 셈을 타입 이론의 문법으로 옮긴다. 구간을 나타내는 기호 $\mathbb I$ 를 두고 $1-r$, $\min$, $\max$ 에 해당하는 연산을 넣으면, 위의 두 함수가 그대로 항이 된다. 등식의 증명이 함수이므로 함수에 대한 등식은 함수의 인자 순서만 바꾸면 얻어진다. 이것이 함수 외연성이 항 하나로 증명되는 이유다.

# 정의

## 구간

**구간(interval)** $\mathbb I$ 는 이름 $i,j,k,\dots$ 위의 자유 De Morgan 대수다. 원소는 다음 문법으로 짓는다[^1].

$$
r,s\thinspace::=\thinspace 0\mid 1\mid i\mid 1-r\mid r\wedge s\mid r\vee s
$$

$r$ 을 $\lbrack 0,1\rbrack$ 의 점으로 읽으면 $\wedge$ 는 최솟값, $\vee$ 는 최댓값, $1-r$ 은 뒤집기다. De Morgan 대수이므로 $1-(r\wedge s)=(1-r)\vee(1-s)$ 이고 $1-(1-r)=r$ 이다. Boole 대수는 아니어서 $(1-r)\wedge r$ 은 일반적으로 $0$ 이 아니고 $(1-r)\vee r$ 은 일반적으로 $1$ 이 아니다[^1]. 점 $r=1/2$ 를 생각하면 $\min(1/2,1/2)=1/2$ 이므로 그럴 수밖에 없다.

$\mathbb I$ 는 타입이 아니다. 항에 이름 $i$ 를 넣고 $i$ 자리에 $0$ 이나 $1$ 을 대입할 수 있게 하는 장치다. $t$ 에 든 $i$ 를 $r$ 로 바꾼 것을 $t(i/r)$ 로 쓰고, $t(i/0)$ 과 $t(i/1)$ 을 줄여 $t(i0)$ 과 $t(i1)$ 로 쓴다.

## 경로 타입

타입 $A$ 와 항 $a,b\colon A$ 에 대해 **경로 타입(path type)** $\mathrm{Path}\thinspace A\thinspace a\thinspace b$ 를 둔다. 항을 짓는 규칙과 쓰는 규칙은 함수와 같은 꼴이다[^1].

- 경로 추상: $t\colon A$ 에 이름 $i$ 가 들어 있으면 $\langle i\rangle t\colon\mathrm{Path}\thinspace A\thinspace t(i0)\thinspace t(i1)$ 이다.
- 경로 적용: $p\colon\mathrm{Path}\thinspace A\thinspace a\thinspace b$ 와 $r\colon\mathbb I$ 에 대해 $p\thinspace r\colon A$ 이고, $p\thinspace 0=a$, $p\thinspace 1=b$ 가 계산 규칙으로 성립한다.
- 계산: $(\langle i\rangle t)\thinspace r=t(i/r)$ 이다.

반사성은 이름을 쓰지 않는 상수 경로 $\langle i\rangle a\colon\mathrm{Path}\thinspace A\thinspace a\thinspace a$ 다. $p\colon\mathrm{Path}\thinspace A\thinspace a\thinspace b$ 를 뒤집은 경로는 $\langle i\rangle p\thinspace(1-i)$ 이다. $i=0$ 을 넣으면 $p\thinspace 1=b$, $i=1$ 을 넣으면 $p\thinspace 0=a$ 이므로 이 항의 타입은 $\mathrm{Path}\thinspace A\thinspace b\thinspace a$ 다.

## 면과 부분 원소

**면 격자(face lattice)** $\mathbb F$ 는 기호 $(i=0)$, $(i=1)$ 이 생성하는 분배 격자이고, 관계 $(i=0)\wedge(i=1)=0_{\mathbb F}$ 를 둔다[^1]. 원소 $\varphi\colon\mathbb F$ 는 입방체의 어느 면 위에서 일하는지를 적는다. 예를 들어 $(i=0)\vee(i=1)$ 은 선분의 두 끝점이고, $(i=0)\vee(j=1)$ 은 정사각형의 두 변이다.

면 $\varphi$ 위에서만 정의된 항을 **부분 원소(partial element)** 라 하고 $\lbrack\varphi\mapsto u\rbrack$ 로 적는다. $a\colon A\lbrack\varphi\mapsto u\rbrack$ 는 $a\colon A$ 가 면 $\varphi$ 위에서 $u$ 와 같다는 뜻이다.

## 합성

**합성(composition)** 은 상자의 뚜껑을 채우는 연산이다. 이름 $i$ 에 의존하는 타입 $A$, 면 $\varphi$ 위의 부분 원소 $u$, 바닥 $i=0$ 에서 $u$ 와 맞는 항 $a\_0$ 이 주어지면 다음을 얻는다[^1].

$$
\frac{a\_0\colon A(i0)\lbrack\varphi\mapsto u(i0)\rbrack}{\mathrm{comp}^i\thinspace A\thinspace\lbrack\varphi\mapsto u\rbrack\thinspace a\_0\colon A(i1)\lbrack\varphi\mapsto u(i1)\rbrack}
$$

$\varphi=(j=0)\vee(j=1)$ 이고 $A$ 가 $i$ 에 의존하지 않는 경우를 보면 뜻이 보인다. $a\_0$ 은 $j$ 를 따라 가는 경로이고, $u$ 는 그 두 끝에서 $i$ 방향으로 세운 두 경로다. 합성은 이 세 변으로 된 열린 상자의 남은 변을 준다. 경로 둘을 이어 붙이는 연산이 이 꼴로 나온다.

면이 비어 있는 $\varphi=0_{\mathbb F}$ 의 합성이 **수송(transport)** 이다[^1].

$$
\mathrm{transp}^i\thinspace A\thinspace a=\mathrm{comp}^i\thinspace A\thinspace\lbrack\thinspace\rbrack\thinspace a\colon A(i1)
$$

## Glue 타입

**Glue 타입** $\mathrm{Glue}\thinspace\lbrack\varphi\mapsto(T,f)\rbrack\thinspace A$ 는 면 $\varphi$ 위에서만 주어진 타입 $T$ 와 동치 $f\colon T\to A$, 모든 곳에서 주어진 타입 $A$ 를 붙여, $\varphi$ 위에서 $T$ 와 같은 타입을 짓는다[^1]. 우주 $\mathcal U$ 의 경로를 지으려면 끝점에서 정해진 두 타입 사이를 이 연산으로 메운다.

# 성질

## 함수 외연성

$f,g\colon\prod\_{x\colon A}B(x)$ 에 대해 $p\colon\prod\_{x\colon A}\mathrm{Path}\thinspace B(x)\thinspace(f\thinspace x)\thinspace(g\thinspace x)$ 가 주어지면 다음 항이 $f$ 와 $g$ 사이의 경로다[^1].

$$
\langle i\rangle\thinspace\lambda x\colon A.\thinspace p\thinspace x\thinspace i\colon\mathrm{Path}\thinspace\Bigl(\prod\_{x\colon A}B(x)\Bigr)\thinspace f\thinspace g
$$

$i$ 에 $0$ 을 넣으면 $\lambda x.\thinspace p\thinspace x\thinspace 0=\lambda x.\thinspace f\thinspace x=f$ 이고, $1$ 을 넣으면 $g$ 다. 호모토피 타입 이론에서는 같은 진술을 일가성 공리에서 이끌어 내야 한다.

## 단일체의 수축성

$a\colon A$ 를 고정하면 $\sum\_{x\colon A}\mathrm{Path}\thinspace A\thinspace a\thinspace x$ 의 모든 원소는 $(a,\langle i\rangle a)$ 와 같다. $p\colon\mathrm{Path}\thinspace A\thinspace a\thinspace b$ 에 대해 다음이 그 경로다[^1].

$$
\langle i\rangle\thinspace\bigl(p\thinspace i,\thinspace\langle j\rangle\thinspace p\thinspace(i\wedge j)\bigr)\colon\mathrm{Path}\thinspace\Bigl(\sum\_{x\colon A}\mathrm{Path}\thinspace A\thinspace a\thinspace x\Bigr)\thinspace(a,\langle i\rangle a)\thinspace(b,p)
$$

$i=0$ 에서는 $i\wedge j=0$ 이라 $(p\thinspace 0,\langle j\rangle p\thinspace 0)=(a,\langle j\rangle a)$ 이고, $i=1$ 에서는 $i\wedge j=j$ 라 $(b,p)$ 다. 직관 절의 $p(\min(t,s))$ 가 이 항이다. Martin-Löf 등식 타입에서 경로 유도(path induction)로 얻는 이 사실을, 여기서는 구간의 연산 $\wedge$ 하나로 얻는다.

## 일가성 정리

일가성은 이 이론에서 정리다. Glue 로 지은 타입에서 원래 타입으로 가는 사상 $\mathrm{unglue}$ 가 동치라는 것을 먼저 보이고(정리 9), 이것으로 다음 두 타입이 모두 수축 가능함을 얻는다[^1].

$$
\sum\_{X\colon\mathcal U}\mathrm{Path}\thinspace\mathcal U\thinspace A\thinspace X,
\qquad
\sum\_{X\colon\mathcal U}A\simeq X
$$

수축 가능한 두 타입 사이의 사상은 동치이므로, 경로에서 동치로 가는 사상이 동치이고 이것이 일가성이다(따름정리 11)[^1].

## 경로 타입과 등식 타입

경로 타입은 [Martin-Löf 타입 이론](martin-lof-type-theory.md)의 등식 타입과 정의상 같지 않다. Martin-Löf 등식 타입은 귀납족이고 경로 타입은 구간에서 가는 함수다. 모형에서 둘은 동치이지만, 경로 타입에서 J 규칙의 계산 규칙은 정의상 등식이 아니라 경로로만 성립한다[^2]. Swan 의 구성은 경로 타입과 동치이면서 J 규칙이 정의상 계산되는 등식 타입을 준다[^1].

## 모형과 고차 귀납 타입

이 이론은 입방체 집합(cubical set), 곧 입방체 범주 위의 presheaf 로 해석되고, 그 해석은 구성적 메타이론 안에서 이뤄진다[^1]. 처음 나온 구성적 일가성 모형인 Bezem–Coquand–Huber 모형은 대칭 모노이드 입방체 범주 위의 presheaf 를 쓰고, 그 모형에서는 [고차 귀납 타입](higher-inductive-types.md)을 해석하는 방법이 알려져 있지 않다[^2]. 입방체 범주에 대각선을 더하면 고차 귀납 타입을 해석할 수 있고, 원과 명제적 절단이 그 예다[^1].

# 활용

- 증명 보조기. 논문의 저자들은 이 체계의 타입 검사기를 Haskell 로 구현했다[^1]. Agda 는 `--cubical` 옵션으로 이 체계와 비슷한 De Morgan 입방체 타입 이론을 쓰는 Cubical Agda 가 된다[^3].
- 일가성의 계산. Cubical Agda 는 일가성이 계산되는 호모토피 타입 이론의 구현으로 쓰인다[^3]. 동치에서 얻은 경로를 따라 옮긴 항이 공리에서 멈추지 않으므로, 동형인 두 구현 사이에서 정의를 옮긴 뒤에도 계산할 수 있다.

[^1]: C. Cohen, T. Coquand, S. Huber, A. Mörtberg, "Cubical Type Theory: a constructive interpretation of the univalence axiom", arXiv:1611.02108, 3절, 4.1절, 4.3절, 4.6절, 6.1절, 정리 9, 따름정리 11, 8절, 9절, 각주 1.
[^2]: nLab, "cubical type theory", https://ncatlab.org/nlab/show/cubical+type+theory
[^3]: nLab, "cubical Agda", https://ncatlab.org/nlab/show/cubical+Agda

# 연관 문서

## 선수지식

- [호모토피 타입 이론](homotopy-type-theory.md)

## 더 알아보기

아직 연결한 문서가 없다.

#foundations #logic #algebraic_topology
