# Operad

# 개요

**Operad** 는 변수가 $n$ 개인 추상적인 연산들의 집합 $P(n)$ 을 $n$ 마다 모으고, 연산의 입력 자리에 다른 연산을 끼워 넣는 합성을 준 구조다[^1]. 결합법칙을 만족하는 곱에서 원소 세 개를 곱하는 방법을 세면 괄호는 결과를 바꾸지 않고 원소의 순서만 결과를 바꾸므로 $3!$ 가지다. 이 셈은 곱이 어느 집합 위에 있든 같고, 변수가 $n$ 개인 곱셈들이 대칭군 $S\_n$ 을 이룬다는 것도 같다. Operad 는 이렇게 연산이 작용할 집합을 떼어 내고 연산과 그 합성만 남긴 것이며, 구체적인 구조는 operad 에서 함수들로 가는 사상으로 얻는다.

# 직관

결합법칙을 만족하는 곱을 가진 집합에서 변수 $x\_1,\dots,x\_n$ 을 각각 한 번씩 써서 만든 곱을 생각한다. 결합법칙 때문에 괄호는 지워도 되므로 이런 곱은 변수를 늘어놓는 순서로 정해진다. $n=3$ 이면 $x\_1x\_2x\_3$, $x\_2x\_1x\_3$, $x\_3x\_1x\_2$ 처럼 $6$ 개이고, 순서 $x\_{\sigma(1)}x\_{\sigma(2)}x\_{\sigma(3)}$ 마다 치환 $\sigma\in S\_3$ 이 하나씩 대응한다.

이 곱들은 서로 끼워 넣을 수 있다. 변수가 둘인 곱 $\tau(y\_1,y\_2)=y\_2y\_1$ 의 첫 자리 $y\_1$ 에 곱 $x\_1x\_2$ 를, 둘째 자리 $y\_2$ 에 $x\_3$ 을 넣으면 $x\_3x\_1x\_2$ 가 나온다. 변수가 둘인 연산 하나와 두 연산을 받아 변수가 셋인 연산 하나를 만든 것이다. 이 합성은 곱이 정수 위에 있든 행렬 위에 있든 같은 결과를 낸다.

곱이 가환이면 순서도 지워지므로 변수가 $n$ 개인 곱은 $x\_1x\_2\cdots x\_n$ 하나뿐이다. 그러니 "결합법칙을 만족하는 곱" 이라는 구조는 $n$ 마다 $S\_n$ 을 연산의 집합으로 갖고, "가환이고 결합법칙을 만족하는 곱" 은 $n$ 마다 원소 하나를 갖는다. Operad 는 이 연산의 집합과 끼워 넣는 규칙을 공리로 적은 것이다.

# 정의

**대칭 operad(symmetric operad)** $P$ 는 다음으로 이루어진다[^1].

- 자연수 $n\ge 1$ 마다 집합 $P(n)$. 원소를 변수가 $n$ 개인 연산이라 부른다.
- 항등 연산 $1\in P(1)$.
- $k$ 와 $n\_1,\dots,n\_k$ 마다 아래의 합성 함수 $\gamma$. $\gamma(\theta;\theta\_1,\dots,\theta\_k)$ 는 $\theta$ 의 $i$ 번째 자리에 $\theta\_i$ 를 넣은 연산이다.
- $P(n)$ 위의 대칭군 $S\_n$ 의 오른쪽 작용.

합성 함수는 다음 꼴이다.

$$
\gamma\colon P(k)\times P(n\_1)\times\cdots\times P(n\_k)\to P(n\_1+\cdots+n\_k)
$$

이 자료는 다음을 만족한다[^1].

- 결합성. 두 단계로 끼워 넣을 때 바깥에서부터 넣든 안쪽을 먼저 합성하든 결과가 같다. 이것은 합성의 결합성이고, 연산들이 결합법칙을 만족한다는 뜻이 아니다.
- 단위성. $\gamma(1;\theta)=\theta$ 이고 $\gamma(\theta;1,\dots,1)=\theta$ 다.
- 등변성. $\theta$ 의 입력 자리를 $\sigma\in S\_k$ 로 바꾼 뒤 끼워 넣는 것은, 끼워 넣은 뒤 크기가 $n\_1,\dots,n\_k$ 인 입력 덩어리들을 $\sigma$ 대로 옮기는 것과 같다. 각 $\theta\_i$ 의 입력을 바꾼 것도 결과의 해당 덩어리 안에서 바꾼 것과 같다.

집합 $X$ 의 **자기사상 operad(endomorphism operad)** $\mathrm{End}\_X$ 는 $\mathrm{End}\_X(n)$ 이 함수 $X^n\to X$ 전체이고, 합성은 함수를 함수에 대입하는 것인 operad 다[^1]. $\sigma\in S\_n$ 은 다음과 같이 작용한다.

$$
(\theta\cdot\sigma)(x\_1,\dots,x\_n)=\theta(x\_{\sigma^{-1}(1)},\dots,x\_{\sigma^{-1}(n)})
$$

오른쪽 작용인지 확인한다. $y\_i=x\_{\tau^{-1}(i)}$ 로 두면 다음이 나온다.

$$
((\theta\cdot\sigma)\cdot\tau)(x)=(\theta\cdot\sigma)(y)=\theta(x\_{\tau^{-1}\sigma^{-1}(1)},\dots,x\_{\tau^{-1}\sigma^{-1}(n)})
$$

$\tau^{-1}\sigma^{-1}=(\sigma\tau)^{-1}$ 이므로 이것은 $\theta\cdot(\sigma\tau)$ 와 같다.

Operad $P$ 위의 **대수(algebra over an operad)** 는 집합 $X$ 와 operad 사상 $P\to\mathrm{End}\_X$ 의 쌍이다[^1]. Operad 사상은 $n$ 마다 함수 $P(n)\to\mathrm{End}\_X(n)$ 이 항등, 합성, 대칭군 작용을 보존하는 것이다. 사상은 추상적인 연산 $\theta\in P(n)$ 마다 실제 함수 $X^n\to X$ 를 주고, operad 의 규칙이 그 함수들 사이에서 성립하게 한다.

예를 들어 **결합 operad(associative operad)** $\mathrm{As}$ 는 $\mathrm{As}(n)=S\_n$ 이고 $S\_n$ 이 오른쪽 곱셈으로 작용하는 operad 다[^1]. 직관 절의 계산이 합성이다. $\mathrm{As}$ 위의 대수는 반군(semigroup)이다[^1]. 반군 $X$ 가 주어지면 $\sigma\in S\_n$ 을 함수 $(x\_1,\dots,x\_n)\mapsto x\_{\sigma(1)}\cdots x\_{\sigma(n)}$ 으로 보내면 된다. 거꾸로 사상이 주어지면 $\mathrm{As}(2)$ 의 항등 치환이 곱을 주고, $\mathrm{As}(3)$ 에서 다음 두 합성이 모두 항등 치환이므로 곱이 결합법칙을 만족한다.

$$
\gamma(\mathrm{id};\mathrm{id},1)=(x\_1x\_2)x\_3,\qquad\gamma(\mathrm{id};1,\mathrm{id})=x\_1(x\_2x\_3)
$$

$n$ 마다 원소가 하나이고 대칭군이 자명하게 작용하는 끝 operad 위의 대수는 가환 반군이다[^1].

# 성질

## 연산의 결합법칙과 합성의 결합성

위의 두 합성이 $\mathrm{As}(3)$ 에서 같은 원소인 것은 operad 의 공리가 아니라 $\mathrm{As}$ 라는 특정한 operad 의 성질이다. 대칭군 없이 $n$ 마다 괄호를 친 곱을 모두 다른 원소로 두는 operad 를 잡으면 두 합성은 다른 원소이고, 그 위의 대수는 결합법칙을 요구하지 않는 곱을 가진 집합이다. Operad 공리의 결합성은 끼워 넣는 순서에 관한 것이어서 이런 operad 에서도 성립한다[^1].

## 대칭군이 없는 operad

$S\_n$ 의 작용을 빼고 나머지 자료와 공리만 남긴 것을 **비대칭 operad(non-symmetric operad)** 라 한다[^1]. 결합법칙을 만족하는 곱은 비대칭 operad 로도 적힌다. $n$ 마다 원소 $x\_1x\_2\cdots x\_n$ 하나만 두면, 변수를 바꾸는 연산은 대수 쪽에서 입력을 바꿔 넣어 얻는다. 가환성처럼 변수의 자리를 바꾸는 등식은 대칭 operad 에서만 적힌다.

## 자유 대수와 monad

$\mathrm{As}$ 위의 자유 대수는 $X$ 의 원소로 만든 길이 $1$ 이상의 낱말 전체, 곧 자유 반군이다. 일반적으로 $P$ 위의 자유 대수는 다음과 같다.

$$
F\_P(X)=\coprod\_{n\ge 1}P(n)\times\_{S\_n}X^n
$$

$P(n)\times\_{S\_n}X^n$ 은 $P(n)\times X^n$ 에서 $(\theta\cdot\sigma,x)$ 와 $(\theta,\sigma\cdot x)$ 를 같게 본 몫이고, 연산 하나와 그 입력 $n$ 개의 쌍을 입력의 순서를 연산 쪽으로 옮긴 만큼 같게 본 것이다. $\mathrm{As}$ 에서는 $S\_n\times\_{S\_n}X^n\cong X^n$ 이어서 길이 $n$ 인 낱말이 되고, 끝 operad 에서는 $X^n/S\_n$ 이어서 크기 $n$ 인 중복집합이 되어 자유 가환 반군을 준다.

$X\mapsto F\_P(X)$ 는 [monad](monads.md)를 이룬다. 단위는 $x$ 를 $(1,x)$ 로 보내고, 곱셈은 연산 안에 연산을 넣은 것을 $\gamma$ 로 합성한다. 이 monad 의 대수는 함수 $F\_P(X)\to X$ 이고, 그것은 $\theta\in P(n)$ 마다 함수 $X^n\to X$ 를 대칭군 작용과 맞물리게 주는 것이므로 $P$ 위의 대수와 같다. Operad 라는 이름은 May 가 operation 과 monad 를 합쳐 지었다[^1].

## Lawvere 이론과 다른 점

[Lawvere 이론](lawvere-theories.md)의 항은 변수를 여러 번 쓰거나 쓰지 않을 수 있다. 군의 공리 $x\cdot x^{-1}=e$ 는 왼쪽에 $x$ 를 두 번 쓴다. Operad 의 합성은 각 입력 자리에 서로 다른 변수를 넣으므로, operad 의 원소로 만드는 항은 변수를 정확히 한 번씩 쓴다. 그래서 operad 로 적히는 등식은 결합법칙, 가환법칙처럼 양변이 같은 변수를 한 번씩 쓰는 것이다. 대신 operad 는 집합 대신 벡터공간이나 위상공간을 $P(n)$ 으로 둘 수 있어, 아래의 작은 원판 operad 처럼 연산의 공간에 위상이 있는 경우를 다룬다.

# 활용

- 반복 고리 공간. Boardman 과 Vogt 는 1968년에, May 는 1972년에 반복 고리 공간을 특징짓기 위해 operad 를 도입했다[^1]. **작은 원판 operad(little disks operad)** 에서 $P(n)$ 은 단위 원판 안의 서로 겹치지 않는 원판 $n$ 개의 순서 있는 목록이고, $S\_n$ 은 목록의 순서를 바꾸며, 합성은 한 배치를 줄여 다른 배치의 원판 하나 안에 넣는 것이다[^1]. 원판을 $n$ 차원 원판이나 정육면체로 바꾼 operad 도 같이 쓰인다[^1]. 기점 있는 공간 $X$ 에서 정사각형의 경계를 기점으로 보내는 사상의 공간 $\Omega^2X$ 는 작은 정사각형 operad 위의 대수다. 정사각형 $n$ 개의 배치와 사상 $n$ 개가 주어지면 각 사상을 해당 작은 정사각형에 줄여 넣고 나머지 부분을 기점으로 보내 사상 하나를 만든다. 정사각형이 둘이고 좌우로 놓였으면 이것은 [호모토피군](homotopy-groups.md) $\pi\_2$ 의 합을 정의할 때 두 사상을 나란히 붙이는 구성과 같다.
- 선형 대수. $P(n)$ 을 벡터공간으로, 곱을 텐서곱으로 바꾸면 선형 operad 를 얻는다. 체 $k$ 위의 선형 $\mathrm{As}$ 대수는 결합대수이고, 선형 끝 operad 의 대수는 가환 결합대수다[^1]. 벡터공간 $V$ 의 자기사상 operad 는 다중선형사상 $V^n\to V$ 로 이루어진다[^1].
- Koszul 쌍대성. Ginzburg 와 Kapranov 는 1990년대 초에 operad 의 Koszul 쌍대성으로 유리 호모토피 이론의 쌍대 현상을 설명했다[^1].

[^1]: Wikipedia, Operad, https://en.wikipedia.org/wiki/Operad

# 연관 문서

## 선수지식

- [대칭군](symmetric-groups.md)
- [Monad](monads.md)

## 더 알아보기

아직 연결한 문서가 없다.

#category_theory #algebraic_topology #algebra
