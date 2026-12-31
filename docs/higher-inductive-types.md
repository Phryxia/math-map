# 고차 귀납 타입

# 개요

**고차 귀납 타입(higher inductive type)** 은 점뿐 아니라 점 사이의 경로도 생성자로 지정해 정의하는 타입이다. 원은 점 하나 $\mathrm{base}$ 와 $\mathrm{base}$ 에서 $\mathrm{base}$ 로 돌아오는 경로 하나 $\mathrm{loop}$ 로 정의되고, 이 두 생성자만으로 원을 감은 횟수만큼 서로 다른 경로들이 생긴다. 고차 귀납 타입은 [호모토피 타입 이론](homotopy-type-theory.md) 안에서 위상공간을 거치지 않고 원이나 구면 같은 공간을 정의하고, 그 공간의 성질을 형식적으로 증명하는 데 쓴다.

# 직관

자연수 타입은 생성자 $0$ 과 $\mathrm{succ}$ 로 짓고, 그 타입에서 다른 타입으로 가는 사상은 두 생성자의 상을 정하면 결정된다. 같은 방식으로 원을 지으려고 한다.

점 하나만 생성자로 두면 $\mathbf 1$ 이 나온다. 이 타입의 등식 타입은 모두 수축 가능하므로 돌아오는 경로가 반사성 하나뿐이다. 원이 되지 않는다. 점 생성자만 늘려 점을 둘 두어도, 서로 다른 두 점 사이에는 경로가 없고 각 점에서 돌아오는 경로는 반사성뿐이다.

$\mathrm{base}$ 에서 $\mathrm{base}$ 로 돌아오는 경로를 반사성과 별개로 두어야 한다. 그래서 등식 타입 $\mathrm{base}=\mathrm{base}$ 의 항을 생성자로 선언한다.

생성자를 늘리면 제거자도 늘어난다. 자연수에서 사상을 정할 때 $0$ 의 상과 $\mathrm{succ}$ 의 상을 주었듯, 원에서 사상을 정할 때는 $\mathrm{base}$ 의 상인 점 하나와 $\mathrm{loop}$ 의 상인 경로 하나를 준다.

# 정의

## 원

**원(circle)** $S^1$ 은 점 생성자 $\mathrm{base}$ 와 경로 생성자 $\mathrm{loop}\colon \mathrm{base}=\mathrm{base}$ 로 생성한 타입이다.

$$
\mathrm{base}\colon S^1,\qquad \mathrm{loop}\colon \mathrm{base}=\_{S^1}\mathrm{base}
$$

**재귀 원리(recursion principle)** 는 다음과 같다. 타입 $B$ 와 항 $b\colon B$ 와 경로 $p\colon b=\_B b$ 가 주어지면 사상 $f\colon S^1\to B$ 가 있고, $f(\mathrm{base})=b$ 이며 $\mathrm{ap}\_f(\mathrm{loop})=p$ 다. 여기서 $\mathrm{ap}\_f\colon (x=y)\to(f(x)=f(y))$ 는 경로를 $f$ 로 옮기는 연산이고, 경로 유도로 $\mathrm{ap}\_f(\mathrm{refl}\_x)=\mathrm{refl}\_{f(x)}$ 가 되게 정의한다.

$$
\frac{b\colon B\qquad p\colon b=\_B b}{\mathrm{rec}(b,p)\colon S^1\to B}
$$

경로 $p\colon x=y$ 와 $q\colon y=z$ 를 이어 붙인 경로 $p\cdot q\colon x=z$ 도 경로 유도로 정의된다. $B=S^1$, $b=\mathrm{base}$, $p=\mathrm{loop}\cdot\mathrm{loop}$ 로 두면 $\mathrm{loop}$ 를 두 번 감은 경로로 보내는 사상 $S^1\to S^1$ 이 나온다. $p=\mathrm{refl}\_{\mathrm{base}}$ 로 두면 모든 것을 $\mathrm{base}$ 로 보내는 상수 사상이 나온다.

**귀납 원리(induction principle)** 는 같은 자료를 타입족 $P\colon S^1\to\mathcal U$ 에 대해 요구한다. 항 $b\colon P(\mathrm{base})$ 와, $\mathrm{loop}$ 를 따라 $b$ 를 옮긴 것이 다시 $b$ 라는 경로가 주어지면 $\prod\_{x\colon S^1}P(x)$ 의 항이 나온다. 옮기는 연산 $\mathrm{transport}^P$ 는 경로 유도로 정의한다.

$$
\frac{b\colon P(\mathrm{base})\qquad q\colon \mathrm{transport}^P(\mathrm{loop},b)=b}{\mathrm{ind}(b,q)\colon \prod\_{x\colon S^1}P(x)}
$$

$P$ 를 상수족 $P(x)\equiv B$ 로 두면 어느 경로를 따라 옮겨도 항이 그대로라 $\mathrm{transport}^P(\mathrm{loop},b)=b$ 이고, $q$ 는 $b=\_B b$ 의 경로 하나가 된다. 이때 귀납 원리는 재귀 원리와 같은 자료를 받는다.

## 매달기

타입 $A$ 의 **매달기(suspension)** $\Sigma A$ 는 점 생성자 $\mathrm{N},\mathrm{S}$ 와 각 $a\colon A$ 마다 경로 생성자 $\mathrm{merid}(a)\colon \mathrm{N}=\mathrm{S}$ 로 생성한다.

$$
\mathrm{N},\mathrm{S}\colon \Sigma A,\qquad \mathrm{merid}\colon A\to(\mathrm{N}=\_{\Sigma A}\mathrm{S})
$$

$A$ 가 원소 둘인 타입 $\mathbf 2$ 이면 $\Sigma\mathbf 2$ 는 점 둘과 그 둘을 잇는 경로 둘로 생성되어, $\mathrm{N}$ 에서 한 경로로 가서 다른 경로로 돌아오는 고리가 생긴다. 이 타입은 원과 동치다.

## 명제적 절단

타입 $A$ 의 **명제적 절단(propositional truncation)** $\Vert A\Vert$ 는 사상 $\vert\cdot\vert\colon A\to\Vert A\Vert$ 와, 모든 $x,y\colon\Vert A\Vert$ 에 대한 경로 생성자로 생성한다. 뒤의 생성자가 $\Vert A\Vert$ 를 명제로 만든다. $\Vert\mathbf 2\Vert$ 에서는 두 원소의 상이 경로로 이어져 "원소가 있다" 는 사실만 남는다.

## 집합 몫

집합 $A$ 와 값이 명제인 관계 $R\colon A\to A\to\mathcal U$ 에 대해 **집합 몫(set quotient)** $A/R$ 은 사상 $A\to A/R$ 과, $R(a,b)$ 마다 두 상을 잇는 경로 생성자, 그리고 등식 타입을 명제로 만드는 생성자로 생성한다. 자연수 타입에서 $R(a,b)$ 를 " $a+b$ 가 짝수" 로 두면 몫은 짝수의 상과 홀수의 상 두 원소로 된 집합이다.

# 성질

## 사상의 결정

**정리.** $S^1\to B$ 꼴 사상은 $B$ 의 점 하나와 그 점의 루프 하나로 결정된다. 즉 $(S^1\to B)\simeq\sum\_{b\colon B}(b=\_B b)$ 다.

증명의 요지. 재귀 원리가 오른쪽에서 왼쪽으로 가는 사상을 주고, 사상 $f$ 를 $(f(\mathrm{base}),\mathrm{ap}\_f(\mathrm{loop}))$ 로 보내면 반대 방향이 된다. 두 합성이 항등과 같음은, 함수 외연성으로 점마다의 등식을 함수의 등식으로 올린 뒤 귀납 원리로 보인다.

## 구면의 구성

구면은 매달기로 정의한다. $S^0\equiv\mathbf 2$ 로 두고 $S^{n+1}\equiv\Sigma S^n$ 으로 둔다. $n=0$ 에서는 매달기 절의 동치 $\Sigma\mathbf 2\simeq S^1$ 때문에 이 정의가 원의 정의와 맞는다. 매달기의 두 극을 잇는 경로가 $S^n$ 의 점마다 하나씩 있으므로, $S^{n+1}$ 의 점은 두 극과 그 사이의 경로들로 이루어진다.

## 절단과 존재 양화

**정리.** $\Vert A\Vert$ 는 명제이고, 명제 $P$ 에 대해 $(\Vert A\Vert\to P)\simeq(A\to P)$ 다.

증명의 요지. 왼쪽에서 오른쪽은 $\vert\cdot\vert$ 와의 합성이다. 반대 방향은 절단의 재귀 원리이고, $P$ 가 명제라는 조건이 경로 생성자의 상을 결정한다. 이 성질로 존재 양화 $\exists$ 를 $\Vert\sum\Vert$ 로 정의하면 증거를 감춘 존재 진술이 나온다.

## 집합성의 보존

**정리.** 집합 몫 $A/R$ 은 집합이고, $R$ 이 [동치관계](equivalence-relations.md)이면 $(a=\_{A/R}b)\simeq R(a,b)$ 다.

증명의 요지. 등식 타입을 명제로 만드는 생성자가 집합성을 준다. 두 번째 진술은 $R$ 로 정의한 타입족을 몫 위로 올리고 양쪽 사상을 지어 얻는다. 왼쪽 $a=\_{A/R}b$ 는 $A/R$ 이 집합이라 명제이므로, 오른쪽도 명제여야 하고 그래서 $R$ 의 값이 명제라는 조건이 필요하다.

# 활용

- **수 체계의 구성.** 정수를 자연수 쌍의 집합 몫으로, 유리수를 정수 쌍의 집합 몫으로 짓는다. [실수](real-numbers.md)는 유리수와 Cauchy 근사의 극한을 생성자로 두는 고차 귀납-귀납 타입(higher inductive-inductive type)으로 짓는다. Cauchy 수열의 몫으로 지으면 완비성을 보이는 데 가산 선택이 필요한데, 이 구성은 그 가정 없이 Cauchy 완비성을 얻는다[^1].
- **호모토피 군 계산.** 구면을 매달기로 짓고 [호모토피군](homotopy-groups.md)을 $n$ 겹 루프 공간을 집합으로 절단한 것으로 정의하면, [Freudenthal 매달기 정리](freudenthal-suspension.md)를 타입 이론 안에서 증명한다. 이런 계산을 모은 분야가 [합성 호모토피론](synthetic-homotopy-theory.md)이다. $n\ge 1$ 에서 $\pi\_{n}(S^n)\cong\mathbb Z$ 가 그 결과다.
- **논리의 층위 분리.** 절단으로 명제 층위를 만들면 증거를 쥔 존재와 증거를 감춘 존재를 구별한다. 선택 공리와 배중률을 절단 층위에서만 가정하는 체계를 세울 수 있다.
- **기하 대상의 정의.** 꼭짓점과 간선을 생성자로 주면 그래프의 기하적 실현이, 세포와 붙임 경로를 주면 [CW 복합체](cw-complexes.md)(CW complex, closure-finite weak topology)에 대응하는 타입이 나온다.

[^1]: HoTT book real numbers, nLab — 책의 실수가 고차 귀납-귀납 타입이라는 것과 Cauchy 수열의 몫과의 대비. https://ncatlab.org/nlab/show/HoTT+book+real+numbers

# 연관 문서

## 선수지식

- [호모토피 타입 이론](homotopy-type-theory.md)

## 더 알아보기

- [합성 호모토피론](synthetic-homotopy-theory.md)

#foundations #logic #algebraic_topology
