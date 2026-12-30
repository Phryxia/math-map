# 극한과 쌍대극한

# 개요

**극한(limit)** 은 [범주](category.md)에서 대상과 사상으로 그린 도형에 맞춰지는 대상 가운데 가장 보편적인 것이고, 화살표를 모두 뒤집은 쌍대 개념이 **쌍대극한(colimit)** 이다. 두 집합의 곱집합 $A\times B$ 는 $A$ 와 $B$ 로 각각 사상을 가진 대상 $c$ 마다 $c$ 에서 $A\times B$ 로 가는 사상이 꼭 하나 있다는 성질로 정해지고, 군의 직곱과 [위상 공간](topology.md)의 곱도 같은 성질로 정해진다. 극한은 곱, 교집합, 당김처럼 분야마다 따로 정의하던 구성을 이런 성질 하나로 정의해, 한 번 증명한 성질을 모든 분야에서 쓰게 한다.

# 직관

두 집합 $A$ 와 $B$ 의 정보를 모두 담되 그 이상은 덧붙이지 않는 대상이 곱집합 $A \times B$ 다. 보편성질은 이 조건을 검증한다. $A$ 로도 가고 $B$ 로도 가는 사상을 가진 대상 $c$ 는 반드시 $A \times B$ 를 한 번 경유해야 하고 그 경유 방법은 하나뿐이다. $A=\lbrace 0,1\rbrace$, $B=\lbrace a,b\rbrace$, $c=\lbrace\ast\rbrace$ 이고 $f(\ast)=1$, $g(\ast)=b$ 이면, 경유하는 함수는 $\ast\mapsto(1,b)$ 하나뿐이다.

```mermaid
graph TD
  C["c"] -->|"f"| A["A"]
  C -->|"g"| B["B"]
  C -.->|"⟨f,g⟩ 유일"| P["A × B"]
  P -->|"π₁"| A
  P -->|"π₂"| B
```

$A \times B \times \mathbb{Z}$ 는 $A$ 와 $B$ 로 가는 사상을 갖지만 보편적이지 않다. $c$ 에서 오는 사상을 만들려면 $\mathbb{Z}$ 성분을 임의로 정해야 해서 유일성이 깨진다. $A$ 혼자서는 $B$ 로 갈 방법이 없어 후보가 아니다.

쌍대극한은 화살표를 뒤집은 것이다. 곱이 정보를 나란히 담는다면 합(coproduct)은 두 대상을 겹치지 않게 합친다. 동등자(equalizer)가 식이 성립하는 부분을 잘라 내는 반면 쌍대동등자(coequalizer)는 식이 성립하도록 원소를 동일시해 몫을 만든다. 부분구조를 만드는 구성은 대개 극한 쪽에, 몫을 만드는 구성은 쌍대극한 쪽에 있다.

# 정의

## 도형과 원뿔

작은 범주 $J$ 를 도형의 모양이라 하고, [함자](functors.md) $D : J \to C$ 를 $C$ 안의 $J$ 모양 **도형(diagram)** 이라 한다. 대상 $c \in C$ 에 대해 모든 대상을 $c$ 로, 모든 사상을 $\mathrm{id}_c$ 로 보내는 상수 함자(constant functor)를 $\Delta c : J \to C$ 로 쓴다.

$D$ 위의 **원뿔(cone)** 은 [자연변환](natural-transformations.md) $\lambda : \Delta c \Rightarrow D$ 다. 성분으로 풀면 $J$ 의 각 대상 $j$ 마다 사상 $\lambda_j : c \to D(j)$ 가 있고 $J$ 의 각 사상 $u : j \to j'$ 마다 다음 등식이 성립한다.

$$
D(u)\circ\lambda_j=\lambda_{j'}
$$

$\Delta c$ 가 $u$ 를 항등사상으로 보내므로 자연성 사각형의 한 변이 사라져 이 삼각형 조건만 남는다. 직관 절에서 $J$ 는 대상 둘과 항등사상뿐인 범주이고, $D$ 는 두 대상을 $A$, $B$ 로 보낸다. $c=\lbrace\ast\rbrace$ 와 $f$, $g$ 가 $D$ 위의 원뿔이다.

## 극한

$D$ 의 **극한** 은 다음 보편성질을 만족하는 원뿔 $\lambda : \Delta(\lim D) \Rightarrow D$ 다. 임의의 원뿔 $\mu : \Delta c \Rightarrow D$ 에 대해 사상 $h : c \to \lim D$ 가 유일하게 존재해 모든 $j$ 에서 다음 등식이 성립한다.

$$
\lambda_j\circ h=\mu_j
$$

원뿔들을 대상으로 하고 이 등식을 만족하는 $h$ 를 사상으로 하는 범주에서 극한은 종단대상이다. **쌍대극한** 은 반대 범주 $C^{\mathrm{op}}$ 의 극한이며, 성분으로 쓰면 여원뿔(cocone) $D(j) \to \mathrm{colim} D$ 들 가운데 시작대상이다. 직관 절의 예에서 극한은 $A\times B$ 와 두 사영이고, $h$ 는 $\ast\mapsto(1,b)$ 다.

## 이름이 붙은 사례

| J 의 모양 | 극한 | 쌍대극한 |
|---|---|---|
| 대상 둘, 사상 없음 | 곱 $A \times B$ | 합 $A + B$ |
| 대상 없음 | 종단대상 $1$ | 시작대상 $0$ |
| $f, g : a \rightrightarrows b$ | 동등자 $\mathrm{eq}(f,g)$ | 쌍대동등자 $\mathrm{coeq}(f,g)$ |
| $a \to c \leftarrow b$ 와 $a \leftarrow c \to b$ | 당김(pullback) $A \times_C B$ | 밀어냄(pushout) $A +_C B$ |
| 사슬 $a_0 \to a_1 \to \cdots$ | 역극한(inverse limit) | 직접극한(direct limit) |

집합의 범주에서 당김은 다음 집합이다.

$$
A\times_C B=\lbrace(a,b)\in A\times B\mid f(a)=g(b)\rbrace
$$

$A=\lbrace 1,2\rbrace$, $B=\lbrace 3,4\rbrace$, $C=\lbrace 0,1\rbrace$ 이고 $f$, $g$ 가 홀짝을 주는 함수이면 $A\times_C B=\lbrace(1,3),(2,4)\rbrace$ 다.

```mermaid
graph TD
  P["A x_C B"] -->|"p₁"| A["A"]
  P -->|"p₂"| B["B"]
  A -->|"f"| C["C"]
  B -->|"g"| C
```

# 성질

## 동형을 제외한 유일성

극한은 종단대상이므로 두 극한 $L$ 과 $L'$ 사이에 원뿔을 보존하는 사상이 양방향으로 유일하게 존재하고, 그 합성은 유일성으로 항등사상이다. 따라서 $L \cong L'$ 이고, "그" 극한이라는 표현이 정당화된다.

## 곱과 동등자를 쓴 구성

$C$ 에 모든 작은 곱과 모든 동등자가 있으면 임의의 작은 도형의 극한이 존재하고, 그 극한은 다음 동등자다.

$$
\lim D=\mathrm{eq}\Big(\prod D(j)\thinspace\rightrightarrows\thinspace\prod D(j')\Big)
$$

첫째 곱은 $J$ 의 모든 대상 $j$ 에 걸치고, 둘째 곱은 $J$ 의 모든 사상 $u:j\to j'$ 에 걸친다. 두 사상은 $u : j \to j'$ 성분에서 각각 $D(u) \circ \pi_j$ 와 $\pi_{j'}$ 다. 두 사상이 일치하는 부분이 원뿔 조건을 만족하는 성분들의 모음이다. 유한 극한만 필요하면 유한 곱과 동등자로 충분하고, 당김과 종단대상만 있어도 같은 결론이 나온다.

## Hom 함자의 극한 보존

극한의 정의를 $\mathrm{Hom}$ 으로 읽으면 다음 자연동형이 된다.

$$
\mathop{\mathrm{Hom}}\nolimits_C(c,\lim D)\cong\lim_j\mathop{\mathrm{Hom}}\nolimits_C(c,D(j))
$$

왼쪽은 $c$ 에서 극한으로 가는 사상, 오른쪽은 $c$ 위의 원뿔들의 집합이고, 보편성질이 이 둘의 일대일 대응이다. 집합의 극한은 구체적으로 계산되므로 이 식이 추상적 극한을 집합 수준의 계산으로 내린다. 반변 쪽에서는 화살표가 뒤집혀, 다음 동형이 쌍대극한을 극한으로 바꾼다.

$$
\mathop{\mathrm{Hom}}\nolimits_C(\mathrm{colim}\thinspace D,c)\cong\lim_j\mathop{\mathrm{Hom}}\nolimits_C(D(j),c)
$$

## 극한과 쌍대극한의 비대칭

극한은 성분마다 독립적으로 계산된다. 집합의 곱에서 원소를 고르는 일이 좌표마다 따로 일어나는 것과 같다. 쌍대극한은 그렇지 않다.

군의 합은 원소쌍이 아니라 자유곱이고 위상공간의 밀어냄은 붙임 공간이다. 그래서 극한 쪽이 계산하기 쉽다.

# 활용

- 익숙한 구성의 재해석. 군 준동형 $f : G \to H$ 의 핵은 $f$ 와 상수 사상 $e$ 의 동등자, 부분공간 위상은 포함사상을 따라 만든 당김, 두 부분집합의 교집합은 포함사상들의 당김이다. [곱집합](sets.md)마다 따로 검증하던 유일성이 하나의 보편성질로 정리된다.
- 극한 보존의 검사. 망각 함자가 극한을 보존한다는 사실이 "군의 곱은 바탕집합의 곱" 을 준다. [수반](adjunctions.md)에서 오른쪽 수반은 극한을, 왼쪽 수반은 쌍대극한을 보존하므로, 극한을 깨뜨리는 예 하나가 어떤 구성이 수반이 아님을 보인다.
- 계산과 데이터. 관계형 데이터베이스의 동등 조인은 두 표를 키 집합으로 보내는 함수의 당김이고, 타입 시스템의 곱 타입과 합 타입은 각각 곱과 합이다. 조각을 붙여 전체를 만드는 작업은 밀어냄의 계산이다.

# 연관 문서

## 선수지식

- [자연변환](natural-transformations.md)

## 더 알아보기

### 극한으로 정의하는 범주

- [데카르트 닫힌 범주](cartesian-closed-categories.md)
- [아벨 범주](abelian-categories.md)
- [토포스](topos-theory.md)

### 극한을 쓰는 구성

- [Kan 확장](kan-extensions.md)
- [Lawvere 이론](lawvere-theories.md)
- [End 와 coend](ends-coends.md)

#category_theory #set_theory #algebra #construction
