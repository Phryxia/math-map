# Fisher–Yates 셔플

# 개요

**Fisher–Yates 셔플(Fisher–Yates shuffle)** 은 배열의 원소를 뒤에서부터 한 자리씩, 아직 자리가 정해지지 않은 원소 가운데 하나와 무작위로 맞바꿔 섞는 방법이다. 카드 $A,B,C$ 를 섞으려고 각 자리를 세 자리 가운데 아무 곳과 맞바꾸면 $3^3=27$ 가지 경우가 생기는데, 순서는 $6$ 가지라 $27$ 이 $6$ 으로 나누어떨어지지 않아 어떤 순서는 다른 순서보다 자주 나온다. Fisher–Yates 셔플은 맞바꿀 상대를 남은 자리에서만 골라 경우의 수를 정확히 $3\cdot 2\cdot 1=6$ 으로 만들고, 순서마다 경우가 하나씩 대응해 모든 순서가 확률 $1/6$ 로 나온다.

# 직관

카드 $A,B,C$ 를 자리 $0,1,2$ 에 놓는다. 자리 $0,1,2$ 를 차례로 보며 각 자리의 카드를 세 자리 가운데 무작위로 고른 자리의 카드와 맞바꾼다. 고르는 방법은 $27$ 가지이고, 끝난 순서를 세면 $ACB,BAC,BCA$ 가 $5$ 번씩, $ABC,CAB,CBA$ 가 $4$ 번씩 나온다.

어느 순서가 $27$ 가지 가운데 몇 번 나오든 확률은 $k/27$ 꼴이다. $1/6$ 은 이 꼴이 아니므로, 세 자리 가운데 하나를 세 번 고르는 방법으로는 어느 순서의 확률도 $1/6$ 이 될 수 없다.

경우의 수를 $6$ 으로 맞추려고 맞바꿀 상대를 줄인다. 마지막 자리 $2$ 에 올 카드를 세 장 가운데 하나로 고르고, 그다음 자리 $1$ 에 올 카드를 남은 두 장 가운데 하나로 고르면 자리 $0$ 의 카드는 저절로 정해진다. 고르는 방법은 $3\cdot 2=6$ 가지이고, 서로 다른 방법은 서로 다른 순서를 낸다.

# 정의

길이 $n$ 인 배열 $a\lbrack 0\rbrack,\dots,a\lbrack n-1\rbrack$ 의 **Fisher–Yates 셔플** 은 $i=n-1,n-2,\dots,1$ 의 순서로 $\lbrace 0,1,\dots,i\rbrace$ 에서 $j$ 를 균등하게 뽑아 $a\lbrack i\rbrack$ 와 $a\lbrack j\rbrack$ 를 맞바꾸는 절차다. Fisher 와 Yates 가 1938 년에 손으로 하는 표 작업으로 처음 적었고[^1], Durstenfeld 가 1964 년에 배열 안에서 맞바꾸는 지금의 꼴로 적었다[^2]. 결과는 [대칭군](symmetric-groups.md) $S_n$ 의 원소 하나를 배열에 적용한 것이다.

```typescript
function fisherYates(a: number[]): number[] {
  for (let i = a.length - 1; i >= 1; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // 0 이상 i 이하
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
```

예. 직관 절의 $A,B,C$ 에서 $i=2$ 일 때 $j=0$ 을 뽑으면 $C,B,A$ 가 되고, $i=1$ 일 때 $j=1$ 을 뽑으면 그대로 $C,B,A$ 다. $i=2$ 일 때 $j$ 가 $0,1,2$, $i=1$ 일 때 $j$ 가 $0,1$ 이므로 뽑는 방법은 $6$ 가지다.

# 성질

## 균등성

정리. Fisher–Yates 셔플이 내는 순열은 $S_n$ 위에서 균등하다. 곧 순열마다 확률이 $1/n!$ 이다[^3].

증명의 요지. 뽑는 방법은 $n(n-1)\cdots 2=n!$ 가지이고 각각 확률이 $1/n!$ 이다. 단계 $i$ 가 끝나면 $a\lbrack i\rbrack$ 는 다시 바뀌지 않으므로, 두 방법이 처음 다른 $j$ 를 뽑은 단계 $i$ 에서 $a\lbrack i\rbrack$ 에 놓이는 원소가 다르다. 그래서 서로 다른 방법은 서로 다른 순열을 내고, $n!$ 가지 방법이 $n!$ 개의 순열에 하나씩 대응한다.

## 모든 자리에서 고르는 판

정리. 자리 $i=0,\dots,n-1$ 마다 $\lbrace 0,\dots,n-1\rbrace$ 전체에서 $j$ 를 뽑아 맞바꾸는 판은 $n\ge 3$ 이면 균등하지 않다.

증명의 요지. 순열 하나의 확률은 $k/n^n$ 꼴이다. $1/n!=k/n^n$ 이려면 $n!$ 이 $n^n$ 을 나눠야 한다. $n-1\ge 2$ 는 $n!$ 을 나누지만 $n$ 과 서로소라서 $n^n$ 을 나누지 않는다.

## Sattolo 알고리즘

단계 $i$ 에서 $j$ 를 $\lbrace 0,\dots,i-1\rbrace$ 에서 뽑으면, 결과는 길이 $n$ 인 순환 하나로 된 순열이고 그런 순열 $(n-1)!$ 개 위에서 균등하다[^4]. 자기 자신과 맞바꾸는 경우를 빼면 뽑는 방법이 $(n-1)!$ 가지로 줄고, 매 단계가 순환을 하나로 이어 붙인다.

예. $n=3$ 이면 결과는 $A,B,C$ 를 $B,C,A$ 나 $C,A,B$ 로 옮기는 두 순열이고 각각 확률 $1/2$ 이다.

## 앞에서부터 채우는 판

$i=0,1,\dots,n-1$ 의 순서로 원소 $x_i$ 를 받을 때 $\lbrace 0,\dots,i\rbrace$ 에서 $j$ 를 뽑아, $a\lbrack i\rbrack$ 에 $a\lbrack j\rbrack$ 를 옮기고 $a\lbrack j\rbrack$ 에 $x_i$ 를 둔다. 이 판도 균등한 순열을 내고, 원소의 개수를 미리 몰라도 된다[^3]. $i$ 번째 원소가 확률 $1/(i+1)$ 로 자리 $j\le i$ 하나를 차지하는 계산은 [저수지 표집](reservoir-sampling.md)에서 $t$ 번째 원소를 확률 $k/t$ 로 받아들이는 계산과 같다.

## 난수의 비트 수

뽑는 방법이 $n!$ 가지이므로, 상태가 $b$ 비트인 의사난수 생성기 하나로 섞으면 $2^b\lt n!$ 일 때 나올 수 없는 순열이 생긴다. 카드 $52$ 장은 $\log_2 52!\approx 225.6$ 이므로 상태가 $226$ 비트보다 작은 생성기로는 모든 순서를 낼 수 없다.

# 활용

- 무작위 점진 알고리즘. [사다리꼴 분할](trapezoidal-maps.md)의 구성은 선분을 무작위 순서로 넣고, 그 순서를 Fisher–Yates 셔플로 만든다.
- 실험 설계. Fisher 와 Yates 의 원래 목적은 실험 단위를 처리에 무작위로 배정하는 순서를 난수표로 만드는 것이었다[^1].

[^1]: R. A. Fisher, F. Yates, *Statistical Tables for Biological, Agricultural and Medical Research*, Oliver & Boyd (1938).
[^2]: R. Durstenfeld, "Algorithm 235: Random permutation", Communications of the ACM 7 (1964), 420.
[^3]: D. E. Knuth, *The Art of Computer Programming*, Vol. 2, 3rd ed., Addison-Wesley (1997), 3.4.2 절.
[^4]: S. Sattolo, "An algorithm to generate a random cyclic permutation", Information Processing Letters 22 (1986), 315–317.

# 연관 문서

## 선수지식

- [유한 확률 공간](probability.md)
- [대칭군](symmetric-groups.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algorithms #probability #combinatorics #group_theory
